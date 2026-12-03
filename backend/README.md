# AI-Powered Product Discovery — Backend
**Team:** CSE4104-7C-T10  
**Stack:** Node.js, Express.js, PostgreSQL, JWT, bcrypt

This backend follows the uploaded System Design API contract (`/api`) and the PostgreSQL ER schema. The frontend can call this service at `http://localhost:5000/api`.

## Requirements
- Node.js 18+
- PostgreSQL 14+
- npm

## Setup
1. Create a PostgreSQL database named `product_discovery`.
2. Copy `.env.example` to `.env` and set `DATABASE_URL`, `JWT_SECRET`, and `INTERNAL_API_KEY`.
3. Install and initialize:
   ```bash
   npm install
   npm run db:init
   npm run admin:create
   npm run dev
   ```
4. Health check: `GET http://localhost:5000/api/health`.

`db:init` creates the ten ER-design tables, the two product categories, three sample sources, and six laptop sample products matching the frontend mock dataset. `admin:create` securely hashes the admin password with bcrypt.

## API overview
All responses are JSON. Admin endpoints require `Authorization: Bearer <JWT>`. Error format: `{ "error": { "code": "...", "message": "..." } }`.

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/api/health` | Public | API/database health |
| POST | `/api/admin/login` | Public | Admin login, returns JWT |\n| POST | `/api/auth/register` | Public | Optional shopper registration for current React UI |\n| POST | `/api/auth/login` | Public | Shopper login |\n| GET/PUT | `/api/auth/profile` | User JWT | Shopper profile |
| POST | `/api/admin/logout` | Public client-side logout acknowledgement | Remove token in frontend |
| GET | `/api/products` | Public | Filter/sort products (`q`, `category`, `brand`, `minPrice`, `maxPrice`, `ram`, `storage`, `sortBy`, `order`, `page`, `limit`) |
| GET | `/api/products/:id` | Public | Product detail |
| GET | `/api/products/categories` | Public | Categories |
| POST | `/api/search` | Public | Natural-language criteria parsing, matching, ranking and saved query |
| GET | `/api/search/:queryId` | Public | Retrieve saved search |
| POST | `/api/compare` | Public | Compare 2–4 product IDs |
| GET/POST/PUT | `/api/admin/sources` | Admin | Manage data sources |
| PATCH | `/api/admin/sources/:id/status` | Admin | Enable/disable source |
| GET/POST | `/api/admin/scrape-jobs` | Admin | View/create collection job records |
| GET | `/api/admin/scrape-jobs/:id` | Admin | Job details |
| POST | `/api/admin/data/clean` | Admin | Data-cleaning pipeline integration placeholder |
| GET/PUT/DELETE | `/api/admin/products` | Admin | Review/update/delete products |
| GET | `/api/admin/logs` | Admin | Activity logs |
| GET | `/api/admin/reports/summary` | Admin | Dashboard summary |
| POST | `/api/internal/products/import` | Internal key | Import cleaned pipeline records |

## Frontend integration
Set the frontend API base URL to `http://localhost:5000/api`. Example:
```js
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const response = await fetch(`${API_BASE}/products?maxPrice=70000&ram=8`);
const data = await response.json();
```
The product list returns `{ total, page, products }`; product items include `id`, `name`, `brand`, `price`, `ram`, `storage`, `screen`, `cpu`, and `source`, matching the existing frontend mock product shape. Search accepts `{ "query": "Laptop under 60000 BDT with 16 GB RAM and SSD" }` and returns `{ queryId, criteria, products, message, aiFallback }`.

## Important implementation notes
- The current search module implements validated rule-based criteria extraction and ranking as a reliable MVP fallback. `OPENAI_API_KEY` and `OPENAI_MODEL` are prepared in configuration, but live OpenAI structured-output integration is not yet activated.
- Collection job endpoints create and track job records; actual scraping is performed by the separately designed Python pipeline. Do not scrape a source unless its access is permitted and its terms/robots rules allow it.
- JWT logout is stateless: the frontend must discard its stored token.
- The approved ER diagram defines admin accounts and visitor-based shopping. To support the uploaded React frontend's existing Register/Profile screens without changing the approved ER tables, `db:init` additionally creates an optional `app_user` extension table. Shopper registration is therefore optional and separate from the ten-table ER schema.
- Sample source product URLs are placeholders (`example.com`); replace them with verified source product URLs before a live demonstration.

## Project structure
```text
backend/
  src/config
  src/middleware
  src/routes
  src/scripts
  src/services
  database/schema.sql
  .env.example
  package.json
  README.md
```
