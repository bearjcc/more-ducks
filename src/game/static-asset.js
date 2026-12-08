// @ts-check
/** Repo-root URLs for static assets (GitHub Pages project subpath-safe). */

const REPO_ROOT = new URL("../../", import.meta.url);

/**
 * @param {string} rel Path from repo root without a leading slash (e.g. assets/foo.svg)
 */
export function staticAssetHref(rel) {
  return new URL(rel, REPO_ROOT).href;
}