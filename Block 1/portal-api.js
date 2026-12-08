/**
 * Session 12 — Block 1 Core Lab
 * Copy this file to `block-1/portal-api.js` before writing code:
 *   cp block-1/starter.js block-1/portal-api.js
 */

const API_URL = "https://jsonplaceholder.typicode.com/posts?_limit=6";
const BROKEN_URL = "https://jsonplaceholder.typicode.com/bad-endpoint-404";

const statusEl = document.getElementById("status-bar");
const cardsContainer = document.getElementById("cards-container");
const btnRefresh = document.getElementById("btn-refresh");
const btnTest404 = document.getElementById("btn-test-404");

/**
 * TODO 1: Implement fetchPortalFeed(url)
 *  1. Set statusEl.textContent to "State: LOADING...", remove any error styling,
 *     and clear cardsContainer.innerHTML before starting the request.
 *  2. Inside a try { ... } catch (error) { ... } block:
 *     - Call await fetch(url, { headers: { Accept: "application/json" } }).
 *     - Check if (!response.ok) and throw new Error(`HTTP Error ${response.status}`).
 *     - Parse the JSON body with await response.json().
 *     - Update statusEl.textContent with the loaded item count (e.g. `State: SUCCESS (${items.length} items)`).
 *     - Render <article class="card"> elements inside cardsContainer showing id, title, and body.
 *  3. Inside catch (error):
 *     - Update statusEl.textContent to `State: ERROR (${error.message})` and add class "is-error".
 *     - Render a clear error message inside cardsContainer.
 */

function renderItems(items) {
  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `<span>#${item.id}</span><h3></h3><p></p>`;
    card.querySelector("h3").textContent = item.title;
    card.querySelector("p").textContent = item.body;
    cardsContainer.appendChild(card);
  });
}



async function loadReferenceData(endpoint) {
  statusEl.textContent = "State: LOADING...";
  statusEl.classList.remove("is-error");
  cardsContainer.innerHTML = "";

  try {
    const response = await fetch(endpoint, {

        
      headers: { Accept: "application/json" },
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status} Endpoint unreachable`);
    }

    const items = await response.json();
    statusEl.textContent = `State: SUCCESS (${items.length} items)`;
    renderItems(items);
  } catch (error) {
    statusEl.textContent = `State: ERROR (${error.message})`;
    statusEl.classList.add("is-error");
  }
}

btnValid.addEventListener("click", () => {
  loadReferenceData(btnValid.dataset.url);
});

btn404.addEventListener("click", () => {
  loadReferenceData(btn404.dataset.url);
});






async function fetchPortalFeed(url) {
  // Your implementation here...

  
    statusEl.textContent = "Loading feed...";
  cardsContainer.innerHTML = "";


  try {
    const response = await fetch(url, {
      headers: { Accept: "application/json" },
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status} Endpoint unreachable`);
    }

    const items = await response.json();
    statusEl.textContent = `State: SUCCESS (${items.length} items)`;
    renderItems(items);
  } catch (error) {
    statusEl.textContent = `State: ERROR (${error.message})`;

     statusEl.classList.add("is-error");
     const errorMsg = document.createElement("p");
    errorMsg.textContent = `Could not load the feed: ${error.message}`;
    cardsContainer.appendChild(errorMsg);
  }
}
 

/**
 * TODO 2: Wire click event listeners to #btn-refresh and #btn-test-404
 *  - Clicking #btn-refresh should call fetchPortalFeed(API_URL)
 *  - Clicking #btn-test-404 should call fetchPortalFeed(BROKEN_URL)
 */

btnRefresh.addEventListener("click", () => fetchPortalFeed(API_URL));
btnTest404.addEventListener("click", () => fetchPortalFeed(BROKEN_URL));

/**
 * TODO 3: Trigger an initial feed load when the page opens
 */

fetchPortalFeed(API_URL);
   