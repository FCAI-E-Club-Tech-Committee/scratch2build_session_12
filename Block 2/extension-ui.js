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
    errorToast.textContent = message;
    errorToast.hidden = false;
    clearTimeout(toastTimeoutId);
    toastTimeoutId = setTimeout(() => {
        errorToast.hidden = true;
    }, 4000);
}

async function loadResilientFeed(endpoint) {
    setSpinner(true);
    try {
        const items = await apiRequest(endpoint);
        statusText.textContent = `State: SUCCESS (${items.length} items)`;
        cardsGrid.innerHTML = items.map(item => `
            <article class="card">
                <h2>ID: ${item.id}</h2>
                <h3>${item.title}</h3>
                <p>${item.body}</p>
            </article>
        `).join("");
    } catch (error) {
        statusText.textContent = `State: ERROR (${error.message})`;
        showToast(error.message);
    } finally {
        setSpinner(false);
    }
}