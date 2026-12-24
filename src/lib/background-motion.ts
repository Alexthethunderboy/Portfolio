export const BACKGROUND_EVENT = "background-motion";
const KEY = "background-paused";

export function isBackgroundPaused() {
  return document.documentElement.hasAttribute("data-background-paused");
}

/** Remembers the choice where storage is allowed, and applies it either way. */
export function setBackgroundPaused(paused: boolean) {
  document.documentElement.toggleAttribute("data-background-paused", paused);
  try {
    localStorage.setItem(KEY, paused ? "1" : "0");
  } catch { /* Private browsing can refuse storage. */ }
  window.dispatchEvent(new Event(BACKGROUND_EVENT));
}

export function restoreBackgroundChoice() {
  try {
    if (localStorage.getItem(KEY) === "1") setBackgroundPaused(true);
  } catch { /* Keep the default. */ }
}
