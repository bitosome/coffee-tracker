import assert from "node:assert/strict";
import { after, afterEach, test } from "node:test";
import { Window } from "happy-dom";
import { createMockPool, mockConfig, entity } from "../preview/fixtures.mjs";
const browser = new Window({ url: "http://card.test/" });
for (const key of [
  "window",
  "document",
  "HTMLElement",
  "Element",
  "ShadowRoot",
  "Document",
  "CSSStyleSheet",
  "customElements",
  "Event",
  "CustomEvent",
  "MutationObserver",
  "Node",
  "HTMLInputElement",
  "HTMLSelectElement",
])
  Object.defineProperty(globalThis, key, {
    configurable: true,
    value: key === "window" ? browser : browser[key],
  });
await import("../custom_components/coffee_tracker/www/coffee-tracker-card.js");
const q = (card, selector) => card.shadowRoot.querySelector(selector);
const content = (card) => card.shadowRoot.textContent;
const mutations = (pool) =>
  pool.calls.filter((call) => call.name !== "get_history");
async function settle(card) {
  await card.updateComplete;
  await new Promise((resolve) => setTimeout(resolve, 8));
  await card.updateComplete;
}
// Wait for asynchronous confirmation instead of assuming one short settle is enough on slow CI.
async function until(card, predicate, timeout = 1000) {
  const deadline = Date.now() + timeout;
  while (!predicate() && Date.now() < deadline) await settle(card);
}
async function fixture(options = {}) {
  const pool = createMockPool({ delay: 0, ...options });
  const card = document.createElement("coffee-tracker-card");
  card.setConfig({ ...mockConfig, ...options.config });
  card.hass = { ...pool.hass(), ...options.hass };
  pool.subscribe((hass) => {
    card.hass = { ...hass, ...options.hass };
  });
  document.body.append(card);
  await settle(card);
  return { card, pool };
}
async function click(card, action) {
  q(card, `[data-action="${action}"]`).click();
  await settle(card);
}
async function press(card, selector) {
  q(card, selector).click();
  await settle(card);
}
async function input(card, value) {
  const input = q(card, "[data-amount]");
  input.value = value;
  input.dispatchEvent(new Event("input"));
  await settle(card);
}
async function submit(card) {
  q(card, "form").dispatchEvent(
    new Event("submit", { cancelable: true, bubbles: true }),
  );
  await settle(card);
}
afterEach(() => {
  for (const child of [...document.body.children]) child.remove();
});
after(async () => {
  await browser.happyDOM.abort();
  browser.close();
});

