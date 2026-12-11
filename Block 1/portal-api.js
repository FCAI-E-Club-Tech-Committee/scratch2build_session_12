const API_URL = "https://jsonplaceholder.typicode.com/posts?_limit=6";
const BROKEN_URL = "https://jsonplaceholder.typicode.com/bad-endpoint-404";

const statusEl = document.getElementById("status-bar");
const cardsContainer = document.getElementById("cards-container");
const btnRefresh = document.getElementById("btn-refresh");
const btnTest404 = document.getElementById("btn-test-404");

// TODO 1: Implement fetchPortalFeed(url)
async function fetchPortalFeed(url) {
  // 1. Reset UI to Loading state
  statusEl.textContent = "State: LOADING...";
  statusEl.classList.remove("is-error");
  cardsContainer.innerHTML = "";

  // 2. Fetch and handle response
  try {
    const response = await fetch(url, {
      headers: { Accept: "application/json" },
    });

    if (!response.ok) {
      throw new Error(`HTTP Error ${response.status}`);
    }

    const items = await response.json();

    statusEl.textContent = `State: SUCCESS (${items.length} items)`;
    cardsContainer.innerHTML = items
      .map(
        (item) => `
        <article class="card">
          <span class="card-id">#${item.id}</span>
          <h3>${item.title}</h3>
          <p>${item.body}</p>
        </article>
      `
      )
      .join("");
  } catch (error) {
    // 3. Handle Error state
    statusEl.textContent = `State: ERROR (${error.message})`;
    statusEl.classList.add("is-error");
    cardsContainer.innerHTML = `
      <div class="error-message">
        <p>Failed to load portal feed: ${error.message}</p>
      </div>
    `;
  }
}

// TODO 2: Wire click event listeners
btnRefresh.addEventListener("click", () => fetchPortalFeed(API_URL));
btnTest404.addEventListener("click", () => fetchPortalFeed(BROKEN_URL));

// TODO 3: Trigger initial feed load
fetchPortalFeed(API_URL);