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

const DATA_URL = "https://jsonplaceholder.typicode.com/posts?_limit=6";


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

function showErrorToast(message) {
  errorToast.textContent = message;
  errorToast.hidden = false;

  clearTimeout(toastTimeoutId);
  toastTimeoutId = setTimeout(() => {
    errorToast.hidden = true;
  }, 4000);
}

async function loadData(url) {
  setSpinner(true);

  try {
    const response = await fetch(url, {
      headers: { Accept: "application/json" },
    });

    if (!response.ok) {
      throw new Error(`HTTP Error ${response.status}`);
    }

    const items = await response.json();
    console.log(`Loaded ${items.length} items`, items);
    return items;
  } catch (error) {
    showErrorToast(`Request failed: ${error.message}`); // 3. toast on failure
  } finally {
    setSpinner(false); 
  }
}

btnLoadFeed.addEventListener("click", () => loadData(DATA_URL));