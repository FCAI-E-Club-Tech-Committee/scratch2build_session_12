/**
 * Session 12 — Block 2 Track A: Resilient UX (Spinner + Auto-Dismissing Error Toast)
 *
 * TODOs:
 *  1. Complete setSpinner(isVisible) to toggle `spinnerOverlay.hidden = !isVisible`.
 *  2. Complete showToast(message) to show `#error-toast` and auto-hide it after 4000ms.
 *  3. Complete loadResilientFeed(endpoint) using try / catch / finally so:
 *     - setSpinner(true) runs before apiRequest(endpoint)
 *     - showToast(error.message) runs inside catch (error)
 *     - setSpinner(false) ALWAYS runs inside finally { ... }
 */

const spinnerOverlay = document.getElementById("spinner-overlay");
const errorToast = document.getElementById("error-toast");
const cardsGrid = document.getElementById("cards-grid");
const statusText = document.getElementById("status-text");
const btnLoadFeed = document.getElementById("btn-load-feed");
const btnTriggerError = document.getElementById("btn-trigger-error");

let toastTimeoutId = null;

function setSpinner(isVisible) {
  spinnerOverlay.hidden = !isVisible;
}

function showToast(message) {
  if (toastTimeoutId !== null) {
    clearTimeout(toastTimeoutId);
  }

  errorToast.textContent = message;
  errorToast.hidden = false;

  toastTimeoutId = setTimeout(() => {
    errorToast.hidden = true;
    toastTimeoutId = null;
  }, 4000);
}

async function loadResilientFeed(endpoint) {
  setSpinner(true);
  if (statusText) {
    statusText.textContent = "Loading feed...";
  }

  try {
    const items = await apiRequest(endpoint);
    renderCards(items);
    if (statusText) {
      statusText.textContent = `Loaded ${items.length} items.`;
    }
    return items;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    showToast(message);
    if (statusText) {
      statusText.textContent = "Failed to load feed.";
    }
  } finally {
    setSpinner(false);
  }
}