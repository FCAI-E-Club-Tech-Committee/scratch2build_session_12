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
    if (!spinnerOverlay) return;
    spinnerOverlay.hidden = !isVisible
} 

function showToast(message) {
    if (!errorToast) return;
    if (toastTimeoutId !== null) {
        clearTimeout(toastTimeoutId);
        toastTimeoutId = null; 
    }

    errorToast.textContent = message;
    errorToast.hidden = false;
    
    toastTimeoutId = setTimeout(() => {
        errorToast.hidden = true;
        toastTimeoutId = null;
    }, 4000);
}    

async function loadResilientFeed(endpoint) {
    statusEl.textContent = "State: LOADING...";
    feedEl.innerHTML = "";
    try {
        const data = await apiRequest(endpoint);
        return data;
    } catch (error) {
        showToast(error.message);
        return null;
    } finally {
        setSpinner(false)
    }
}
