// @ts-check
/** Filled sticker icons (assets/icons/svg) + stroke glyphs for modal chrome only. */

import iconMap from "../../assets/icons/map.json" with { type: "json" };
import { staticAssetHref } from "../game/static-asset.js";

/** Modal / gamewin chrome (not in sticker set). */
const STROKE_NS =
  ' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';

/** @param {string} inner @param {string} [cls] */
function strokeSvg(inner, cls = "gw-icon gw-icon--stroke") {
  return `<svg class="${cls}"${STROKE_NS} aria-hidden="true">${inner}</svg>`;
}

/**
 * @param {string} slug  basename under assets/icons/svg (no .svg)
 * @param {string} [cls]
 */
export function stickerMarkup(slug, cls = "gw-icon gw-sticker") {
  const src = staticAssetHref(`assets/icons/svg/${slug}.svg`);
  return (
    `<img class="${cls}" src="${src}" width="64" height="64" alt="" aria-hidden="true" decoding="async" />`
  );
}

/** @param {string} slug */
function stickerIcon(slug) {
  return () => stickerMarkup(slug);
}

export const iconGear = stickerIcon(iconMap.hud.iconGear);
export const iconDuck = stickerIcon(iconMap.hud.iconDuck);
export const iconSun = stickerIcon(iconMap.hud.iconSun);
export const iconMoon = stickerIcon(iconMap.hud.iconMoon);

export const iconCrumb = stickerIcon("crumb");
export const iconMegaphone = stickerIcon("megaphone");
export const iconTrendUp = stickerIcon("trend-up");

/** @type {Record<string, () => string>} */
const TAB_ICONS = Object.fromEntries(
  Object.entries(iconMap.TAB_ICONS).map(([tab, slug]) => [tab, stickerIcon(/** @type {string} */ (slug))]),
);

/** @param {string} tab */
export function iconForTab(tab) {
  return (TAB_ICONS[tab] ?? stickerIcon("chart"))();
}

/** @type {Record<string, () => string>} */
const PRODUCER_ICONS = Object.fromEntries(
  Object.entries(iconMap.PRODUCER_ICONS).map(([id, slug]) => [id, stickerIcon(/** @type {string} */ (slug))]),
);

/** @param {string} id */
export function iconForProducer(id) {
  return (PRODUCER_ICONS[id] ?? iconDuck)();
}

/** @type {Record<string, () => string>} */
const UPGRADE_ICONS = Object.fromEntries(
  Object.entries(iconMap.UPGRADE_ICONS).map(([id, slug]) => [id, stickerIcon(/** @type {string} */ (slug))]),
);

/** @param {string} id */
export function iconForUpgrade(id) {
  return (UPGRADE_ICONS[id] ?? stickerIcon("upgrade"))();
}

/** @type {Record<string, () => string>} */
const HYPE_ICONS = Object.fromEntries(
  Object.entries(iconMap.HYPE_ICONS).map(([id, slug]) => [id, stickerIcon(/** @type {string} */ (slug))]),
);

/** @param {string} id */
export function iconForHype(id) {
  return (HYPE_ICONS[id] ?? iconMegaphone)();
}

/** @type {Record<string, () => string>} */
const REGION_ICONS = Object.fromEntries(
  Object.entries(iconMap.REGION_ICONS).map(([id, slug]) => [id, stickerIcon(/** @type {string} */ (slug))]),
);

/** @param {string} id */
export function iconForRegion(id) {
  return (REGION_ICONS[id] ?? stickerIcon("globe"))();
}

// ── Gamewin / settings stroke icons (unchanged) ─────────────────────────────

export const iconAway = () => strokeSvg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>');
export const iconClose = () => strokeSvg('<path d="M6 6l12 12M18 6L6 18"/>');
export const iconBack = () => strokeSvg('<path d="M14 6l-6 6 6 6"/>');
export const iconSpeaker = () =>
  strokeSvg('<path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M16 9a4 4 0 010 6M18 7a7 7 0 010 10"/>');
export const iconMusic = () =>
  strokeSvg('<path d="M9 18V5l10-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>');
export const iconWaves = () =>
  strokeSvg('<path d="M2 14c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 10c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>');
export const iconMute = () =>
  strokeSvg('<path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M22 9l-6 6M16 9l6 6"/>');
export const iconAuto = () => strokeSvg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M8 12h8M12 8v8"/>');
export const iconHash = () => strokeSvg('<path d="M4 9h16M4 15h16M10 3v18M14 3v18"/>');
export const iconMotion = () => strokeSvg('<path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"/>');
export const iconInfo = () => strokeSvg('<circle cx="12" cy="12" r="9"/><path d="M12 10v6M12 7h.01"/>');
export const iconCopy = () =>
  strokeSvg('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>');
export const iconDownload = () => strokeSvg('<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>');
export const iconPaste = () =>
  strokeSvg(
    '<path d="M15 4h2a2 2 0 012 2v12a2 2 0 01-2 2H7a2 2 0 01-2-2V6a2 2 0 012-2h2"/><rect x="9" y="2" width="6" height="4" rx="1"/>',
  );
export const iconTrash = () => strokeSvg('<path d="M4 7h16M9 7V5h6v2M6 7l1 14h10l1-14"/>');

export const iconStrike = () =>
  strokeSvg(
    '<circle cx="12" cy="12" r="10" fill="var(--bad)" stroke="none"/>' +
      '<path d="M7 7l10 10M17 7L7 17" stroke="var(--bad-ink, var(--on-primary))" stroke-width="2.75"/>',
    "gw-icon gw-icon--badge",
  );