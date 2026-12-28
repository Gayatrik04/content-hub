
let allArticles = [];
let currentPage = 1;
const articlesPerPage = 6;
let filteredArticles = [];

async function loadArticles() {
    try {
        const response = await fetch("content.json");

        if (!response.ok) {
            throw new Error("Unable to load content.json");
        }

        const data = await response.json();

        allArticles = data.articles.filter(
            article => article.status === "published"
        );

        loadTopics(allArticles);
        displayArticles(allArticles);

    } catch (error) {
        console.error("Error loading articles:", error);
    }
}


// Display article cards

function displayArticles(articles) {

    const container = document.getElementById("articleContainer");
    const pagination = document.getElementById("pagination");

    container.innerHTML = "";
    pagination.innerHTML = "";

    filteredArticles = articles;

    const totalPages = Math.ceil(
        filteredArticles.length / articlesPerPage
    );

    if (totalPages === 0) {
        container.innerHTML = "<p>No articles found.</p>";
        return;
    }

    if (currentPage > totalPages) {
        currentPage = totalPages;
    }

    const startIndex = (currentPage - 1) * articlesPerPage;
    const endIndex = startIndex + articlesPerPage;

    const currentArticles = filteredArticles.slice(
        startIndex,
        endIndex
    );

    currentArticles.forEach(article => {

        const card = document.createElement("div");

        card.className = "article-card";

        card.innerHTML = `
            <img src="${article.image}" alt="${article.imageAlt}">

            <div class="article-content">
                <span class="article-topic">${article.topic}</span>
                <h3>${article.title}</h3>
                <p>${article.summary}</p>
                <span class="article-date">${article.date}</span>
            </div>
        `;

        card.addEventListener("click", function() {
            window.location.href = `article.html?id=${article.id}`;
        });

        container.appendChild(card);
    });

    createPagination(totalPages);
}


// Create pagination buttons
function createPagination(totalPages) {

    const pagination = document.getElementById("pagination");

    if (totalPages <= 1) {
        return;
    }

    const previousButton = document.createElement("button");

    previousButton.textContent = "Previous";
    previousButton.disabled = currentPage === 1;

    previousButton.addEventListener("click", function() {
        currentPage--;
        displayArticles(filteredArticles);
    });

    pagination.appendChild(previousButton);

    for (let page = 1; page <= totalPages; page++) {

        const button = document.createElement("button");

        button.textContent = page;

        if (page === currentPage) {
            button.classList.add("active-page");
        }

        button.addEventListener("click", function() {
            currentPage = page;
            displayArticles(filteredArticles);
        });

        pagination.appendChild(button);
    }

    const nextButton = document.createElement("button");

    nextButton.textContent = "Next";
    nextButton.disabled = currentPage === totalPages;

    nextButton.addEventListener("click", function() {
        currentPage++;
        displayArticles(filteredArticles);
    });

    pagination.appendChild(nextButton);
}


// Load topics into dropdown
function loadTopics(articles) {
    const topicFilter = document.getElementById("topicFilter");

    const topics = [...new Set(
        articles.map(article => article.topic)
    )];

    topics.forEach(topic => {
        const option = document.createElement("option");

        option.value = topic;
        option.textContent = topic;

        topicFilter.appendChild(option);
    });
}


// Search and filter articles
function filterArticles() {

    const searchValue = document
        .getElementById("searchInput")
        .value.toLowerCase()
        .trim();

    const selectedTopic = document
        .getElementById("topicFilter")
        .value;

    const filteredArticles = allArticles.filter(article => {

        const matchesSearch =
            article.title.toLowerCase().includes(searchValue) ||
            article.summary.toLowerCase().includes(searchValue) ||
            article.topic.toLowerCase().includes(searchValue);

        const matchesTopic =
            selectedTopic === "all" ||
            article.topic === selectedTopic;

        return matchesSearch && matchesTopic;
    });
    currentPage = 1;
    displayArticles(filteredArticles);
}


// Attach event listeners
document
    .getElementById("searchInput")
    .addEventListener("input", filterArticles);

document
    .getElementById("topicFilter")
    .addEventListener("change", filterArticles);


// Start application
loadArticles();
