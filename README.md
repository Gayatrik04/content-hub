# TechHub – Technology Content Publishing Website

TechHub is a simple technology content publishing website where users can browse, search, filter, and read technology articles.

The project demonstrates how website content can be organised using JSON, displayed dynamically using JavaScript, and checked for basic content errors using Python.

## Project Overview

The main objective of this project is to build a content-based website with basic publishing features.

Users can explore published technology articles, search for specific topics, and open individual articles. Draft articles are kept separate from published articles and can be viewed through a preview link.

## Features

- **Homepage:** Displays published technology articles in an organised card layout.
- **Search:** Allows users to search articles by title and content.
- **Topic Filter:** Filters articles based on their topics.
- **Article Details:** Opens individual articles with their title, image, author, date, content, and source link.
- **Pagination:** Displays articles across multiple pages.
- **Draft Management:** Keeps draft articles hidden from the normal homepage.
- **Draft Preview:** Allows draft articles to be viewed using a preview URL.
- **Content Validation:** Uses a Python script to check required fields, duplicate IDs, article status, image files, and URL formats.

## Project Screenshots

### Homepage
![TechHub Homepage](screenshots/homepage.png)

### Topic Filter
![Topic Filter](screenshots/topic-filter.png)

### Article Details
![Article Details](screenshots/article-details.png)

### Content Data
![Content JSON](screenshots/content-json.png)

### Python Content Validation
![Content Validation](screenshots/content-validation.png)

## Technologies Used

- HTML5
- CSS3
- JavaScript
- JSON
- Python

## Project Structure

```text
content-hub/
│
├── assets/
│   └── images/
│       ├── ai-security.jpg
│       ├── agentic-ai.jpg
│       └── technology-trends.jpg
│
├── css/
│   └── style.css
│
├── js/
│   ├── app.js
│   └── article.js
│
├── scripts/
│   └── validate_content.py
│
├── screenshots/
│
├── index.html
├── article.html
├── content.json
└── README.md
```

## How to Run the Project

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` using the Live Server extension.
4. Browse the website and explore the available articles.

**Note:** Run the project using Live Server or another local web server because the website loads article data from `content.json`.

## Content Validation Using Python

A Python script is included to validate the article data stored in `content.json`.

To run the validation script, open the terminal in the project folder and execute:

```bash
python scripts/validate_content.py
```

The script checks:

- Required article fields.
- Duplicate article IDs.
- Valid article status (`published` or `draft`).
- Availability of article image files.
- Basic source URL format.

## Current Project Data

- Total Articles: 3
- Published Articles: 2
- Draft Articles: 1

## What I Learned

- Organising website content using JSON.
- Fetching and displaying data dynamically using JavaScript.
- Implementing search, filtering, and pagination.
- Creating individual article detail pages.
- Managing published and draft content.
- Writing a Python script to validate content data.
- Working with HTML, CSS, JavaScript, and Python together.

## Future Improvements

- Add an admin interface to manage articles.
- Add article editing and publishing functionality.
- Connect the website to a database.
- Add user authentication and role-based access.

---

**Project:** TechHub – Technology Content Publishing Website