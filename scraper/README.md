# AI-Powered Product Discovery — Scraper

This folder is reserved for the Python-based product data collection and cleaning pipeline.

## Intended responsibilities
- Collect product information only from permitted sources and approved feeds.
- Normalize product names, prices, categories, and specifications.
- Validate records before sending them to the backend.
- Submit cleaned records to the backend internal import endpoint.

## Current status

The scraper/pipeline is work in progress. The backend currently exposes an internal product import endpoint, but the existence of that endpoint does not mean live vendor scraping is complete or running.

## Backend integration

The intended endpoint is:

```http
POST /api/internal/products/import
X-Internal-Key: <INTERNAL_API_KEY>
Content-Type: application/json
```

Never commit real API keys or credentials. Do not scrape a website unless its terms, robots rules, and permitted access methods allow it.

## Future work
- Add Python dependency and setup instructions once the scraper implementation is ready.
- Implement source-specific collectors and normalization.
- Add retry, logging, duplicate handling, and error reporting.
- Test the complete collect → clean → import workflow.
