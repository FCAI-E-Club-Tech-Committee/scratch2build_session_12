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

function renderCards(items) {
    cardsGrid.innerHTML = items
        .map(
            (item) => `
            <article class="event-card">
                <div class="card-head">
                    <span class="badge" data-category="tech">Post #${item.id}</span>
                </div>
                <h3 class="card-title">${item.title}</h3>
                <p class="card-desc">${item.body}</p>
            </article>`
        )
        .join("");
}

async function loadResilientFeed(endpoint) {
    statusText.classList.remove("is-error");
    statusText.textContent = "Loading...";

    setSpinner(true);

    try {
        const items = await apiRequest(endpoint);
        renderCards(items);
        statusText.textContent = `Loaded ${items.length} items`;
    }

    catch (error) {
        // fetch بيرمي error برضو لو Offline (Failed to fetch)
        showToast(error.message);
        statusText.textContent = "Failed";
        statusText.classList.add("is-error");
    }

    finally {
        setSpinner(false);
    }
}





