const spinnerOverlay = document.getElementById("spinner-overlay");
const errorToast = document.getElementById("error-toast");
const cardsGrid = document.getElementById("cards-grid");
const statusText = document.getElementById("status-text");
const btnLoadFeed = document.getElementById("btn-load-feed");
const btnTriggerError = document.getElementById("btn-trigger-error");

let toastTimeoutId = null;

// TODO 1: Toggle spinner visibility
function setSpinner(isVisible) {
  spinnerOverlay.hidden = !isVisible;
}

// TODO 2: Show error toast and auto-hide after 4000ms
function showToast(message) {
  errorToast.textContent = message;
  errorToast.hidden = false;

  if (toastTimeoutId) {
    clearTimeout(toastTimeoutId);
  }

  toastTimeoutId = setTimeout(() => {
    errorToast.hidden = true;
  }, 4000);
}

// TODO 3: Load feed using try / catch / finally
async function loadResilientFeed(endpoint) {
  setSpinner(true);
  if (statusText) statusText.textContent = "Loading...";

  try {
    const items = await apiRequest(endpoint);

    if (statusText) statusText.textContent = `Loaded ${items.length} items`;
    cardsGrid.innerHTML = items
      .map(
        (item) => `
        <article class="card">
          <h3>${item.title}</h3>
          <p>${item.body}</p>
        </article>
      `
      )
      .join("");
  } catch (error) {
    if (statusText) statusText.textContent = "Error loading feed";
    showToast(error.message);
  } finally {
    setSpinner(false);
  }
}

// Wire buttons if present in Block 2/index.html
if (btnLoadFeed) {
  btnLoadFeed.addEventListener("click", () => loadResilientFeed("/posts?_limit=6"));
}
if (btnTriggerError) {
  btnTriggerError.addEventListener("click", () => loadResilientFeed("/bad-endpoint-404"));
}

// Initial load
loadResilientFeed("/posts?_limit=6");git add "Block 1/portal-api.js" "Block 2/"