
async function loadArticle() {

    try {
        // Get article ID and preview mode from URL
        const params = new URLSearchParams(window.location.search);

        const articleId = params.get("id");
        const preview = params.get("preview");

        // Load article data
        const response = await fetch("content.json");
        const data = await response.json();

        // Find selected article
        const article = data.articles.find(
            item => item.id === Number(articleId)
        );

        const container = document.getElementById("articleDetails");

        // Check whether article exists
        if (!article) {
            container.innerHTML = "<h2>Article not found.</h2>";
            return;
        }

        // Allow drafts only in preview mode
        if (article.status === "draft" && preview !== "true") {
            container.innerHTML = "<h2>Article not found.</h2>";
            return;
        }

        // Display article
        container.innerHTML = `
            ${article.status === "draft"
                ? '<p class="draft-label">DRAFT PREVIEW</p>'
                : ""
            }

            <span class="article-topic">${article.topic}</span>

            <h1>${article.title}</h1>

            <p>By ${article.author} | ${article.date}</p>

            <img src="${article.image}" alt="${article.imageAlt}"
                 style="width:100%; max-height:400px; object-fit:cover;">

            <div class="article-body">
                ${article.body.map(
                    paragraph => `<p>${paragraph}</p>`
                ).join("")}
            </div>

            <h3>Tags</h3>
            <p>${article.tags.join(" • ")}</p>

            <p>
                Source:
                <a href="${article.sourceUrl}" target="_blank">
                    ${article.sourceName}
                </a>
            </p>
        `;

        document.title = article.title + " | TechHub";

    } catch (error) {
        console.error("Error loading article:", error);
    }
}

loadArticle();
