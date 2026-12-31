import { LitElement, html, nothing, type PropertyValues } from "lit";
import { designTokens } from "./shared/design-tokens";
import {
  familyStyles,
  headerStyles,
  dialogStyles,
  FamilyFlowController,
  renderFamilyDialog,
  componentStyles,
  controlStyles,
  fieldStyles,
  tileStyles,
  GLOW_COLORS,
  actionPill,
  asyncState,
  formatHassCurrency,
  formatHassDateTime,
  metricTile,
  navigationRow,
  notice,
  pendingIndicator,
  rowCopy,
  rowDisc,
} from "./shared/card-primitives";
import { buildGlow, glowStyles, tileGlow } from "./shared/glow";
import { styles } from "./styles";
import { icon, cupArt, ICONS } from "./icons";
import {
  actionLabels,
  amountParts,
  decimal,
  isPool,
  isRejectedAction,
  parseAmount,
  poolFrom,
  requestId,
  service,
} from "./model";
import type {
  CardConfig,
  EditMode,
  HistoryItem,
  HistoryResponse,
  HomeAssistant,
  Receipt,
  Pool,
} from "./types";
import "./editor";
interface FailedRequest {
  name: string;
  data: Record<string, unknown>;
  label: string;
  price: number;
  entity: string;
}
export class CoffeeTrackerCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    config: { state: true },
    history: { state: true },
    historyLoading: { state: true },
    historyError: { state: true },
    hasMore: { state: true },
    pending: { state: true },
    pendingAction: { state: true },
    mode: { state: true },
    settings: { state: true },
    amount: { state: true },
    note: { state: true },
    formError: { state: true },
    feedback: { state: true },
    error: { state: true },
    celebrating: { state: true },
    spent: { state: true },
    failed: { state: true },
    undoConfirm: { state: true },
    activityExpanded: { state: true },
    resetOpen: { state: true },
    resetSnapshot: { state: true },
  };
  static styles = [
    designTokens,
    styles,
    familyStyles,
    headerStyles,
    dialogStyles,
    componentStyles,
    controlStyles,
    fieldStyles,
    tileStyles,
    glowStyles,
  ];
  hass?: HomeAssistant;
  private config?: CardConfig;
  private history: HistoryItem[] = [];
  private historyLoading = false;
  private historyError = "";
  private hasMore = false;
  private nextBefore: number | null = null;
  private pending = false;
  private pendingAction = "";
  private mode: EditMode = null;
  private settings = false;
  private amount = "";
  private note = "";
  private formError = "";
  private feedback = "";
  private error = "";
  private celebrating = false;
  private spent = 0;
  private failed: FailedRequest | null = null;
  private undoConfirm = false;
  private activityExpanded = false;
  private resetOpen = false;
  private resetSnapshot: Pool | null = null;
  private formRevision = 0;
  private formBaseline = { amount: "", note: "" };
  private operationEpoch = 0;
  private undoSnapshot?: {
    transaction_id: string;
    expected_revision: number;
    label: string;
  };
  private flow = new FamilyFlowController<
    "settings" | "add" | "balance" | "price" | "reset" | "undo"
  >(this, {
    guard: (intent) => ({
      pending: intent === "navigate" && this.pending,
      dirty:
        !!this.mode &&
        !this.pending &&
        !this.failed &&
        (this.amount !== this.formBaseline.amount ||
          this.note !== this.formBaseline.note),
      discard: () => {
        this.amount = this.formBaseline.amount;
        this.note = this.formBaseline.note;
      },
    }),
    onChange: (route) => {
      this.mode =
        route === "add" || route === "balance" || route === "price"
          ? route
          : null;
      this.settings = route === "settings";
      this.resetOpen = route === "reset";
      this.undoConfirm = route === "undo";
      this.formError = "";
      if (this.mode) {
        this.amount =
          this.mode === "balance"
            ? decimal(this.pool?.balance || 0)
            : this.mode === "price"
              ? decimal(this.pool?.price || 0)
              : "";
        this.note = "";
        this.formRevision = this.pool?.revision || 0;
        this.formBaseline = { amount: this.amount, note: this.note };
      }
    },
  });
  private historyGeneration = 0;
  private observed = "";
  private animationTimer?: ReturnType<typeof setTimeout>;
  private feedbackTimer?: ReturnType<typeof setTimeout>;
  /** Confirmed results are brief; the updated balance and activity remain. */
  private feedbackDuration = 6000;
  setConfig(config: CardConfig) {
    if (
      !config ||
      typeof config.entity !== "string" ||
      !config.entity.startsWith("sensor.")
    )
      throw new Error("Select the Coffee Tracker balance sensor.");
    if (config.title !== undefined && typeof config.title !== "string")
      throw new Error("Title must be text.");
    if (this.config?.entity !== config.entity) {
      this.flow.forceClose(false);
      this.operationEpoch++;
      this.pending = false;
      this.pendingAction = "";
      this.resetOpen = false;
      this.resetSnapshot = null;
      this.activityExpanded = false;
      this.historyGeneration++;
      this.history = [];
      this.hasMore = false;
      this.historyError = "";
      this.historyLoading = false;
      this.mode = null;
      this.settings = false;
      this.failed = null;
      this.error = "";
      this.feedback = "";
      clearTimeout(this.feedbackTimer);
      this.observed = "";
    }
    this.config = { ...config };
  }
  static getConfigElement() {
    return document.createElement("coffee-tracker-card-editor");
  }
  static getStubConfig(hass?: HomeAssistant) {
    return {
      type: "custom:coffee-tracker-card",
      entity:
        Object.keys(hass?.states || {}).find(
          (id) => id.startsWith("sensor.") && isPool(hass!.states[id]),
        ) || "",
    };
  }
  getCardSize() {
    return this.activityExpanded ? 7 : 4;
  }
  getGridOptions() {
    return { columns: 12, rows: "auto", min_columns: 6 };
  }
  private get pool() {
    return poolFrom(this.hass?.states[this.config?.entity || ""]);
  }
  private get online() {
    return this.hass?.connected !== false && !!this.pool;
  }
  private get supportsReset() {
    return (
      this.hass?.states[this.config?.entity || ""]?.attributes
        .supports_reset === true
    );
  }
  private currency(minor: number, currency = this.pool?.currency || "EUR") {
    return formatHassCurrency(this.hass, minor / 100, { currency, digits: 2 });
  }
  protected updated(_changed: PropertyValues) {
    const key = `${this.config?.entity}:${this.pool?.revision}:${this.online}`;
    if (key !== this.observed) {
      this.observed = key;
      if (this.online) void this.loadHistory();
    }
  }
  connectedCallback() {
    super.connectedCallback();
    this.observed = "";
    this.requestUpdate();
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    this.resetOpen = false;
    this.mode = null;
    this.settings = false;
    this.undoConfirm = false;
    this.historyGeneration++;
    clearTimeout(this.animationTimer);
    clearTimeout(this.feedbackTimer);
    this.celebrating = false;
    this.feedback = "";
  }
  private async loadHistory(append = false) {
    const hass = this.hass,
      entity = this.config?.entity;
    if (!hass || !entity || !this.online) return;
    const generation = ++this.historyGeneration;
    this.historyLoading = true;
    this.historyError = "";
    try {
      const data: Record<string, unknown> = { entity_id: entity, limit: 5 };
      if (append && this.nextBefore !== null) data.before = this.nextBefore;
      const result = await service<HistoryResponse>(hass, "get_history", data);
      if (
        generation !== this.historyGeneration ||
        entity !== this.config?.entity
      )
        return;
      if (!result || !Array.isArray(result.items))
        throw new Error("History response was not available.");
      if (append && result.revision !== this.pool?.revision) {
        void this.loadHistory();
        return;
      }
      this.history = append
        ? [
            ...this.history,
            ...result.items.filter(
              (item) => !this.history.some((old) => old.id === item.id),
            ),
          ]
        : result.items;
      this.hasMore = result.has_more;
      this.nextBefore = result.next_before;
    } catch (err) {
      if (generation === this.historyGeneration)
        this.historyError = this.errorText(err);
    } finally {
      if (generation === this.historyGeneration) this.historyLoading = false;
    }
  }
  private errorText(err: unknown) {
    if (err && typeof err === "object" && "message" in err)
      return String(err.message);
    return String(err || "Could not reach Home Assistant.");
  }
  private open(mode: EditMode, opener?: HTMLElement) {
    if (this.pending || !mode) return;
    if (this.flow.current === "settings") this.flow.push(mode);
    else this.flow.open(mode, opener);
  }
  private close() {
    this.flow.close();
  }
  private openReset() {
    if (
      this.pending ||
      !this.online ||
      !this.supportsReset ||
      (this.failed && this.failed.name !== "reset_ledger")
    )
      return;
    if (this.failed?.name !== "reset_ledger") {
      this.resetSnapshot = { ...this.pool! };
      this.error = "";
    }
    if (this.flow.current === "settings") this.flow.push("reset");
    else
      this.flow.open(
        "reset",
        this.renderRoot.querySelector<HTMLElement>(".coffee-retry") ??
          undefined,
      );
  }
  private closeReset() {
    this.flow.back();
  }
  private confirmReset() {
    if (!this.resetOpen || !this.resetSnapshot || !this.supportsReset) return;
    if (this.failed?.name === "reset_ledger") {
      void this.mutate(
        this.failed.name,
        this.failed.data,
        this.failed.label,
        this.failed,
      );
    } else if (this.pool?.revision === this.resetSnapshot.revision) {
      void this.mutate(
        "reset_ledger",
        {
          confirmed: true,
          expected_revision: this.resetSnapshot.revision,
        },
        "Ledger reset. Previous activity was deleted.",
      );
    }
  }
  private resetContent(title: string) {
    if (!this.resetSnapshot) return nothing;
    const uncertain = this.failed?.name === "reset_ledger";
    const stale =
      !uncertain && this.pool?.revision !== this.resetSnapshot.revision;
    const balance = this.currency(
      this.resetSnapshot.balance,
      this.resetSnapshot.currency,
    );
    // A long balance gets the whole row, so it stays in one piece.
    return html`
      <p id="reset-description" class="family-message">
        Delete all activity in <strong>${title}</strong> and reset its balance
        and coffee count to zero. This affects everyone using this pool and
        cannot be undone.
      </p>
      <div
        class="reset-summary ${balance.length > 9 ? "page" : "family-tile-grid"}"
      >
        ${metricTile({
          label: "Current balance",
          shortLabel: "Balance",
          value: balance,
          icon: ICONS.balance,
        })}${metricTile({
          label: "Coffees recorded",
          shortLabel: "Coffees",
          value: String(this.resetSnapshot.count),
          icon: ICONS.coffee,
        })}
      </div>
      <p class="family-hint">
        Cup price
        (${this.currency(this.resetSnapshot.price, this.resetSnapshot.currency)})
        and currency (${this.resetSnapshot.currency}) stay the same.
      </p>
      ${
        this.error
          ? notice({
              tone: "error",
              message: this.error,
              body: uncertain
                ? "The reset was not confirmed. Retry the same request safely, or close and check the balance and activity. A retry will not delete any activity recorded after a completed reset."
                : undefined,
            })
          : nothing
      }
      ${
        stale
          ? notice({
              tone: "warning",
              message:
                "The pool changed since you opened this confirmation. Review the latest balance before resetting.",
              body: html`<button
                type="button"
                class="family-action"
                data-action="review-reset"
                ?disabled=${this.pending || !this.online}
                @click=${() => {
                  this.resetSnapshot = { ...this.pool! };
                  this.error = "";
                }}
              >
                Review latest balance
              </button>`,
            })
          : nothing
      }
      ${this.pending ? notice({ message: "Resetting ledger. Closing this view will not cancel the request." }) : nothing}
    `;
  }
  private resetFooter() {
    const uncertain = this.failed?.name === "reset_ledger";
    const stale =
      !uncertain && this.pool?.revision !== this.resetSnapshot?.revision;
    return html`
      ${
        !uncertain
          ? html`<button
              class="reset-cancel family-action"
              data-family-initial-focus
              data-action="cancel-reset"
              ?disabled=${this.pending}
              @click=${this.closeReset}
            >
              Cancel
            </button>`
          : nothing
      }
      <button
        class="reset-confirm family-action destructive"
        data-action="confirm-reset"
        aria-busy=${this.pending ? "true" : "false"}
        ?disabled=${this.pending || !this.online || !this.supportsReset || stale}
        @click=${this.confirmReset}
      >
        ${this.pending ? html`${pendingIndicator()}Resetting…` : uncertain ? "Retry reset" : "Reset ledger"}
      </button>
    `;
  }
  private async mutate(
    name: string,
    data: Record<string, unknown>,
    label: string,
    retry?: FailedRequest,
  ) {
    if (
      this.pending ||
      !this.online ||
      !this.hass ||
      !this.config ||
      (!retry && this.failed)
    )
      return;
    const request = retry || {
      name,
      data: { entity_id: this.config.entity, request_id: requestId(), ...data },
      label,
      price: this.pool!.price,
      entity: this.config.entity,
    };
    const operationEpoch = this.operationEpoch;
    const flowGeneration = this.flow.generation;
    this.pending = true;
    this.pendingAction = request.name;
    this.error = "";
    this.feedback = "";
    clearTimeout(this.feedbackTimer);
    try {
      const receipt = await service<Receipt>(
        this.hass,
        request.name,
        request.data,
      );
      if (
        operationEpoch !== this.operationEpoch ||
        this.config.entity !== request.entity
      )
        return;
      if (
        !receipt ||
        !Number.isSafeInteger(receipt.revision) ||
        !receipt.transaction_id
      )
        throw new Error("Home Assistant did not confirm this action.");
      this.failed = null;
      if (this.flow.isCurrent(flowGeneration)) this.flow.forceClose();
      this.feedback = request.label;
      this.feedbackTimer = setTimeout(() => {
        this.feedback = "";
      }, this.feedbackDuration);
      if (request.name === "reset_ledger") {
        if (!this.resetOpen) this.resetSnapshot = null;
        this.history = [];
        this.hasMore = false;
        this.nextBefore = null;
        this.activityExpanded = false;
        clearTimeout(this.animationTimer);
        this.celebrating = false;
      }
      if (request.name === "buy_coffee") {
        this.spent = receipt.cup_price_minor;
        this.celebrating = false;
        await this.updateComplete;
        if (operationEpoch !== this.operationEpoch || !this.isConnected) return;
        this.celebrating = true;
        clearTimeout(this.animationTimer);
        this.animationTimer = setTimeout(() => {
          this.celebrating = false;
        }, 1900);
      }
      void this.loadHistory();
    } catch (err) {
      if (
        operationEpoch === this.operationEpoch &&
        this.config.entity === request.entity
      ) {
        this.failed = isRejectedAction(err) ? null : request;
        this.error = this.errorText(err);
        void this.loadHistory();
      }
    } finally {
      if (operationEpoch === this.operationEpoch) {
        this.pending = false;
        this.pendingAction = "";
      }
    }
  }
  private buy() {
    if (this.pool)
      void this.mutate(
        "buy_coffee",
        { expected_revision: this.pool.revision },
        "Coffee recorded. Enjoy your break.",
      );
  }
  private submit(event: Event) {
    event.preventDefault();
    if (!this.pool || !this.mode) return;
    const amount = parseAmount(this.amount, this.mode !== "balance");
    if (amount === null) {
      this.formError =
        this.mode === "balance"
          ? "Enter an amount with up to two decimal places."
          : "Enter an amount greater than zero, with up to two decimal places.";
      return;
    }
    if (this.mode === "price" && Number(amount) > 10000) {
      this.formError = "Cup price must be 10,000 or less.";
      return;
    }
    if (this.mode === "add") {
      void this.mutate(
        "add_funds",
        { amount },
        `${this.currency(Math.round(Number(amount) * 100))} added to the pool.`,
      );
    } else if (this.mode === "balance") {
      void this.mutate(
        "set_balance",
        {
          amount,
          expected_revision: this.formRevision,
          ...(this.note.trim() ? { note: this.note.trim() } : {}),
        },
        "Balance updated.",
      );
    } else {
      void this.mutate(
        "set_price",
        { amount, expected_revision: this.formRevision },
        "Cup price updated for future coffees.",
      );
    }
  }
  private date(timestamp: string) {
    return formatHassDateTime(this.hass, timestamp, { year: false });
  }
  private entry(item: HistoryItem) {
    const credit = item.amount_minor > 0;
    const kind =
      item.kind === "buy_coffee"
        ? "coffee"
        : item.kind === "set_price"
          ? "price"
          : item.kind === "undo"
            ? "undo"
            : credit
              ? "plus"
              : "adjust";
    return html`<div class="entry">
      ${rowDisc({ icon: ICONS[kind], tone: credit ? "success" : "neutral" })}${rowCopy(
        actionLabels[item.kind] || "Pool updated",
        html`<time datetime=${item.timestamp}
            >${this.date(item.timestamp)}</time
          >
          ·
          ${item.actor || "Automation"}${item.note ? html`<br />${item.note}` : nothing}`,
      )}
      <div class="family-row-trailing entry-value ${credit ? "credit" : ""}">
        <strong
          >${item.kind === "set_price" ? this.currency(item.cup_price_minor) : `${credit ? "+" : ""}${this.currency(item.amount_minor)}`}</strong
        >
        <small
          >${item.kind === "set_price" ? "per cup" : `${this.currency(item.balance_minor)} left`}</small
        >
      </div>
    </div>`;
  }
  private editPanel() {
    if (!this.mode) return nothing;
    const stale =
      this.mode !== "add" && this.pool?.revision !== this.formRevision;
    return html`<form
        id="coffee-edit-form"
        class="family-surface family-group"
        @submit=${this.submit}
      >
        <label class="family-field"
          >${this.mode === "balance" ? "New balance" : "Amount"}
          (${this.pool?.currency})<input
            class="family-input"
            data-amount
            data-family-initial-focus
            inputmode="decimal"
            autocomplete="off"
            .value=${this.amount}
            ?disabled=${this.pending || !!this.failed}
            @input=${(event: Event) => {
              this.amount = (event.target as HTMLInputElement).value;
              this.formError = "";
            }}
            placeholder="0.00"
            required
            aria-describedby="amount-hint"
          /><small id="amount-hint"
            >${this.mode === "balance" ? "A negative balance represents money owed." : "Use up to two decimal places."}</small
          ></label
        >${
          this.mode === "add"
            ? html`<div class="presets">
                ${[5, 10, 20].map((amount) =>
                  actionPill({
                    label: this.currency(amount * 100),
                    disabled: this.pending || !!this.failed,
                    onClick: () => {
                      this.amount = amount.toFixed(2);
                    },
                  }),
                )}
              </div>`
            : nothing
        }${
          this.mode === "balance"
            ? html`<label class="family-field"
                >Reason (optional)<input
                  class="family-input"
                  maxlength="200"
                  .value=${this.note}
                  ?disabled=${this.pending}
                  @input=${(event: Event) => {
                    this.note = (event.target as HTMLInputElement).value;
                  }}
                  placeholder="e.g. Correcting a contribution"
              /></label>`
            : nothing
        }${this.formError ? html`<p class="form-error" role="alert">${this.formError}</p>` : nothing}
      </form>
      <p class="family-hint">
        ${this.mode === "add" ? "Record a contribution to the shared coffee pool." : this.mode === "balance" ? "Set the correct total. The adjustment stays in the history." : "Applies to everyone. Previous coffees keep their original price."}
      </p>
      ${
        stale
          ? notice({
              tone: "warning",
              message:
                "The pool changed while you were editing. Review the current balance before saving.",
              action: {
                label: "Use latest value",
                onClick: () => {
                  this.formRevision = this.pool!.revision;
                  this.amount = decimal(
                    this.mode === "balance"
                      ? this.pool!.balance
                      : this.pool!.price,
                  );
                  this.formBaseline = {
                    amount: this.amount,
                    note: this.note,
                  };
                },
              },
            })
          : nothing
      }`;
  }
  private editFooter() {
    if (!this.mode) return nothing;
    const stale =
      this.mode !== "add" && this.pool?.revision !== this.formRevision;
    return html`<button
        type="button"
        class="family-action"
        data-action="cancel-edit"
        ?disabled=${this.pending}
        @click=${this.flow.back}
      >
        Cancel
      </button>
      <button
        type="submit"
        form="coffee-edit-form"
        class="family-action primary form-submit"
        aria-busy=${this.pending ? "true" : "false"}
        ?disabled=${this.pending || !!this.failed || stale || !this.online}
      >
        ${this.pending ? html`${pendingIndicator()}Saving…` : this.mode === "add" ? "Add money" : this.mode === "balance" ? "Save balance" : "Save cup price"}
      </button>`;
  }
  private settingsContent() {
    if (!this.pool) return nothing;
    const blocked = this.pending || !!this.failed || !this.online;
    // Each row leads to a page of the dialog that is already open.
    return html`${navigationRow({
        label: "Price per cup",
        secondary: `${this.currency(this.pool.price)} · shared by everyone`,
        icon: ICONS.price,
        className: "settings-option price-option",
        hasPopup: false,
        disabled: blocked,
        onClick: () => this.open("price"),
      })}${navigationRow({
        label: "Adjust balance",
        secondary: "Correct the total with an audit trail",
        icon: ICONS.adjust,
        className: "settings-option balance-option",
        hasPopup: false,
        disabled: blocked,
        onClick: () => this.open("balance"),
      })}${navigationRow({
        label: "Reset ledger",
        secondary: this.supportsReset
          ? "Delete activity and start the balance at zero"
          : "Restart Home Assistant after updating to enable reset",
        icon: "mdi:delete-outline",
        tone: "error",
        className: "settings-option reset-option",
        hasPopup: false,
        disabled: blocked || !this.supportsReset,
        onClick: () => this.openReset(),
      })}
      <p class="family-hint">
        Your balance and history are saved in Home Assistant, including after
        restarts.
      </p>`;
  }
  private renderFlow(title: string) {
    const route = this.flow.current;
    const feedback = this.error
      ? notice({
          message: this.error,
          tone: "error",
          action: this.failed
            ? {
                label:
                  this.failed.name === "reset_ledger"
                    ? "Review reset"
                    : "Retry",
                onClick: () => {
                  const failed = this.failed;
                  if (failed?.name === "reset_ledger") this.openReset();
                  else if (failed)
                    void this.mutate(
                      failed.name,
                      failed.data,
                      failed.label,
                      failed,
                    );
                },
              }
            : undefined,
        })
      : this.pending
        ? notice({
            message:
              "Waiting for Home Assistant to confirm. Closing this view will not cancel the request.",
          })
        : nothing;
    const uncertainReset = this.failed?.name === "reset_ledger";
    const formTitle =
      route === "add"
        ? "Add money"
        : route === "balance"
          ? "Adjust balance"
          : "Price per cup";
    return renderFamilyDialog(this.flow, {
      title:
        route === "settings"
          ? "Coffee pool settings"
          : route === "reset"
            ? "Reset ledger?"
            : route === "undo"
              ? "Undo last action?"
              : formTitle,
      className: `${route}-dialog`,
      ariaDescribedBy: route === "reset" ? "reset-description" : undefined,
      // Cancel beside the action, in equal halves; an uncertain reset shows only Retry.
      footerLayout:
        route === "settings" || (route === "reset" && uncertainReset)
          ? undefined
          : "equal",
      content: html`<div class="page">
        ${
          route === "reset"
            ? this.resetContent(title)
            : html`${feedback}${
                route === "settings"
                  ? this.settingsContent()
                  : route === "undo"
                    ? html`<p class="family-message">
                        Undo “${this.undoSnapshot?.label}”? A reversal will be
                        added to the history.
                      </p>`
                    : this.editPanel()
              }`
        }
      </div>`,
      footer:
        route === "reset"
          ? this.resetFooter()
          : route === "undo"
            ? html` <button
                  class="family-action"
                  data-family-initial-focus
                  @click=${() => this.flow.back()}
                >
                  Keep it
                </button>
                <button
                  class="family-action destructive"
                  data-action="confirm-undo"
                  aria-busy=${this.pending ? "true" : "false"}
                  ?disabled=${this.pending || !!this.failed || !this.online || !this.undoSnapshot}
                  @click=${() => {
                    const value = this.undoSnapshot;
                    if (value)
                      void this.mutate(
                        "undo",
                        {
                          transaction_id: value.transaction_id,
                          expected_revision: value.expected_revision,
                        },
                        "Last action undone.",
                      );
                  }}
                >
                  ${this.pending ? html`${pendingIndicator()}Undoing…` : "Undo action"}
                </button>`
            : route === "settings"
              ? undefined
              : this.editFooter(),
    });
  }
  private activityContent(pool: Pool, blocked: boolean) {
    const latest = this.history.find((item) => item.undoable);
    return html`${
      this.history.length || !this.historyError
        ? html`<section
            class="history"
            aria-label="Coffee pool history"
            aria-busy=${this.historyLoading}
          >
            ${this.history.length ? this.history.map((item) => this.entry(item)) : asyncState(this.historyLoading ? { state: "loading", message: "Loading activity…" } : { state: "empty", message: "Your coffee story starts here. Add a contribution, then record your first coffee." })}
          </section>`
        : nothing
    }${
      this.historyError
        ? asyncState({
            state: "error",
            message: `History could not be loaded. ${this.historyError}`,
            retrying: this.historyLoading,
            onRetry: () => {
              if (this.online) void this.loadHistory();
            },
          })
        : nothing
    }${
      latest || this.hasMore
        ? html`<div class="family-actions history-actions">
            ${
              latest
                ? html`<button
                    type="button"
                    class="family-action quiet"
                    data-action="undo"
                    aria-haspopup="dialog"
                    ?disabled=${blocked || this.historyLoading}
                    @click=${(event: Event) => {
                      this.undoSnapshot = {
                        transaction_id: latest.id,
                        expected_revision: pool.revision,
                        label: actionLabels[latest.kind] || "last action",
                      };
                      this.flow.open(
                        "undo",
                        event.currentTarget as HTMLElement,
                      );
                    }}
                  >
                    ${icon("undo")} Undo last action
                  </button>`
                : nothing
            }${this.hasMore ? html`<button type="button" class="family-action quiet" data-action="more" aria-busy=${this.historyLoading ? "true" : "false"} ?disabled=${this.historyLoading || !this.online} @click=${() => this.loadHistory(true)}>${this.historyLoading ? html`${pendingIndicator()}Loading…` : html`${icon("expand")} Older activity`}</button>` : nothing}
          </div>`
        : nothing
    }`;
  }
  private disconnectedNotice() {
    return notice({
      tone: "warning",
      title: "Home Assistant is disconnected",
      message: "You can record a coffee again once it is back.",
    });
  }
  protected render() {
    if (!this.config) return nothing;
    const pool = this.pool;
    const blocked = this.pending || !!this.failed || !this.online;
    const disconnected = this.hass?.connected === false;
    // The tile and the header light up for a coffee that is being recorded or celebrated, and for nothing else.
    const lit =
      this.online &&
      (this.celebrating ||
        (this.pending && this.pendingAction === "buy_coffee"));
    const balance = pool ? this.currency(pool.balance) : "";
    const cups = pool ? Math.floor(Math.max(0, pool.balance) / pool.price) : 0;
    const title =
      this.config.title ||
      String(
        this.hass?.states[this.config.entity]?.attributes.friendly_name ||
          "Coffee pool",
      ).replace(/ balance$/i, "");
    return html`<ha-card
      ><div class="container">
        <div class="root">
          <header class="family-header">
            <div class="brand family-brand ${lit ? "on" : ""}">
              ${icon("coffee")}
            </div>
            <div class="family-identity">
              <h1 class="family-title">${title}</h1>
            </div>
            <button
              class="family-icon-button"
              data-action="settings"
              aria-label="Coffee pool settings"
              ?disabled=${!this.online}
              aria-haspopup="dialog"
              @click=${(event: Event) => this.flow.open("settings", event.currentTarget as HTMLElement)}
            >
              ${icon("settings")}
            </button>
          </header>
          ${
            !pool
              ? disconnected
                ? this.disconnectedNotice()
                : this.hass?.states[this.config.entity]
                  ? notice({
                      tone: "unavailable",
                      message:
                        "The coffee pool is unavailable. Controls will return when the integration reconnects.",
                    })
                  : notice({
                      message:
                        "Select a Coffee Tracker balance sensor in the card settings.",
                    })
              : html`<div class="family-tile-wrap">
                    ${tileGlow(buildGlow(GLOW_COLORS.active, "static", lit))}
                    <section
                      class="family-surface hero ${lit ? "on" : ""}"
                      aria-label="Coffee pool balance"
                    >
                      <div class="hero-top">
                        <div
                          class="family-main-reading"
                          style=${`--balance-chars:${balance.length}`}
                        >
                          <span class="family-main-label"
                            >Available balance</span
                          >
                          <strong class="family-main-value" data-balance
                            >${amountParts(balance).map((part) => html`<span>${part}</span>`)}</strong
                          >
                          <span
                            class="allowance ${pool.balance < 0 ? "owed" : ""}"
                            >${pool.balance < 0 ? "Add money to settle the balance" : html`Enough for <strong>${cups}</strong> ${cups === 1 ? "coffee" : "coffees"}`}</span
                          >
                        </div>
                        <div class="cup-side">
                          <div
                            class="cup-wrap ${this.celebrating ? "celebrate" : ""}"
                          >
                            ${cupArt()}${this.celebrating ? html`<span class="float-amount">−${this.currency(this.spent)}</span>` : nothing}
                          </div>
                          <button
                            type="button"
                            class="family-chip price"
                            data-tone="neutral"
                            data-action="price"
                            aria-haspopup="dialog"
                            aria-label=${`Change price per cup, currently ${this.currency(pool.price)}`}
                            ?disabled=${blocked}
                            @click=${(event: Event) => this.open("price", event.currentTarget as HTMLElement)}
                          >
                            ${this.currency(pool.price)} / cup
                          </button>
                        </div>
                      </div>
                      <button
                        type="button"
                        class="family-action primary purchase ${this.celebrating ? "celebrate" : ""}"
                        data-action="buy"
                        aria-busy=${this.pending && !this.mode ? "true" : "false"}
                        ?disabled=${blocked}
                        @click=${this.buy}
                      >
                        ${this.pending && !this.mode ? pendingIndicator() : icon(this.celebrating ? "check" : "coffee")}<span
                          >${this.pending && !this.mode ? (this.pendingAction === "buy_coffee" ? "Recording…" : "Saving…") : this.celebrating ? "Enjoy your coffee" : "Coffee purchased"}</span
                        ><span class="amount"
                          >−${this.currency(pool.price)}</span
                        >
                      </button>
                      <div class="family-actions toolbar">
                        <button
                          class="family-action"
                          data-action="add"
                          aria-haspopup="dialog"
                          ?disabled=${blocked}
                          @click=${(event: Event) => this.open("add", event.currentTarget as HTMLElement)}
                        >
                          ${icon("plus")} Add money</button
                        ><button
                          class="family-action"
                          data-action="balance"
                          aria-haspopup="dialog"
                          ?disabled=${blocked}
                          @click=${(event: Event) => this.open("balance", event.currentTarget as HTMLElement)}
                        >
                          ${icon("adjust")} Adjust balance
                        </button>
                      </div>
                    </section>
                  </div>
                  ${this.pending && this.pendingAction === "reset_ledger" && !this.resetOpen ? notice({ message: "Resetting ledger… Waiting for Home Assistant to confirm." }) : nothing}${disconnected ? this.disconnectedNotice() : nothing}${pool.balance < pool.price && pool.balance >= 0 ? notice({ tone: "warning", message: "Time for a top-up. You can still record a coffee; the balance will go below zero." }) : nothing}${
                    this.error && !this.resetOpen
                      ? notice({
                          tone: "error",
                          message: this.error,
                          body: this.failed
                            ? "The action was not confirmed. Retry safely with the same request, or check the history before dismissing."
                            : "This action was declined. Review the current values and try again.",
                          action: this.failed
                            ? {
                                label:
                                  this.failed.name === "reset_ledger"
                                    ? "Review reset"
                                    : "Retry",
                                className: "coffee-retry",
                                hasPopup:
                                  this.failed.name === "reset_ledger"
                                    ? "dialog"
                                    : undefined,
                                disabled: this.pending || !this.online,
                                onClick: () => {
                                  if (this.failed?.name === "reset_ledger")
                                    void this.openReset();
                                  else if (this.failed)
                                    void this.mutate(
                                      this.failed.name,
                                      this.failed.data,
                                      this.failed.label,
                                      this.failed,
                                    );
                                },
                              }
                            : undefined,
                          actions: [
                            {
                              label: "Dismiss",
                              emphasis: "quiet",
                              className: "coffee-dismiss",
                              disabled: this.pending,
                              onClick: () => {
                                this.failed = null;
                                this.error = "";
                                void this.loadHistory();
                              },
                            },
                          ],
                        })
                      : nothing
                  }${this.feedback ? notice({ message: this.feedback, tone: "success" }) : nothing}
                  <section class="family-disclosure family-surface activity">
                    <h2>
                      <button
                        type="button"
                        class="family-row"
                        data-action="activity"
                        aria-expanded=${this.activityExpanded}
                        aria-controls="coffee-activity"
                        @click=${() => {
                          this.activityExpanded = !this.activityExpanded;
                          this.undoConfirm = false;
                        }}
                      >
                        ${rowDisc({ icon: ICONS.history })}${rowCopy(
                          "Activity",
                          `${pool.count} ${pool.count === 1 ? "coffee" : "coffees"} enjoyed`,
                        )}<ha-icon
                          class="family-row-next"
                          icon=${this.activityExpanded ? "mdi:chevron-up" : "mdi:chevron-down"}
                          aria-hidden="true"
                        ></ha-icon>
                      </button>
                    </h2>
                    <div
                      id="coffee-activity"
                      class="family-disclosure-content"
                      ?hidden=${!this.activityExpanded}
                    >
                      ${this.activityExpanded ? this.activityContent(pool, blocked) : nothing}
                    </div>
                  </section>`
          }
        </div>
      </div>
      ${this.renderFlow(title)}</ha-card
    >`;
  }
}
if (!customElements.get("coffee-tracker-card"))
  customElements.define("coffee-tracker-card", CoffeeTrackerCard);
const registry = window as typeof window & {
  customCards?: Array<Record<string, unknown>>;
};
registry.customCards = registry.customCards || [];
if (!registry.customCards.some((card) => card.type === "coffee-tracker-card"))
  registry.customCards.push({
    type: "coffee-tracker-card",
    name: "Coffee Tracker",
    description:
      "A shared coffee pool with contributions, one-tap coffees, and an activity history.",
    preview: true,
  });