test("built card registers with HA and stub chooses only a marked balance sensor", async () => {
  const { card, pool } = await fixture();
  const klass = customElements.get("coffee-tracker-card");
  assert.ok(
    window.customCards.some((item) => item.type === "coffee-tracker-card"),
  );
  assert.equal(klass.getStubConfig(pool.hass()).entity, entity);
  assert.equal(
    klass.getStubConfig({
      states: { "sensor.fake": { state: "2", attributes: {} } },
    }).entity,
    "",
  );
  assert.deepEqual(card.getGridOptions(), {
    columns: 12,
    rows: "auto",
    min_columns: 6,
  });
  assert.throws(
    () => card.setConfig({ entity: "button.coffee" }),
    /balance sensor/,
  );
});
test("available balance, exact cup price, coffees available, and real persisted history render", async () => {
  const { card, pool } = await fixture();
  await click(card, "activity");
  assert.equal(q(card, "[data-balance]").textContent, "€24.50");
  assert.match(content(card), /€1.50 \/ cup/);
  assert.match(content(card), /Enough for\s+16/);
  assert.equal(card.shadowRoot.querySelectorAll(".entry").length, 5);
  assert.equal(mutations(pool).length, 0);
  assert.ok(q(card, '[data-action="more"]'));
});
test("purchase sends guarded request and waits for server acknowledgment before celebration", async () => {
  let resolve;
  const { card, pool } = await fixture();
  const original = card.hass.callService;
  card.hass = {
    ...card.hass,
    callService: (domain, name, data) =>
      name === "buy_coffee"
        ? new Promise((r) => {
            resolve = () => original(domain, name, data).then(r);
          })
        : original,
  };
  q(card, '[data-action="buy"]').click();
  await card.updateComplete;
  assert.equal(q(card, '[data-action="buy"]').disabled, true);
  assert.equal(q(card, ".celebrate"), null);
  assert.equal(q(card, "[data-balance]").textContent, "€24.50");
  resolve();
  await settle(card);
  assert.equal(q(card, "[data-balance]").textContent, "€23.00");
  assert.ok(q(card, ".celebrate"));
  const request = mutations(pool)[0];
  assert.equal(request.name, "buy_coffee");
  assert.equal(request.data.expected_revision, 1);
  assert.ok(request.data.request_id.length >= 8);
  assert.match(content(card), /Coffee recorded/);
});
test("rapid double click produces exactly one coffee", async () => {
  const { card, pool } = await fixture({ delay: 5 });
  const button = q(card, '[data-action="buy"]');
  button.click();
  button.click();
  await settle(card);
  await settle(card);
  assert.equal(mutations(pool).length, 1);
});
test("callWS uses the actual HA service response envelope", async () => {
  const { card, pool } = await fixture();
  const ws = [];
  card.hass = {
    ...pool.hass(),
    callWS: async (message) => {
      ws.push(message);
      return pool
        .hass()
        .callService(message.domain, message.service, message.service_data);
    },
  };
  await click(card, "buy");
  assert.equal(ws[0].type, "call_service");
  assert.equal(ws[0].return_response, true);
  assert.equal(ws[0].service, "buy_coffee");
  assert.ok(q(card, ".celebrate"));
});
test("external Watch purchase updates the shared balance and history without reload", async () => {
  const { card, pool } = await fixture();
  await click(card, "activity");
  await pool.externalCoffee();
  await settle(card);
  assert.equal(q(card, "[data-balance]").textContent, "€23.00");
  assert.match(content(card), /8\s+coffees\s+enjoyed/);
  assert.match(q(card, ".entry").textContent, /You/);
  assert.equal(q(card, ".celebrate"), null);
});
test("adding money handles comma decimal input and never rounds extra precision", async () => {
  const { card, pool } = await fixture();
  await click(card, "add");
  await input(card, "10,25");
  await submit(card);
  assert.equal(mutations(pool)[0].data.amount, "10.25");
  assert.equal(q(card, "[data-balance]").textContent, "€34.75");
  await click(card, "add");
  await input(card, "1.001");
  await submit(card);
  assert.equal(mutations(pool).length, 1);
  assert.match(content(card), /up to two decimal places/);
});
test("zero, negative, exponent, and malformed contributions do not reach HA", async () => {
  const { card, pool } = await fixture();
  await click(card, "add");
  for (const value of ["0", "-1", "1e3", "NaN", "1.2.3"]) {
    await input(card, value);
    await submit(card);
  }
  assert.equal(mutations(pool).length, 0);
});
test("balance correction supports negative cents and preserves reason and revision", async () => {
  const { card, pool } = await fixture();
  await click(card, "balance");
  await input(card, "-0.50");
  const note = q(card, "input[maxlength]");
  note.value = "Count correction";
  note.dispatchEvent(new Event("input"));
  await submit(card);
  const action = mutations(pool)[0];
  assert.equal(action.name, "set_balance");
  assert.equal(action.data.amount, "-0.50");
  assert.equal(action.data.note, "Count correction");
  assert.equal(action.data.expected_revision, 1);
  assert.match(q(card, "[data-balance]").textContent, /-€0.50/);
});
test("another user changing the pool prevents stale absolute balance overwrite", async () => {
  const { card, pool } = await fixture();
  await click(card, "balance");
  await input(card, "50");
  await pool.externalCoffee();
  await settle(card);
  assert.equal(q(card, '[type="submit"]').disabled, true);
  assert.match(content(card), /pool changed while you were editing/);
  assert.equal(mutations(pool).length, 1);
});
test("changing cup price affects future coffee and validates the supported maximum", async () => {
  const { card, pool } = await fixture();
  await click(card, "price");
  await input(card, "10000.01");
  await submit(card);
  assert.equal(mutations(pool).length, 0);
  await input(card, "2.35");
  await submit(card);
  assert.equal(mutations(pool)[0].name, "set_price");
  assert.equal(mutations(pool)[0].data.amount, "2.35");
  await click(card, "buy");
  assert.equal(q(card, "[data-balance]").textContent, "€22.15");
  assert.equal(q(card, ".float-amount").textContent, "−€2.35");
});
test("low and negative balances remain usable and explain overdraft", async () => {
  for (const balance of [75, -75]) {
    const { card, pool } = await fixture({ balance });
    assert.equal(q(card, '[data-action="buy"]').disabled, false);
    assert.match(
      content(card),
      balance < 0 ? /settle the balance/ : /below zero/,
    );
    await click(card, "buy");
    assert.equal(mutations(pool).length, 1);
    card.remove();
  }
});
test("history pagination retains unique actions and shows all available activity", async () => {
  const { card } = await fixture();
  await click(card, "activity");
  await click(card, "more");
  assert.equal(card.shadowRoot.querySelectorAll(".entry").length, 9);
  assert.equal(q(card, '[data-action="more"]'), null);
  assert.match(content(card), /Money added/);
  assert.match(content(card), /Pool opened/);
});
test("Undo is explicit, appends a reversal, and cannot repeatedly undo an undo", async () => {
  const { card, pool } = await fixture();
  await click(card, "activity");
  await click(card, "undo");
  assert.equal(mutations(pool).length, 0);
  assert.match(content(card), /reversal will be\s+added/);
  await click(card, "confirm-undo");
  assert.equal(mutations(pool)[0].name, "undo");
  await until(card, () => /Action undone/.test(content(card)));
  assert.equal(q(card, "[data-balance]").textContent, "€26.00");
  assert.match(content(card), /Action undone/);
  assert.equal(q(card, '[data-action="undo"]'), null);
});
test("unavailable integration and disconnected transport cannot trigger purchases", async () => {
  const { card, pool } = await fixture({ hass: { connected: false } });
  assert.equal(q(card, '[data-action="buy"]').disabled, true);
  assert.match(content(card), /disconnected/);
  q(card, '[data-action="buy"]').click();
  assert.equal(mutations(pool).length, 0);
  card.hass = {
    ...pool.hass(),
    states: {
      [entity]: { state: "unavailable", attributes: pool.state().attributes },
    },
  };
  await settle(card);
  assert.equal(q(card, '[data-action="buy"]'), null);
  // A pool that is unavailable by itself has its own words; a lost connection explains it better.
  assert.match(content(card), /coffee pool is unavailable/);
  assert.doesNotMatch(content(card), /disconnected/);
  card.hass = { ...card.hass, connected: false };
  await settle(card);
  assert.match(content(card), /Home Assistant is disconnected/);
  assert.doesNotMatch(content(card), /coffee pool is unavailable/);
});
test("the balance tile and the header light up only for a coffee being recorded or celebrated", async () => {
  const lit = (card) =>
    [
      q(card, ".hero").classList.contains("on"),
      q(card, ".family-brand").classList.contains("on"),
      !!q(card, ".glow-under .glow-overlay"),
      /box-shadow/.test(q(card, ".glow-under").getAttribute("style") || ""),
    ].join();
  const none = "false,false,false,false",
    all = "true,true,true,true";
  for (const options of [
    {},
    { balance: 75 },
    { balance: -225 },
    { hass: { connected: false } },
  ]) {
    const { card } = await fixture(options);
    assert.equal(lit(card), none);
    card.remove();
  }
  let resolve;
  const { card, pool } = await fixture();
  const original = card.hass.callService;
  const hold = {
    callService: (domain, name, data) =>
      ["buy_coffee", "add_funds"].includes(name)
        ? new Promise((done) => {
            resolve = () => original(domain, name, data).then(done);
          })
        : original(domain, name, data),
  };
  card.hass = { ...card.hass, ...hold };
  await click(card, "add");
  await input(card, "5");
  await submit(card);
  assert.equal(lit(card), none, "money on its way is not a coffee");
  resolve();
  await until(card, () => /added to the pool/.test(content(card)));
  assert.equal(lit(card), none);
  card.hass = { ...pool.hass(), ...hold };
  await click(card, "buy");
  assert.equal(lit(card), all, "while the purchase is being sent");
  card.hass = { ...card.hass, connected: false };
  await settle(card);
  assert.equal(lit(card), none, "never while disconnected");
  card.hass = { ...card.hass, connected: true };
  resolve();
  await until(card, () => q(card, ".celebrate"));
  assert.equal(lit(card), all, "while it is celebrated");
  card.celebrating = false;
  await settle(card);
  assert.equal(lit(card), none);
});
test("unknown action outcome shows safe retry, no false success, and reuses request ID", async () => {
  const { card, pool } = await fixture({ failOnce: true });
  await click(card, "buy");
  assert.equal(q(card, ".celebrate"), null);
  assert.match(content(card), /not confirmed/);
  assert.equal(q(card, '[data-action="buy"]').disabled, true);
  const id = mutations(pool)[0].data.request_id;
  await press(card, ".coffee-retry");
  assert.equal(mutations(pool)[1].data.request_id, id);
  assert.equal(q(card, "[data-balance]").textContent, "€23.00");
  assert.ok(q(card, ".celebrate"));
});
test("lost acknowledgment after committed purchase retries without charging twice", async () => {
  const { card, pool } = await fixture();
  const original = pool.hass().callService;
  let lost = true;
  const wrapped = async (domain, name, data) => {
    const result = await original(domain, name, data);
    if (name === "buy_coffee" && lost) {
      lost = false;
      throw new Error("Connection lost");
    }
    return result;
  };
  card.hass = { ...pool.hass(), callService: wrapped };
  await click(card, "buy");
  assert.equal(q(card, "[data-balance]").textContent, "€23.00");
  assert.ok(q(card, ".coffee-retry"));
  await press(card, ".coffee-retry");
  assert.equal(q(card, "[data-balance]").textContent, "€23.00");
  assert.equal(
    pool.history().filter((item) => item.kind === "buy_coffee").length,
    8,
  );
});
test("declared validation rejection keeps editing available and does not offer doomed retry", async () => {
  const { card, pool } = await fixture();
  card.hass = {
    ...pool.hass(),
    callService: async (domain, name, data) => {
      if (name === "buy_coffee")
        throw {
          code: "service_validation_error",
          message:
            "stale_revision: The pool changed. Review the latest balance.",
        };
      return pool.hass().callService(domain, name, data);
    },
  };
  await click(card, "buy");
  assert.equal(q(card, ".coffee-retry"), null);
  assert.equal(q(card, '[data-action="buy"]').disabled, false);
  assert.match(content(card), /action was declined/);
  assert.equal(q(card, ".celebrate"), null);
});
test("permission rejection does not claim an uncertain payment", async () => {
  const { card, pool } = await fixture();
  card.hass = {
    ...pool.hass(),
    callService: async (domain, name, data) => {
      if (name === "buy_coffee")
        throw {
          code: "unauthorized",
          message: "You do not have permission to control this pool.",
        };
      return pool.hass().callService(domain, name, data);
    },
  };
  await click(card, "buy");
  assert.match(content(card), /permission/);
  assert.equal(q(card, ".coffee-retry"), null);
});
test("history failure has its own retry and never disables the coffee button", async () => {
  const { card, pool } = await fixture();
  await click(card, "activity");
  card.hass = {
    ...pool.hass(),
    callService: async () => {
      throw new Error("History offline");
    },
  };
  await card.loadHistory();
  await settle(card);
  assert.match(content(card), /History could not be loaded/);
  assert.equal(q(card, '[data-action="buy"]').disabled, false);
});
test("new pool guides first contribution and does not fabricate transactions", async () => {
  const { card, pool } = await fixture({ empty: true });
  await click(card, "activity");
  assert.match(content(card), /coffee story starts here/);
  assert.equal(card.shadowRoot.querySelectorAll(".entry").length, 0);
  assert.equal(mutations(pool).length, 0);
});
test("editor lists only real coffee pools and emits config changes", async () => {
  const { pool } = await fixture();
  const editor = customElements.get("coffee-tracker-card").getConfigElement();
  editor.setConfig(mockConfig);
  editor.hass = {
    ...pool.hass(),
    states: {
      ...pool.hass().states,
      "sensor.other": {
        state: "50",
        attributes: { friendly_name: "Not a pool" },
      },
    },
  };
  document.body.append(editor);
  await settle(editor);
  assert.deepEqual(
    [...q(editor, "select").options].map((item) => item.value),
    ["", entity],
  );
  let event;
  editor.addEventListener("config-changed", (e) => {
    event = e;
  });
  const title = q(editor, "[data-title]");
  title.value = "Office coffee";
  title.dispatchEvent(new Event("input"));
  assert.equal(event.detail.config.title, "Office coffee");
  assert.equal(event.detail.config.entity, entity);
});
test("templates escape contributed notes and user names", async () => {
  const { card, pool } = await fixture();
  await click(card, "activity");
  await click(card, "balance");
  await input(card, "22");
  const note = q(card, "input[maxlength]");
  note.value = "<img src=x onerror=alert(1)>";
  note.dispatchEvent(new Event("input"));
  await submit(card);
  assert.equal(q(card, "img"), null);
  assert.match(content(card), /<img src=x/);
});
test("built styles include narrow layouts, keyboard focus, and reduced motion", async () => {
  const klass = customElements.get("coffee-tracker-card");
  const css = klass.styles
    .flat(Infinity)
    .map((style) => style.cssText)
    .join("");
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /focus-visible/);
  assert.match(css, /max-width:\s*340px/);
  assert.match(css, /isolation:\s*isolate/);
});

