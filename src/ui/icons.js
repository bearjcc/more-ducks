// @ts-check
/** Inline SVG icons — single stroke style for game UI (not emoji). */

const NS = ' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';

/** @param {string} inner @param {string} [cls] */
function svg(inner, cls = "gw-icon") {
  return `<svg class="${cls}"${NS} aria-hidden="true">${inner}</svg>`;
}

export const iconGear = () =>
  svg(
    '<path d="M12 15a3 3 0 100-6 3 3 0 000 6z"/>' +
      '<path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.6 15 1.65 1.65 0 003.49 13.5H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.6 1.65 1.65 0 0010 3.49V3a2 2 0 014 0v.09A1.65 1.65 0 0018.4 9c.46.46.74 1.09.74 1.77 0 .68-.28 1.31-.74 1.77V15c.46.46.74 1.09.74 1.77a1.65 1.65 0 01-1.51 1H21a2 2 0 010-4h-.09a1.65 1.65 0 00-1.51-1z"/>',
  );

export const iconAway = () =>
  svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>');

export const iconClose = () =>
  svg('<path d="M6 6l12 12M18 6L6 18"/>');

export const iconBack = () =>
  svg('<path d="M14 6l-6 6 6 6"/>');

export const iconSpeaker = () =>
  svg('<path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M16 9a4 4 0 010 6M18 7a7 7 0 010 10"/>');

export const iconMusic = () =>
  svg('<path d="M9 18V5l10-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>');

export const iconWaves = () =>
  svg('<path d="M2 14c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 10c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>');

export const iconMute = () =>
  svg('<path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M22 9l-6 6M16 9l6 6"/>');

export const iconSun = () =>
  svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>');

export const iconMoon = () =>
  svg('<path d="M21 14.5A8.5 8.5 0 1111.5 3a7 7 0 109 11.5z"/>');

export const iconAuto = () =>
  svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M8 12h8M12 8v8"/>');

export const iconHash = () =>
  svg('<path d="M4 9h16M4 15h16M10 3v18M14 3v18"/>');

export const iconMotion = () =>
  svg('<path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"/>');

export const iconInfo = () =>
  svg('<circle cx="12" cy="12" r="9"/><path d="M12 10v6M12 7h.01"/>');

export const iconCopy = () =>
  svg('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>');

export const iconDownload = () =>
  svg('<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>');

export const iconPaste = () =>
  svg('<path d="M15 4h2a2 2 0 012 2v12a2 2 0 01-2 2H7a2 2 0 01-2-2V6a2 2 0 012-2h2"/><rect x="9" y="2" width="6" height="4" rx="1"/>');

export const iconTrash = () =>
  svg('<path d="M4 7h16M9 7V5h6v2M6 7l1 14h10l1-14"/>');

/** Rubber-duck profile — matches approved app icon (round head, beak, body/tail). */
export const iconDuck = () =>
  svg(
    '<circle cx="10.2" cy="10" r="5.2"/>' +
      '<circle cx="8.6" cy="9.2" r="0.9" fill="currentColor" stroke="none"/>' +
      '<path d="M14.8 9.4c2.4-.4 5 .6 5.6 2.6-.5 1.7-2.6 2.6-5.2 2.2"/>' +
      '<path d="M5.8 13.8c-1.4 2.8-.6 6.2 4.6 7.2 4.8 1 7.4-1.6 8-4.4.6-2.8-2.6-4.6-6.4-5.1-2.2-.3-4.2.4-6.2 2.3z"/>',
    "gw-icon gw-icon--duck",
  );

export const iconStrike = () =>
  svg(
    '<circle cx="12" cy="12" r="10" fill="var(--bad)" stroke="none"/>' +
      '<path d="M7 7l10 10M17 7L7 17" stroke="var(--bad-ink, var(--on-primary))" stroke-width="2.75"/>',
    "gw-icon gw-icon--badge",
  );

// ── Tab + HUD chrome ─────────────────────────────────────────────────────────

const iconChart = () =>
  svg('<path d="M4 19V5M4 19h16M8 17V11M12 17V7M16 17v-4"/>');

const iconCrate = () =>
  svg('<path d="M12 3l9 4.5v9L12 21 3 16.5v-9L12 3z"/><path d="M12 12l9-4.5M12 12v9M12 12L3 7.5"/>');

export const iconMegaphone = () =>
  svg('<path d="M4 10v4h4l7 4V6L8 10H4z"/><path d="M17 9a3 3 0 010 6"/>');

