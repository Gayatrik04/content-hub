
import json
from pathlib import Path

# ==========================================
# 1. LOAD CONTENT FILE
# ==========================================

BASE_DIR = Path(__file__).resolve().parent.parent
CONTENT_FILE = BASE_DIR / "content.json"

with open(CONTENT_FILE, "r", encoding="utf-8") as file:
    data = json.load(file)

articles = data["articles"]

# Initialize counters
total_articles = len(articles)
published_count = 0
draft_count = 0
validation_errors = 0
validation_warnings = 0

print("Content file loaded successfully!")
print("Total articles:", total_articles)


# ==========================================
# 2. CHECK REQUIRED FIELDS
# ==========================================

required_fields = [
    "id", "title", "author", "date",
    "topic", "status", "image", "summary",
    "body", "tags", "sourceName", "sourceUrl"
]

print("\nChecking required fields...")

for article in articles:

    missing_fields = []

    for field in required_fields:
        if field not in article or not article[field]:
            missing_fields.append(field)

    if missing_fields:
        validation_errors += 1
        print(f"Article ID {article.get('id')}: Missing {missing_fields}")
    else:
        print(f"Article ID {article['id']}: All fields present")


# ==========================================
# 3. CHECK DUPLICATE IDs, TITLES AND CONTENT
# ==========================================

print("\nChecking duplicate articles...")

seen_ids = set()
seen_titles = set()
seen_content = set()

for article in articles:

    article_id = article.get("id")
    title = article.get("title", "").strip().lower()

    summary = article.get("summary", "")
    body = article.get("body", [])

    content = (
        summary.strip().lower()
        + " "
        + " ".join(body).strip().lower()
    )

    # Check duplicate ID
    if article_id in seen_ids:
        validation_errors += 1
        print(f"Duplicate ID found: {article_id}")
    else:
        seen_ids.add(article_id)

    # Check duplicate title
    if title in seen_titles:
        validation_warnings += 1
        print(f"Duplicate title found: {title}")
    else:
        seen_titles.add(title)

    # Check duplicate content
    if content in seen_content:
        validation_warnings += 1
        print(f"Duplicate content found: Article ID {article_id}")
    else:
        seen_content.add(content)

print("Duplicate checking completed.")


# ==========================================
# 4. VALIDATE ARTICLE STATUS
# ==========================================

print("\nChecking article statuses...")

valid_statuses = ["published", "draft"]

for article in articles:

    status = article.get("status", "")

    if status not in valid_statuses:
        validation_errors += 1
        print(f"Invalid status in Article ID {article.get('id')}: {status}")

    else:
        print(f"Article ID {article['id']}: Status is valid ({status})")

    if status == "published":
        published_count += 1

    elif status == "draft":
        draft_count += 1

print("Status checking completed.")


# ==========================================
# 5. VALIDATE ARTICLE IMAGES
# ==========================================

print("\nChecking article images...")

for article in articles:

    image = article.get("image", "")

    image_path = BASE_DIR / image

    if image and image_path.is_file():
        print(f"Article ID {article['id']}: Image found")

    else:
        validation_errors += 1
        print(f"Article ID {article.get('id')}: Image missing - {image}")

print("Image checking completed.")


# ==========================================
# 6. VALIDATE SOURCE URLs
# ==========================================

print("\nChecking source URLs...")

for article in articles:

    url = article.get("sourceUrl", "").strip()

    if url.startswith(("https://", "http://")):
        print(f"Article ID {article['id']}: Source URL format is valid")

    else:
        validation_errors += 1
        print(f"Article ID {article.get('id')}: Invalid source URL - {url}")

print("Source URL checking completed.")


# ==========================================
# 7. VALIDATION SUMMARY
# ==========================================

print("\n========== VALIDATION SUMMARY ==========")

print("Total Articles:", total_articles)
print("Published Articles:", published_count)
print("Draft Articles:", draft_count)
print("Validation Errors:", validation_errors)
print("Validation Warnings:", validation_warnings)

print("========================================")


# ==========================================
# 8. FINAL RESULT
# ==========================================

print("\n========== FINAL RESULT ==========")

if validation_errors == 0:
    print("PASS: All validation checks completed successfully.")

else:
    print(f"FAIL: {validation_errors} validation errors found.")

print("=================================")
