import { css } from "lit";
export const styles = css`
  :host {
    display: block;
    color: var(--primary-text-color, #26352f);
    font-family: var(--paper-font-body1_-_font-family, inherit);
  }
  * {
    box-sizing: border-box;
  }
  button {
    -webkit-tap-highlight-color: transparent;
  }
  ha-card {
    display: block;
    background: var(--family-surface);
    border: 1px solid var(--divider-color, #0001);
    border-radius: var(--ha-card-border-radius, 24px);
    padding: var(--tile-padding-large);
    /* Bound the halo to this dashboard card; inner tile gaps remain open. */
    overflow: clip;
  }
  .container {
    container-type: inline-size;
  }
  .root {
    isolation: isolate;
    display: grid;
    gap: var(--tile-gap);
  }

  /* The main tile: the balance on the left, the cup with its price on the right. */
  .hero {
    display: grid;
    gap: var(--tile-gap);
    padding: var(--tile-padding-large);
  }
  .hero-top {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .balance-copy {
    container-type: inline-size;
    display: grid;
    flex: 1;
    min-width: 0;
  }
  .balance-label,
  .allowance {
    color: var(--secondary-text-color);
    font-size: 12px;
    font-weight: 400;
    line-height: 1.4;
  }
  .allowance strong {
    color: var(--primary-text-color);
    font-weight: 600;
  }
  /* A long amount gets smaller until it fits beside the cup, about 0.58em for a character. Below
     16px it wraps, only between the currency and the number. */
  .balance {
    display: flex;
    flex-wrap: wrap;
    font-size: clamp(
      16px,
      calc(100cqi / (var(--balance-chars, 6) * 0.58)),
      38px
    );
    line-height: 1.2;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.02em;
    white-space: nowrap;
  }
  .negative {
    color: var(--family-warning-text);
  }
  .cup-side {
    display: grid;
    flex: none;
    justify-items: center;
    gap: 4px;
  }
  .cup-wrap {
    position: relative;
    color: var(--primary-color);
  }
  .cup-art {
    display: block;
    width: 72px;
    overflow: visible;
    transform-origin: 50% 82%;
  }
  .price {
    white-space: nowrap;
  }
  .price:disabled {
    opacity: 0.45;
    cursor: default;
  }
  .purchase {
    position: relative;
    width: 100%;
    min-height: 48px;
    font-size: 14px;
    overflow: hidden;
  }
  .purchase .amount {
    margin-inline-start: auto;
    opacity: 0.85;
    font-size: 12px;
    font-weight: 500;
    white-space: nowrap;
  }
  /* Equal halves; on a narrow phone the longer name takes what it needs. */
  .toolbar > .family-action {
    flex: 1;
    min-width: max-content;
  }
  .float-amount {
    position: absolute;
    /* Over the steam, clear of the cup. */
    inset: -3px 0 auto;
    display: flex;
    justify-content: center;
    color: var(--primary-text-color);
    font-weight: 600;
    font-size: 18px;
    white-space: nowrap;
    animation: float-up 1.8s ease-out both;
    pointer-events: none;
  }
  .celebrate .cup-art {
    animation: cup-cheers 0.75s ease-in-out;
  }
  .celebrate .steam {
    animation: steam-rise 1.8s ease-out;
  }
  .celebrate.purchase:after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(
      110deg,
      transparent 25%,
      #fff5 50%,
      transparent 75%
    );
    animation: shine 0.9s ease-out;
  }

  /* The library's disclosure, with the heading and aria-controls it has no place for. */
  .activity > h2 {
    margin: 0;
    font: inherit;
  }
  .activity .family-row {
    min-height: 56px;
    padding: 10px 12px;
    border-radius: inherit;
  }
  #coffee-activity {
    display: grid;
    gap: var(--tile-gap);
    padding: 0 12px 10px;
  }
  #coffee-activity[hidden] {
    display: none;
  }
  .entry {
    display: flex;
    gap: 12px;
    align-items: center;
    padding: 10px 0;
  }
  .entry + .entry {
    border-top: 1px solid
      color-mix(in srgb, var(--primary-text-color) 7%, transparent);
  }
  .entry small {
    overflow-wrap: anywhere;
  }
  .entry-value {
    display: grid;
    flex: none;
    gap: 2px;
    white-space: nowrap;
  }
  .entry-value strong {
    font-weight: 600;
    line-height: 1.35;
  }
  .entry-value.credit strong {
    color: var(--family-success-text);
  }
  .entry-value small {
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.5;
  }
  /* The quiet actions have no face: their icon stands under the discs of the entries. */
  .history-actions {
    justify-content: space-between;
    margin-inline: -7px;
  }

  /* A page of the dialog. */
  .page {
    display: grid;
    gap: var(--tile-gap);
  }
  .message {
    margin: 0;
    font-size: 14px;
    line-height: 1.5;
  }
  .presets {
    display: flex;
    gap: var(--tile-gap);
  }
  .presets > .family-action {
    flex: 1;
    padding-inline: 8px;
  }
  .form-error {
    margin: 0;
    color: var(--family-error-text);
    font-size: 12px;
    line-height: 1.5;
  }
  @keyframes cup-cheers {
    0%,
    100% {
      transform: rotate(0) translateY(0);
    }
    35% {
      transform: rotate(-8deg) translateY(-8px);
    }
    70% {
      transform: rotate(4deg) translateY(-3px);
    }
  }
  @keyframes float-up {
    0% {
      transform: translateY(20px);
      opacity: 0;
    }
    20% {
      opacity: 1;
    }
    70% {
      opacity: 1;
    }
    100% {
      transform: translateY(-20px);
      opacity: 0;
    }
  }
  @keyframes steam-rise {
    0% {
      transform: translateY(5px);
      opacity: 0.4;
    }
    100% {
      transform: translateY(-12px);
      opacity: 0;
    }
  }
  @keyframes shine {
    from {
      transform: translateX(-100%);
    }
    to {
      transform: translateX(100%);
    }
  }
  @container (max-width: 340px) {
    .hero-top {
      gap: 8px;
    }
    .toolbar > .family-action {
      gap: 6px;
      padding-inline: 10px;
    }
    .history-actions {
      margin-inline: 0;
    }
    .history-actions > .family-action {
      gap: 6px;
      padding-inline: 7px 2px;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    *,
    *:after {
      animation: none !important;
      transition: none !important;
    }
    .float-amount {
      display: none;
    }
  }
`;