const iconGlobe = () =>
  svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/>');

const iconBook = () =>
  svg('<path d="M5 4h9a3 3 0 013 3v13a3 3 0 00-3-3H5z"/><path d="M5 4a3 3 0 00-3 3v13a3 3 0 003-3"/>');

export const iconTrendUp = () =>
  svg('<path d="M4 17l5-5 4 3 7-8"/><path d="M14 7h6v6"/>');

export const iconBread = () =>
  svg('<path d="M4 11c0-3 2-6 8-6s8 3 8 6c0 4-3 7-8 7s-8-3-8-7z"/><path d="M6 11h12"/>');

/** @type {Record<string, () => string>} */
const TAB_ICONS = {
  dashboard: iconChart,
  flock: iconDuck,
  upgrades: iconCrate,
  hype: iconMegaphone,
  regions: iconGlobe,
  collections: iconBook,
};

/** @param {string} tab */
export function iconForTab(tab) {
  return (TAB_ICONS[tab] ?? iconChart)();
}

// ── Card icons (shop / upgrades / hype / regions) ───────────────────────────

const iconBolt = () => svg('<path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"/>');
const iconBox = () => svg('<path d="M4 7h16v13H4z"/><path d="M4 7l8 5 8-5"/>');
const iconHand = () => svg('<path d="M7 11V6a1.5 1.5 0 013 0v5M10 11V5a1.5 1.5 0 013 0v6M13 11V6a1.5 1.5 0 013 0v8c0 4-3 7-7 7H9"/>');
const iconGrad = () => svg('<path d="M3 9l9-5 9 5-9 5-9-5z"/><path d="M6 12v4c0 2 3 3 6 3s6-1 6-3v-4"/>');
const iconBaguette = () => svg('<path d="M5 14c2-4 5-7 10-7 3 0 5 2 5 5 0 4-4 7-9 7-4 0-7-2-6-5z"/>');
const iconRuler = () => svg('<path d="M4 16l12-12 4 4-12 12H4v-4z"/>');
const iconScale = () => svg('<path d="M12 3v15"/><path d="M5 8h14"/><path d="M6 8l-3 6h6L6 8zM18 8l-3 6h6l-3-6z"/>');
const iconUnlock = () => svg('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0"/>');
const iconFlask = () => svg('<path d="M9 3h6v6l5 9a2 2 0 01-1.7 3H5.7a2 2 0 01-1.7-3l5-9V3z"/>');
const iconCompass = () => svg('<circle cx="12" cy="12" r="9"/><path d="M14.5 9.5L11 15l-2.5-5.5L14.5 9.5z"/>');
const iconBucket = () => svg('<path d="M8 7h8l-1 12H9L8 7z"/><path d="M6 7h12l-1-3H7l-1 3z"/>');
const iconHeart = () => svg('<path d="M12 20s-7-4.5-7-10a4 4 0 017-2 4 4 0 017 2c0 5.5-7 10-7 10z"/>');
const iconFactory = () => svg('<path d="M3 21V9l5 3V9l5 3V5l8 4v12H3z"/>');
const iconSatellite = () => svg('<path d="M4 12l4-4 8 8-4 4-8-8z"/><path d="M16 6l2 2M18 4l2 2"/>');
const iconInfinity = () => svg('<path d="M6 12c0-3 2-5 5-5 2 0 3.5 1.2 4.5 3 1-1.8 2.5-3 4.5-3 3 0 5 2 5 5s-2 5-5 5c-2 0-3.5-1.2-4.5-3-1 1.8-2.5 3-4.5 3-3 0-5-2-5-5z"/>');
const iconSpiral = () => svg('<path d="M12 6a6 6 0 016 6 6 6 0 01-6 6"/><circle cx="12" cy="12" r="2"/>');
const iconChick = () => iconDuck();
const iconRepeat = () => svg('<path d="M7 7h11v4M17 17H6v-4"/><path d="M7 11l-3-3 3-3M17 13l3 3-3 3"/>');
const iconDoc = () => svg('<path d="M8 3h8l4 4v14H8V3z"/><path d="M16 3v5h5"/>');
const iconChain = () => svg('<path d="M9 12a3 3 0 106 0 3 3 0 10-6 0M6 12H4a2 2 0 010-4h2M18 12h2a2 2 0 000-4h-2"/>');
const iconWifi = () => svg('<path d="M5 12.5a11 11 0 0114 0M8.5 16a6 6 0 017 0M12 20h.01"/>');
const iconUtensils = () => svg('<path d="M6 4v8M10 4v16M14 4v6a3 3 0 003 3v7"/>');
const iconBagel = () => svg('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>');
const iconTemple = () => svg('<path d="M4 20h16M6 20V10l6-5 6 5v10"/><path d="M9 20v-4h6v4"/>');
const iconBriefcase = () => svg('<rect x="4" y="8" width="16" height="12" rx="2"/><path d="M9 8V6a3 3 0 016 0v2"/>');
const iconFlip = () => svg('<path d="M7 7h12M7 17h12"/><path d="M16 5l3 2-3 2M8 19l-3-2 3-2"/>');
const iconSign = () => svg('<path d="M4 18V6h12v12H4z"/><path d="M16 10h3l2 4v4h-5v-8z"/>');
const iconPhone = () => svg('<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 7h2"/>');
const iconMic = () => svg('<path d="M12 14a3 3 0 003-3V6a3 3 0 00-6 0v5a3 3 0 003 3z"/><path d="M8 11a4 4 0 008 0M12 18v3"/>');
const iconTv = () => svg('<rect x="3" y="7" width="18" height="12" rx="2"/><path d="M8 21h8"/>');
const iconFlame = () => svg('<path d="M12 22c4-3 6-6 6-10a6 6 0 00-10-4c-1 3 0 6 2 8a4 4 0 01-2-3c-2 2-2 6 2 9z"/>');
const iconHome = () => svg('<path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/>');
const iconLeaf = () => svg('<path d="M6 20c8-1 12-7 12-14a6 6 0 00-6 6c-6 0-8 4-6 8z"/>');
const iconBamboo = () => svg('<path d="M8 4v16M12 3v18M16 5v15"/><path d="M6 9h4M10 14h4M14 10h4"/>');
const iconDesert = () => svg('<path d="M3 17h18"/><path d="M6 17l3-8 3 5 3-9 3 12"/>');
const iconWave = () => svg('<path d="M2 14c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>');
const iconRocket = () => svg('<path d="M12 3c3 3 4 7 4 11l-2 7-2-7c0-4 1-8 4-11z"/><path d="M8 14l-2 2M16 14l2 2"/>');

