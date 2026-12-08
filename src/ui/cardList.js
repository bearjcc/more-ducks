// @ts-check
import { flashCard } from "./render.js";
import { setCoinCost } from "./coinMark.js";

/**
 * Standard card row click: button stops propagation; row buys when enabled.
 * @param {HTMLElement} root
 * @param {HTMLButtonElement} btn
 * @param {() => boolean} onBuy
 */
export function bindCardBuy(root, btn, onBuy) {
  const tryBuy = () => {
    if (onBuy()) flashCard(root);
  };
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    tryBuy();
  });
  root.addEventListener("click", () => {
    if (btn.disabled) return;
    tryBuy();
  });
}

/**
 * @param {{ root: HTMLElement, cost: HTMLElement, btn: HTMLButtonElement }} refs
 * @param {{ coins: number, nextCost: number, atCap: boolean, cappedLabel: string, amountText: string }} opts
 * @returns {boolean} true when capped (caller should continue)
 */
export function applyCardCost(refs, opts) {
  if (opts.atCap) {
    refs.cost.textContent = opts.cappedLabel;
    refs.btn.disabled = true;
    refs.root.classList.remove("is-affordable");
    return true;
  }
  setCoinCost(refs.cost, opts.amountText);
  const affordable = opts.coins >= opts.nextCost;
  refs.btn.disabled = !affordable;
  refs.root.classList.toggle("is-affordable", affordable);
  return false;
}