test("callService fallback asks for service response in the sixth argument", async () => {
  const { card, pool } = await fixture();
  const calls = [];
  card.hass = {
    ...pool.hass(),
    callService: async (...args) => {
      calls.push(args);
      return pool.hass().callService(...args);
    },
  };
  await click(card, "buy");
  const purchase = calls.find((args) => args[1] === "buy_coffee");
  assert.equal(purchase.length, 6);
  assert.equal(purchase[3], undefined);
  assert.equal(purchase[4], false);
  assert.equal(purchase[5], true);
  assert.ok(q(card, ".celebrate"));
});

test("Activity starts collapsed and removes hidden controls from the tab order", async () => {
  const { card, pool } = await fixture();
  const toggle = q(card, '[data-action="activity"]');
  assert.equal(toggle.getAttribute("aria-expanded"), "false");
  assert.equal(toggle.getAttribute("aria-controls"), "coffee-activity");
  assert.equal(q(card, "#coffee-activity").hidden, true);
  assert.equal(q(card, ".entry"), null);
  assert.equal(q(card, '[data-action="undo"]'), null);
  assert.equal(q(card, '[data-action="more"]'), null);
  assert.equal(card.getCardSize(), 4);
  await click(card, "activity");
  assert.equal(toggle.getAttribute("aria-expanded"), "true");
  assert.equal(card.shadowRoot.querySelectorAll(".entry").length, 5);
  assert.equal(card.getCardSize(), 7);
  await click(card, "undo");
  q(card, "dialog [title=Close]").click();
  await settle(card);
  await click(card, "activity");
  assert.equal(q(card, '[data-action="confirm-undo"]'), null);
  assert.equal(q(card, "#coffee-activity").children.length, 0);
  await pool.externalCoffee();
  await settle(card);
  assert.equal(toggle.getAttribute("aria-expanded"), "false");
  assert.match(toggle.textContent.replace(/\s+/g, " "), /8 coffees enjoyed/);
  await click(card, "activity");
  assert.equal(q(card, '[data-action="confirm-undo"]'), null);
});

