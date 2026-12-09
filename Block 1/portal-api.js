
const API_URL = "https://jsonplaceholder.typicode.com/posts?_limit=6";
const BROKEN_URL = "https://jsonplaceholder.typicode.com/bad-endpoint-404";

const statusEl = document.getElementById("status-bar");
const cardsContainer = document.getElementById("cards-container");
const btnRefresh = document.getElementById("btn-refresh");
const btnTest404 = document.getElementById("btn-test-404");


// TODO 1: Fetch and Render Feed
async function fetchPortalFeed(url) {
  statusEl.textContent = "State: LOADING...";
  statusEl.classList.remove("is-error");
  cardsContainer.innerHTML = "";

  try {
    const response = await fetch(url, {
      headers: { Accept: "application/json" }
    });

    if (!response.ok) {
      throw new Error(`HTTP Error ${response.status}`);
    }

    const items = await response.json();

    statusEl.textContent = `State: SUCCESS (${items.length} items)`;

    items.forEach(item => {
      const article = document.createElement("article");
      article.className = "card";

      article.innerHTML = `<h3>${item.id}</h3>
        <h4>${item.title}</h4>
        <p>${item.body}</p>`;

      cardsContainer.appendChild(article);
    });

  } catch (error) {
    statusEl.textContent = `State: ERROR (${error.message})`;
    statusEl.classList.add("is-error");

    cardsContainer.innerHTML = `<p>Error loading data: ${error.message}</p>`;
  }
}





// TODO 2: Event Listeners
btnRefresh.addEventListener("click", () => {
  fetchPortalFeed(API_URL);
});

btnTest404.addEventListener("click", () => {
  fetchPortalFeed(BROKEN_URL);
});




// TODO 3: Initial Feed Load
fetchPortalFeed(API_URL);