/** @type {Record<string, () => string>} */
const PRODUCER_ICONS = {
  duckling: iconChick,
  nestbox: iconBox,
  breeder: iconHeart,
  pondfarm: iconBucket,
  hatchery: iconFactory,
  datapond: iconSatellite,
  recursive: iconInfinity,
  singularity: iconSpiral,
};

/** @param {string} id */
export function iconForProducer(id) {
  return (PRODUCER_ICONS[id] ?? iconDuck)();
}

/** @type {Record<string, () => string>} */
const UPGRADE_ICONS = {
  steadybeak: iconHand,
  quickquack: iconBolt,
  promptcache: iconBox,
  autofeeder: iconBread,
  ducklingcamp: iconGrad,
  stalebread: iconBaguette,
  nestopt: iconRuler,
  quantweights: iconScale,
  opensource: iconUnlock,
  distilled: iconFlask,
  syntheticcrumbs: iconFlask,
  alignment: iconCompass,
  scalinglaws: iconTrendUp,
  pondexpansion: iconBucket,
  recursiveboost: iconRepeat,
  manifest: iconWave,
  foiegras: iconDoc,
  duckchain: iconChain,
  crumbfi: iconWifi,
  omnivore: iconUtensils,
  lastcrumb: iconBagel,
  selfgoverning: iconTemple,
  oceanswarm: iconWave,
};

/** @param {string} id */
export function iconForUpgrade(id) {
  return (UPGRADE_ICONS[id] ?? iconCrate)();
}

/** @type {Record<string, () => string>} */
const HYPE_ICONS = {
  businesscards: iconBriefcase,
  signflipper: iconFlip,
  billboards: iconSign,
  socialmedia: iconPhone,
  blogtour: iconMic,
  launch: iconTv,
  viral: iconFlame,
};

/** @param {string} id */
export function iconForHype(id) {
  return (HYPE_ICONS[id] ?? iconMegaphone)();
}

/** @type {Record<string, () => string>} */
const REGION_ICONS = {
  home: iconHome,
  europe: iconLeaf,
  asia: iconBamboo,
  australia: iconDesert,
  ocean: iconWave,
  space: iconRocket,
};

/** @param {string} id */
export function iconForRegion(id) {
  return (REGION_ICONS[id] ?? iconGlobe)();
}