test("header uses a bounded canonical settings icon and omits the shared-pool subtitle", async () => {
  const { card } = await fixture();
  assert.equal(
    q(card, '[data-action="settings"] ha-icon').icon,
    "mdi:cog-outline",
  );
  assert.equal(q(card, ".subtitle"), null);
  assert.doesNotMatch(content(card), /a shared coffee pool/i);
  const css = customElements
    .get("coffee-tracker-card")
    .styles.flat(Infinity)
    .map((s) => s.cssText)
    .join("");
  assert.match(css, /\.family-icon-button ha-icon\s*\{[^}]*width:\s*22px/);
  assert.match(css, /\.family-icon-button ha-icon\s*\{[^}]*height:\s*22px/);
  assert.doesNotMatch(css, /(^|\})\s*ha-icon\s*\{/);
  assert.doesNotMatch(css, /\.icon\s*\{/);
});

async function openReset(card) {
  await click(card, "settings");
  await press(card, ".reset-option");
}

test("reset is only available in Settings and opens a descriptive modal without mutation", async () => {
  const { card, pool } = await fixture();
  assert.equal(q(card, ".reset-option"), null);
  await openReset(card);
  const dialog = q(card, "dialog");
  assert.equal(dialog.open, true);
  assert.equal(dialog.getAttribute("aria-label"), "Reset ledger?");
  assert.equal(dialog.getAttribute("aria-describedby"), "reset-description");
  assert.match(dialog.textContent, /Delete all activity/);
  assert.match(dialog.textContent, /coffee count to zero/);
  assert.match(dialog.textContent, /affects everyone/);
  assert.match(dialog.textContent, /cannot be undone/);
  assert.match(
    dialog.textContent,
    /Cup price[\s\S]*€1.50[\s\S]*currency.*EUR[\s\S]*stay the same/,
  );
  assert.equal(
    card.shadowRoot.activeElement,
    q(card, '[data-action="cancel-reset"]'),
  );
  assert.equal(mutations(pool).length, 0);
});

test("Cancel and Escape close the reset modal without changing the ledger", async () => {
  const { card, pool } = await fixture();
  await openReset(card);
  await click(card, "cancel-reset");
  assert.equal(q(card, ".reset-dialog"), null);
  assert.ok(q(card, ".settings-dialog"));
  assert.equal(card.shadowRoot.activeElement, q(card, "[data-family-heading]"));
  await press(card, ".reset-option");
  const escape = new Event("cancel", { cancelable: true });
  q(card, "dialog").dispatchEvent(escape);
  await settle(card);
  assert.equal(escape.defaultPrevented, true);
  assert.equal(q(card, "dialog"), null);
  assert.equal(pool.history().length, 9);
  assert.equal(mutations(pool).length, 0);
});

test("confirmed reset clears activity, balance, and count, preserves cup price, and keeps the pool usable", async () => {
  const { card, pool } = await fixture({ price: 235 });
  await openReset(card);
  await click(card, "confirm-reset");
  const request = mutations(pool)[0];
  assert.equal(request.name, "reset_ledger");
  assert.equal(request.data.entity_id, entity);
  assert.equal(request.data.confirmed, true);
  assert.equal(request.data.expected_revision, 1);
  assert.ok(request.data.request_id.length >= 8);
  assert.equal(pool.state().attributes.revision, 2);
  assert.equal(pool.state().attributes.coffee_count, 0);
  assert.equal(pool.state().attributes.cup_price_minor, 235);
  assert.equal(pool.state().attributes.currency, "EUR");
  assert.equal(pool.history().length, 0);
  assert.equal(q(card, "dialog"), null);
  assert.equal(q(card, "[data-balance]").textContent, "€0.00");
  assert.match(content(card), /Ledger reset/);
  assert.equal(
    q(card, '[data-action="activity"]').getAttribute("aria-expanded"),
    "false",
  );
  await click(card, "activity");
  assert.match(content(card), /coffee story starts here/);
  assert.equal(q(card, '[data-action="undo"]'), null);
  await click(card, "add");
  await input(card, "10");
  await submit(card);
  assert.equal(q(card, "[data-balance]").textContent, "€10.00");
  await click(card, "buy");
  assert.equal(q(card, "[data-balance]").textContent, "€7.65");
});

test("new card instance sees the cleared shared pool without reviving old activity", async () => {
  const { card, pool } = await fixture();
  await openReset(card);
  await click(card, "confirm-reset");
  card.remove();
  const reloaded = document.createElement("coffee-tracker-card");
  reloaded.setConfig(mockConfig);
  reloaded.hass = pool.hass();
  document.body.append(reloaded);
  await settle(reloaded);
  assert.equal(q(reloaded, "[data-balance]").textContent, "€0.00");
  assert.equal(
    q(reloaded, '[data-action="activity"]').getAttribute("aria-expanded"),
    "false",
  );
  await click(reloaded, "activity");
  assert.equal(q(reloaded, ".entry"), null);
  assert.equal(q(reloaded, '[data-action="undo"]'), null);
});

test("incoming Watch action requires review and a separate fresh confirmation", async () => {
  const { card, pool } = await fixture();
  await openReset(card);
  await pool.externalCoffee();
  await settle(card);
  assert.equal(q(card, '[data-action="confirm-reset"]').disabled, true);
  assert.match(q(card, "dialog").textContent, /pool changed/);
  assert.match(q(card, ".reset-summary").textContent, /€24.50/);
  await click(card, "confirm-reset");
  assert.equal(
    mutations(pool).filter((c) => c.name === "reset_ledger").length,
    0,
  );
  await click(card, "review-reset");
  assert.equal(q(card, '[data-action="confirm-reset"]').disabled, false);
  assert.match(q(card, ".reset-summary").textContent, /€23.00/);
  assert.equal(
    mutations(pool).filter((c) => c.name === "reset_ledger").length,
    0,
  );
  await click(card, "confirm-reset");
  assert.equal(mutations(pool).at(-1).data.expected_revision, 2);
});

test("pending reset prevents duplicate submission while allowing dismissal without cancellation", async () => {
  const { card, pool } = await fixture();
  await openReset(card);
  const original = pool.hass().callService;
  let resolve;
  card.hass = {
    ...pool.hass(),
    callService: (domain, name, data) =>
      name === "reset_ledger"
        ? new Promise((r) => {
            resolve = () => original(domain, name, data).then(r);
          })
        : original(domain, name, data),
  };
  const button = q(card, '[data-action="confirm-reset"]');
  button.click();
  button.click();
  await card.updateComplete;
  assert.equal(button.disabled, true);
  assert.equal(q(card, '[data-action="cancel-reset"]').disabled, true);
  q(card, "dialog").dispatchEvent(new Event("cancel", { cancelable: true }));
  await card.updateComplete;
  assert.equal(q(card, "dialog"), null);
  assert.match(content(card), /Resetting ledger… Waiting for Home Assistant/);
  assert.equal(q(card, '[data-action="buy"]').disabled, true);
  assert.equal(q(card, "[data-balance]").textContent, "€24.50");
  resolve();
  await settle(card);
  assert.equal(
    mutations(pool).filter((c) => c.name === "reset_ledger").length,
    1,
  );
  assert.equal(q(card, "dialog"), null);
});

test("unconfirmed reset can only retry inside the modal with the original request", async () => {
  const { card, pool } = await fixture({ failOnce: true });
  await openReset(card);
  await click(card, "confirm-reset");
  assert.equal(q(card, "dialog").open, true);
  assert.match(q(card, "dialog").textContent, /not confirmed/);
  assert.equal(pool.history().length, 9);
  const request = mutations(pool)[0].data;
  assert.equal(q(card, '[data-action="cancel-reset"]'), null);
  q(card, 'dialog [title="Close"]').click();
  await settle(card);
  assert.equal(q(card, "dialog"), null);
  assert.equal(q(card, '[data-action="buy"]').disabled, true);
  assert.match(q(card, ".coffee-retry").textContent, /Review reset/);
  await press(card, ".coffee-retry");
  assert.equal(mutations(pool).length, 1);
  assert.equal(q(card, "dialog").open, true);
  await click(card, "confirm-reset");
  assert.deepEqual(mutations(pool)[1].data, request);
  assert.equal(pool.history().length, 0);
});

test("retry of an already completed reset preserves later Watch activity", async () => {
  const { card, pool } = await fixture();
  await openReset(card);
  const original = pool.hass().callService;
  card.hass = {
    ...pool.hass(),
    callService: async (domain, name, data) => {
      const result = await original(domain, name, data);
      if (name === "reset_ledger") throw new Error("Acknowledgment lost");
      return result;
    },
  };
  await click(card, "confirm-reset");
  assert.equal(pool.history().length, 0);
  assert.equal(q(card, "dialog").open, true);
  await pool.externalCoffee();
  await settle(card);
  assert.equal(pool.history().length, 1);
  const id = mutations(pool)[0].data.request_id;
  await click(card, "confirm-reset");
  assert.equal(mutations(pool).at(-1).data.request_id, id);
  assert.equal(pool.history().length, 1);
  assert.equal(q(card, "[data-balance]").textContent, "-€1.50");
  assert.equal(pool.state().attributes.coffee_count, 1);
  assert.doesNotMatch(content(card), /are now zero/);
});

test("server-declared reset rejection keeps its modal open without a transport retry", async () => {
  const { card, pool } = await fixture();
  await openReset(card);
  card.hass = {
    ...pool.hass(),
    callService: async (domain, name, data) => {
      if (name === "reset_ledger")
        throw {
          code: "unauthorized",
          message: "You cannot control this pool.",
        };
      return pool.hass().callService(domain, name, data);
    },
  };
  await click(card, "confirm-reset");
  assert.equal(q(card, "dialog").open, true);
  assert.match(q(card, "dialog").textContent, /cannot control/);
  assert.doesNotMatch(q(card, "dialog").textContent, /not confirmed/);
  assert.equal(pool.history().length, 9);
  await click(card, "cancel-reset");
  assert.equal(q(card, ".coffee-retry"), null);
  assert.equal(q(card, '[data-action="buy"]').disabled, false);
});

test("old integration versions explain the required update without sending a missing reset service", async () => {
  const { card, pool } = await fixture();
  const old = pool.state();
  delete old.attributes.supports_reset;
  card.hass = { ...pool.hass(), states: { [entity]: old } };
  await settle(card);
  await click(card, "settings");
  assert.equal(q(card, ".reset-option").disabled, true);
  assert.match(content(card), /Restart Home Assistant after updating/);
  await press(card, ".reset-option");
  assert.equal(q(card, ".reset-dialog"), null);
  assert.ok(q(card, ".settings-dialog"));
  assert.equal(mutations(pool).length, 0);
  assert.equal(q(card, '[data-action="buy"]').disabled, false);
});

test("reset cannot be confirmed after transport disconnects", async () => {
  const { card, pool } = await fixture();
  await openReset(card);
  card.hass = { ...pool.hass(), connected: false };
  await settle(card);
  assert.equal(q(card, '[data-action="confirm-reset"]').disabled, true);
  await click(card, "confirm-reset");
  assert.equal(mutations(pool).length, 0);
  await click(card, "cancel-reset");
  assert.equal(q(card, ".reset-dialog"), null);
  assert.ok(q(card, ".settings-dialog"));
});

test("preview reset retires old request IDs rather than resurrecting deleted financial actions", async () => {
  const pool = createMockPool({ delay: 0 });
  const service = pool.hass().callService;
  const oldRequest = {
    entity_id: entity,
    amount: "10.00",
    request_id: "old-contribution",
  };
  await service("coffee_tracker", "add_funds", oldRequest);
  await service("coffee_tracker", "reset_ledger", {
    entity_id: entity,
    confirmed: true,
    expected_revision: 2,
    request_id: "reset-request",
  });
  await assert.rejects(
    service("coffee_tracker", "add_funds", oldRequest),
    (error) => error.code === "service_validation_error",
  );
  assert.equal(pool.history().length, 0);
  assert.equal(pool.state().attributes.balance_minor, 0);
});

test("every reset confirmation has the shared X, safe initial focus and focus return", async () => {
  const { card, pool } = await fixture();
  await openReset(card);
  const close = q(card, 'dialog [title="Close"]');
  assert.equal(close.querySelector("ha-icon").icon, "mdi:close");
  assert.equal(close.title, "Close");
  assert.equal(close.classList.contains("family-icon-button"), true);
  assert.equal(q(card, "dialog").classList.contains("family-dialog"), true);
  assert.equal(
    card.shadowRoot.activeElement,
    q(card, '[data-action="cancel-reset"]'),
  );
  close.click();
  await settle(card);
  assert.equal(q(card, "dialog"), null);
  assert.equal(
    card.shadowRoot.activeElement,
    q(card, '[data-action="settings"]'),
  );
  assert.equal(mutations(pool).length, 0);
});

test("removing the card disposes its modal and pending modal opens cannot outlive it", async () => {
  const { card, pool } = await fixture();
  await openReset(card);
  const dialog = q(card, "dialog");
  card.remove();
  await settle(card);
  assert.equal(dialog.open, false);
  assert.equal(mutations(pool).length, 0);
});

test("standard coffee controls use MDI while the decorative cup remains an illustration", async () => {
  const { card } = await fixture();
  assert.equal(q(card, '[data-action="add"] ha-icon').icon, "mdi:plus");
  assert.equal(
    q(card, '[data-action="balance"] ha-icon').icon,
    "mdi:pencil-outline",
  );
  assert.equal(q(card, ".cup-art").tagName.toLowerCase(), "svg");
  assert.equal(q(card, "button svg"), null);
});

const flowButton = (card, label) =>
  [...card.shadowRoot.querySelectorAll("dialog button")].find(
    (button) => button.textContent.trim() === label,
  );
const closeFlow = (card) => q(card, 'dialog [title="Close"]').click();

test("Settings children use one modal with Back; X guards a changed draft and keeps the dashboard fixed", async () => {
  const { card, pool } = await fixture();
  const overview = q(card, ".root");
  const before = overview.textContent;
  await click(card, "settings");
  const dialog = q(card, "dialog");
  q(card, ".settings-option").click();
  await settle(card);
  assert.equal(q(card, "dialog"), dialog);
  assert.ok(q(card, ".price-dialog"));
  assert.equal(
    q(card, 'dialog [title="Back"]').getAttribute("aria-label"),
    "Back",
  );
  assert.equal(card.shadowRoot.activeElement, q(card, "[data-amount]"));
  await input(card, "2.75");
  closeFlow(card);
  await settle(card);
  assert.match(dialog.textContent, /Discard unsaved changes/);
  assert.equal(card.shadowRoot.activeElement, q(card, "[data-family-keep]"));
  q(card, "[data-family-keep]").click();
  await settle(card);
  assert.equal(q(card, "[data-amount]").value, "2.75");
  q(card, 'dialog [title="Back"]').click();
  await settle(card);
  flowButton(card, "Discard changes").click();
  await settle(card);
  assert.ok(q(card, ".settings-dialog"));
  assert.equal(q(card, 'dialog [title="Back"]'), null);
  assert.equal(overview.textContent, before);
  closeFlow(card);
  await settle(card);
  assert.equal(q(card, "dialog"), null);
  assert.equal(
    card.shadowRoot.activeElement,
    q(card, '[data-action="settings"]'),
  );
  assert.equal(mutations(pool).length, 0);
});

test("Escape and backdrop use the same draft guard; telemetry preserves editing value and focus", async () => {
  const { card, pool } = await fixture();
  await click(card, "add");
  await input(card, "12.50");
  const dialog = q(card, "dialog"),
    field = q(card, "[data-amount]");
  field.focus();
  await pool.externalCoffee();
  await settle(card);
  assert.equal(q(card, "[data-amount]"), field);
  assert.equal(field.value, "12.50");
  assert.equal(card.shadowRoot.activeElement, field);
  dialog.dispatchEvent(new Event("cancel", { cancelable: true }));
  await settle(card);
  assert.ok(q(card, "[data-family-keep]"));
  dialog.dispatchEvent(new Event("cancel", { cancelable: true }));
  await settle(card);
  assert.equal(q(card, "[data-family-keep]"), null);
  assert.equal(card.shadowRoot.activeElement, field);
  dialog.getBoundingClientRect = () => ({
    left: 10,
    right: 300,
    top: 10,
    bottom: 400,
  });
  for (const type of ["pointerdown", "pointerup"])
    dialog.dispatchEvent(
      new browser.PointerEvent(type, { clientX: 1, clientY: 1, bubbles: true }),
    );
  await settle(card);
  assert.ok(q(card, "[data-family-keep]"));
  flowButton(card, "Discard changes").click();
  await settle(card);
  assert.equal(q(card, "dialog"), null);
  assert.equal(
    mutations(pool).filter((call) => call.name === "add_funds").length,
    0,
  );
});

test("late save acknowledgement cannot close a newer settings flow or permit duplicate ledger writes", async () => {
  const { card, pool } = await fixture();
  await click(card, "add");
  await input(card, "5");
  const original = pool.hass().callService;
  let complete;
  card.hass = {
    ...pool.hass(),
    callService: (domain, name, data) =>
      name === "add_funds"
        ? new Promise((resolve) => {
            complete = () => original(domain, name, data).then(resolve);
          })
        : original(domain, name, data),
  };
  await submit(card);
  closeFlow(card);
  await settle(card);
  assert.equal(q(card, "dialog"), null);
  assert.equal(q(card, '[data-action="buy"]').disabled, true);
  await click(card, "settings");
  const newer = q(card, "dialog");
  assert.ok(q(card, ".settings-dialog"));
  assert.equal(q(card, ".settings-option").disabled, true);
  complete();
  await settle(card);
  assert.equal(q(card, "dialog"), newer);
  assert.ok(q(card, ".settings-dialog"));
  assert.equal(q(card, ".settings-option").disabled, false);
  assert.equal(
    mutations(pool).filter((call) => call.name === "add_funds").length,
    1,
  );
});

test("a late response from a prior pool configuration cannot clear a new request or close its form", async () => {
  const { card, pool } = await fixture();
  let oldDone, newDone;
  const original = pool.hass().callService;
  card.hass = {
    ...pool.hass(),
    callService: (domain, name, data) =>
      name === "add_funds"
        ? new Promise((resolve) => {
            oldDone = resolve;
          })
        : original(domain, name, data),
  };
  await click(card, "add");
  await input(card, "2");
  await submit(card);
  card.setConfig({ ...mockConfig, entity: "sensor.other_pool" });
  card.hass = {
    ...pool.hass(),
    states: { "sensor.other_pool": pool.state() },
    callService: (domain, name, data) =>
      name === "add_funds"
        ? new Promise((resolve) => {
            newDone = resolve;
          })
        : original(domain, name, data),
  };
  await settle(card);
  await click(card, "add");
  await input(card, "3");
  await submit(card);
  oldDone({ revision: 2, transaction_id: "old" });
  await settle(card);
  assert.equal(q(card, ".form-submit").disabled, true);
  assert.equal(q(card, "[data-amount]").value, "3");
  newDone({ revision: 2, transaction_id: "new" });
  await settle(card);
  assert.equal(q(card, "dialog"), null);
});

test("modal launchers expose dialog semantics while activity remains a disclosure", async () => {
  const { card, pool } = await fixture();
  for (const action of ["settings", "price", "add", "balance"]) {
    const button = q(card, `[data-action="${action}"]`);
    assert.equal(button.getAttribute("aria-haspopup"), "dialog");
    assert.equal(button.hasAttribute("aria-expanded"), false);
  }
  assert.equal(
    q(card, '[data-action="settings"] ha-icon').icon,
    "mdi:cog-outline",
  );
  const activity = q(card, '[data-action="activity"]');
  assert.equal(activity.getAttribute("aria-expanded"), "false");
  assert.equal(activity.hasAttribute("aria-haspopup"), false);
  await click(card, "activity");
  assert.equal(
    q(card, '[data-action="undo"]').getAttribute("aria-haspopup"),
    "dialog",
  );
  assert.equal(mutations(pool).length, 0);
});

function deferService(card, pool, service) {
  const original = pool.hass().callService;
  const control = {};
  card.hass = {
    ...pool.hass(),
    callService: (domain, name, data) =>
      name === service
        ? new Promise((resolve) => {
            control.resolve = () => original(domain, name, data).then(resolve);
          })
        : original(domain, name, data),
  };
  return control;
}

test("pending ledger writes show the shared busy indicator with a readable label", async () => {
  const { card, pool } = await fixture();
  const purchase = deferService(card, pool, "buy_coffee");
  q(card, '[data-action="buy"]').click();
  await card.updateComplete;
  const buy = q(card, '[data-action="buy"]');
  assert.equal(buy.getAttribute("aria-busy"), "true");
  assert.ok(buy.querySelector(".family-pending-indicator"));
  assert.match(buy.textContent, /Recording…/);
  purchase.resolve();
  await settle(card);
  assert.equal(buy.getAttribute("aria-busy"), "false");
  assert.equal(buy.querySelector(".family-pending-indicator"), null);
  await click(card, "add");
  await input(card, "5");
  const save = deferService(card, pool, "add_funds");
  await submit(card);
  const submitButton = q(card, ".form-submit");
  assert.equal(submitButton.getAttribute("aria-busy"), "true");
  assert.ok(submitButton.querySelector(".family-pending-indicator"));
  assert.match(submitButton.textContent, /Saving…/);
  save.resolve();
  await settle(card);
  await openReset(card);
  const reset = deferService(card, pool, "reset_ledger");
  q(card, '[data-action="confirm-reset"]').click();
  await card.updateComplete;
  const confirm = q(card, '[data-action="confirm-reset"]');
  assert.equal(confirm.getAttribute("aria-busy"), "true");
  assert.ok(confirm.querySelector(".family-pending-indicator"));
  reset.resolve();
  await settle(card);
});

test("two-button confirmations use the equal footer; an uncertain reset keeps one Retry", async () => {
  const { card } = await fixture({ failOnce: true });
  await openReset(card);
  assert.ok(q(card, ".family-dialog-footer.equal"));
  assert.equal(
    card.shadowRoot.activeElement,
    q(card, '[data-action="cancel-reset"]'),
  );
  await click(card, "confirm-reset");
  assert.equal(q(card, ".family-dialog-footer.equal"), null);
  assert.equal(q(card, ".family-dialog-footer").children.length, 1);
  closeFlow(card);
  await settle(card);
  const fresh = await fixture();
  await click(fresh.card, "activity");
  await click(fresh.card, "undo");
  assert.ok(q(fresh.card, ".family-dialog-footer.equal"));
  assert.equal(
    fresh.card.shadowRoot.activeElement.textContent.trim(),
    "Keep it",
  );
});

test("every form has Cancel beside its action, in equal halves; Cancel changes nothing", async () => {
  const { card, pool } = await fixture();
  for (const [action, label] of [
    ["add", "Add money"],
    ["balance", "Save balance"],
    ["price", "Save cup price"],
  ]) {
    await click(card, action);
    const footer = q(card, "dialog footer.equal");
    assert.deepEqual(
      [...footer.children].map((button) => button.textContent.trim()),
      ["Cancel", label],
    );
    // The field keeps the first focus.
    assert.equal(card.shadowRoot.activeElement, q(card, "[data-amount]"));
    await click(card, "cancel-edit");
    assert.equal(q(card, "dialog"), null);
    assert.equal(
      card.shadowRoot.activeElement,
      q(card, `[data-action="${action}"]`),
    );
  }
  // From Settings it goes back to Settings, and a changed draft is asked about.
  await click(card, "settings");
  await press(card, ".price-option");
  await input(card, "2.75");
  await click(card, "cancel-edit");
  assert.match(q(card, "dialog").textContent, /Discard unsaved changes/);
  flowButton(card, "Discard changes").click();
  await settle(card);
  assert.ok(q(card, ".settings-dialog"));
  assert.equal(mutations(pool).length, 0);
});

test("Cancel waits while a form is being saved", async () => {
  const { card, pool } = await fixture();
  await click(card, "add");
  await input(card, "5");
  const save = deferService(card, pool, "add_funds");
  await submit(card);
  assert.equal(q(card, '[data-action="cancel-edit"]').disabled, true);
  save.resolve();
  await settle(card);
  assert.equal(q(card, "dialog"), null);
});

test("form dialogs submit from a primary footer action linked to the form", async () => {
  const { card, pool } = await fixture();
  await click(card, "add");
  const form = q(card, "form");
  const button = q(card, "dialog footer .form-submit");
  assert.equal(form.querySelector('[type="submit"]'), null);
  assert.equal(button.getAttribute("type"), "submit");
  assert.equal(button.getAttribute("form"), form.id);
  assert.ok(button.classList.contains("family-action"));
  assert.ok(button.classList.contains("primary"));
  await input(card, "4");
  await submit(card);
  assert.equal(mutations(pool)[0].name, "add_funds");
});

test("card notices use shared tones with severity icons and quiet recovery", async () => {
  const offline = await fixture({ hass: { connected: false } });
  const lost = q(offline.card, ".family-notice");
  assert.equal(lost.dataset.tone, "warning");
  assert.equal(
    lost.querySelector(".family-notice-title").textContent,
    "Home Assistant is disconnected",
  );
  assert.equal(
    lost.querySelector(".family-notice-message").textContent,
    "You can record a coffee again once it is back.",
  );
  assert.equal(q(offline.card, ".notice"), null);
  offline.card.remove();
  const low = await fixture({ balance: 75 });
  assert.match(
    q(low.card, '.family-notice[data-tone="warning"]').textContent,
    /top-up/,
  );
  assert.ok(
    q(low.card, '.family-notice[data-tone="warning"] .family-notice-icon'),
  );
  low.card.remove();
  const { card } = await fixture({ failOnce: true });
  await click(card, "buy");
  const error = q(card, '.family-notice[data-tone="error"]');
  assert.equal(error.getAttribute("role"), "alert");
  assert.ok(error.querySelector(".coffee-retry.family-action"));
  const dismiss = error.querySelector(".coffee-dismiss");
  assert.ok(dismiss.classList.contains("quiet"));
  await press(card, ".coffee-dismiss");
  assert.equal(q(card, '.family-notice[data-tone="error"]'), null);
  assert.equal(q(card, '[data-action="buy"]').disabled, false);
});

test("confirmed success feedback is brief while the balance stays updated", async () => {
  const { card } = await fixture();
  card.feedbackDuration = 20;
  await click(card, "buy");
  assert.match(
    q(card, '.family-notice[data-tone="success"]').textContent,
    /Coffee recorded/,
  );
  await new Promise((resolve) => setTimeout(resolve, 40));
  await card.updateComplete;
  assert.equal(q(card, '.family-notice[data-tone="success"]'), null);
  assert.equal(q(card, "[data-balance]").textContent, "€23.00");
});

test("a failed history load replaces the empty story with an error and retry", async () => {
  const { card, pool } = await fixture({ empty: true });
  const original = pool.hass().callService;
  card.hass = {
    ...pool.hass(),
    callService: async () => {
      throw new Error("History offline");
    },
  };
  await click(card, "activity");
  await card.loadHistory();
  await settle(card);
  assert.doesNotMatch(content(card), /coffee story starts here/);
  const error = q(card, '.family-notice[data-tone="error"]');
  assert.match(error.textContent, /History could not be loaded/);
  const retry = [...error.querySelectorAll("button")].find((button) =>
    /Try again/.test(button.textContent),
  );
  card.hass = { ...pool.hass(), callService: original };
  retry.click();
  await settle(card);
  assert.equal(q(card, '.family-notice[data-tone="error"]'), null);
  assert.match(content(card), /coffee story starts here/);
});

test("currency and activity times follow the Home Assistant profile", async () => {
  const hass = {
    locale: {
      language: "en",
      number_format: "decimal_comma",
      time_format: "24",
      time_zone: "server",
    },
    config: { time_zone: "UTC" },
  };
  const { card } = await fixture({ hass });
  const euro = (value) =>
    new Intl.NumberFormat("de", {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  assert.equal(q(card, "[data-balance]").textContent, euro(24.5));
  assert.match(q(card, '[data-action="price"]').textContent, /1,50/);
  await click(card, "activity");
  const time = q(card, ".entry time");
  assert.equal(
    time.textContent,
    new Intl.DateTimeFormat("en", {
      day: "numeric",
      month: "short",
      hour: "numeric",
      minute: "2-digit",
      hourCycle: "h23",
      timeZone: "UTC",
    }).format(new Date(time.getAttribute("datetime"))),
  );
});

test("card styles use family status aliases, surfaces and readable metadata sizes", async () => {
  const sheets = customElements
    .get("coffee-tracker-card")
    .styles.flat(Infinity)
    .map((style) => style.cssText);
  const own = sheets.find((css) => css.includes(".purchase"));
  assert.doesNotMatch(
    own,
    /--status-|--success-color|--warning-color|--error-color/,
  );
  assert.doesNotMatch(
    own,
    /--coffee-(surface|tile|muted)|\.text-button|\.notice/,
  );
  assert.doesNotMatch(own, /font-size:\s*10px/);
  assert.match(own, /--family-success/);
  assert.match(own, /--family-error/);
  // The main value of every card is 38px; only a long amount is smaller.
  assert.match(own, /font-size:\s*clamp\(\s*16px,[^;]*,\s*38px\s*\)/);
  assert.ok(sheets.some((css) => css.includes("--family-warning:")));
  const { card } = await fixture();
  assert.ok(q(card, ".hero").classList.contains("family-surface"));
  assert.ok(q(card, '[data-action="price"]').classList.contains("family-chip"));
  assert.ok(q(card, '[data-action="add"]').classList.contains("family-action"));
});

const discIcon = (row) => {
  const disc = row.firstElementChild;
  assert.ok(disc.classList.contains("family-row-disc"), "the disc comes first");
  return disc.querySelector("ha-icon").icon;
};

test("Activity is a full-width tile: disc on the left, its count under the name, chevron at the end", async () => {
  const { card } = await fixture();
  const toggle = q(card, '[data-action="activity"]');
  assert.ok(toggle.classList.contains("family-row"));
  const tile = toggle.closest("section.family-surface");
  // The history opens inside the tile, as in the library's disclosure.
  assert.ok(tile.contains(q(card, "#coffee-activity")));
  assert.equal(discIcon(toggle), "mdi:history");
  const copy = toggle.querySelector(".family-control-copy");
  assert.equal(copy.querySelector("strong").textContent, "Activity");
  assert.match(
    copy.querySelector("small").textContent.replace(/\s+/g, " "),
    /^7 coffees enjoyed$/,
  );
  const chevron = toggle.lastElementChild;
  assert.ok(chevron.classList.contains("family-row-next"));
  assert.equal(chevron.getAttribute("icon"), "mdi:chevron-down");
  assert.equal(toggle.querySelectorAll("ha-icon").length, 2);
  assert.equal(toggle.parentElement.tagName, "H2");
  await click(card, "activity");
  assert.equal(chevron.getAttribute("icon"), "mdi:chevron-up");
});

test("every activity entry has its disc on the left, and money added is green", async () => {
  const { card } = await fixture();
  await click(card, "activity");
  await click(card, "more");
  const entries = [...card.shadowRoot.querySelectorAll(".entry")];
  assert.equal(entries.length, 9);
  const icons = entries.map(discIcon);
  assert.ok(icons.includes("mdi:coffee-outline"));
  const added = entries.find((entry) => /Money added/.test(entry.textContent));
  assert.equal(discIcon(added), "mdi:plus");
  assert.equal(added.firstElementChild.dataset.tone, "success");
  assert.equal(entries[0].firstElementChild.dataset.tone, "neutral");
});

test("every row in Settings has its disc on the left and a chevron to its page", async () => {
  const { card } = await fixture();
  await click(card, "settings");
  const rows = [...card.shadowRoot.querySelectorAll(".settings-option")];
  assert.deepEqual(rows.map(discIcon), [
    "mdi:tag-outline",
    "mdi:pencil-outline",
    "mdi:delete-outline",
  ]);
  for (const row of rows) {
    assert.ok(row.classList.contains("family-surface"));
    assert.equal(row.lastElementChild.icon, "mdi:chevron-right");
    // The page opens in the same dialog.
    assert.equal(row.hasAttribute("aria-haspopup"), false);
  }
  assert.equal(rows[2].firstElementChild.dataset.tone, "error");
});

test("the reset summary shows its two readings as tiles of one grid", async () => {
  const { card } = await fixture();
  await openReset(card);
  const grid = q(card, ".reset-summary.family-tile-grid");
  assert.equal(grid.children.length, 2);
  assert.deepEqual(
    [...grid.children].map((tile) => [
      tile.querySelector(".family-device-disc ha-icon").icon,
      tile.querySelector(".family-device-name").textContent,
      tile.querySelector(".family-device-value").textContent,
    ]),
    [
      ["mdi:wallet-outline", "Current balance", "€24.50"],
      ["mdi:coffee-outline", "Coffees recorded", "7"],
    ],
  );
});

test("the card draws no tile, row, disc or field of its own", async () => {
  const own = customElements
    .get("coffee-tracker-card")
    .styles.flat(Infinity)
    .map((style) => style.cssText)
    .find((css) => css.includes(".purchase"));
  assert.doesNotMatch(
    own,
    /\.history-head\b|\.settings-option\b|\.entry-icon|\.field\b|\.message\b|--disc-rest|border-radius:\s*\d/,
  );
});

test("both confirmations ask in the family's plain text, not on a tile", async () => {
  const { card } = await fixture();
  await openReset(card);
  const reset = q(card, ".reset-dialog .family-message");
  assert.match(reset.textContent, /cannot\s+be undone/);
  assert.equal(reset.closest(".family-surface"), null);
  assert.equal(
    q(card, ".reset-dialog").getAttribute("aria-describedby"),
    reset.id,
  );
  await click(card, "cancel-reset");
  card.flow.forceClose();
  await settle(card);
  await click(card, "activity");
  await click(card, "undo");
  const undo = q(card, ".undo-dialog .family-message");
  assert.match(undo.textContent, /reversal/);
  assert.equal(undo.closest(".family-surface"), null);
});

test("a negative balance keeps the text colour; the words under it carry the warning", async () => {
  const { card } = await fixture({ balance: -225 });
  assert.equal(q(card, "[data-balance]").className, "family-main-value");
  const owed = q(card, ".allowance.owed");
  assert.equal(owed.textContent, "Add money to settle the balance");
  card.remove();
  const paid = await fixture();
  assert.equal(q(paid.card, ".owed"), null);
});

test("the main tile reads label, amount, cups; the cup and its price stand on the right", async () => {
  const { card } = await fixture();
  const [copy, side] = q(card, ".hero > .hero-top").children;
  assert.deepEqual(
    [...copy.children].map((line) => line.textContent.replace(/\s+/g, " ")),
    ["Available balance", "€24.50", "Enough for 16 coffees"],
  );
  assert.ok(side.querySelector(".cup-art"));
  assert.equal(side.querySelector("button").dataset.action, "price");
  assert.deepEqual(
    [...q(card, ".hero").querySelectorAll("button")].map(
      (button) => button.dataset.action,
    ),
    ["price", "buy", "add", "balance"],
  );
  const own = customElements
    .get("coffee-tracker-card")
    .styles.flat(Infinity)
    .map((style) => style.cssText)
    .find((css) => css.includes(".purchase"));
  // The label and the number are the family's; the number only gets smaller.
  assert.ok(copy.classList.contains("family-main-reading"));
  assert.ok(copy.children[0].classList.contains("family-main-label"));
  assert.ok(copy.children[1].classList.contains("family-main-value"));
  assert.match(own, /\.hero\s*\{[^}]*padding:\s*var\(--tile-padding-large\)/);
});

test("a long balance keeps its number in one piece and gets smaller", async () => {
  const parts = (card) =>
    [...q(card, "[data-balance]").children].map((part) =>
      part.textContent.replace(/\s/g, " "),
    );
  const long = await fixture({ balance: 1234550, currency: "NOK" });
  assert.deepEqual(parts(long.card), ["NOK ", "12,345.50"]);
  assert.match(
    q(long.card, ".hero .family-main-reading").getAttribute("style"),
    /--balance-chars:\s*13/,
  );
  await openReset(long.card);
  // One tile to a row, so the amount does not break there either.
  assert.equal(q(long.card, ".reset-summary.family-tile-grid"), null);
  long.card.remove();
  const signed = await fixture({ balance: -1234550, currency: "NOK" });
  assert.deepEqual(parts(signed.card), ["-NOK ", "12,345.50"]);
  signed.card.remove();
  const short = await fixture({ balance: -225 });
  assert.deepEqual(parts(short.card), ["-€2.25"]);
  short.card.remove();
  const after = await fixture({
    balance: 1234550,
    hass: { locale: { language: "en", number_format: "decimal_comma" } },
  });
  assert.deepEqual(parts(after.card), ["12.345,50 ", "€"]);
  after.card.remove();
  const spaced = await fixture({
    balance: 1234550,
    hass: { locale: { language: "en", number_format: "space_comma" } },
  });
  assert.deepEqual(parts(spaced.card), ["12 345,50 ", "€"]);
});
