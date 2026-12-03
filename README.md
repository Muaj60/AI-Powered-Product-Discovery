# AI-Powered Product Discovery

**Course:** CSE4104  
**Team:** CSE4104-7C-T10  
**Institution:** Northern University of Business and Technology, Khulna

## Team Members

| Member | Name | Student ID |
|---|---|---|
| Member 1 | MD. Rasheduzzaman | 11230321446 |
| Member 2 | Md Fahim Khan | 11230321437 |
| Member 3 | Md Rakib Hossain | 11230321438 |
| Member 4 | Muaj | 11230321449 |

## Project Overview

AI-Powered Product Discovery is a web application designed to help users discover, filter, and compare products from multiple permitted e-commerce data sources. The current implementation is an MVP: it provides a React frontend and a Node.js/Express REST API backed by PostgreSQL.

## Current Implementation Status

### Implemented / locally verified
- PostgreSQL database initialization and backend database connectivity.
- Administrator authentication using bcrypt password hashing and JWT.
- Protected administrator routes.
- Product listing and administrative product management.
- Natural-language search endpoint with rule-based criteria extraction and ranking fallback.
- Product comparison endpoint.
- Source management and scrape-job record management.
- Internal product import endpoint protected by an internal API key.
- JSON validation and consistent API error responses.

### In progress / not yet verified as live
- Live OpenAI-powered structured query extraction and recommendation explanations. The tested search response reported `aiFallback: true`; the current verified behavior therefore uses the rule-based fallback.
- End-to-end Python scraper execution against live vendor websites. Scrape-job endpoints currently create and track job records; a separate collector must execute the actual collection.
- Replacement of placeholder `example.com` product URLs with verified vendor product pages.
- Production deployment and production security review.

Do not describe live AI inference or live scraping as completed until those integrations are implemented and tested.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite, JavaScript, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | PostgreSQL |
| Authentication | JWT, bcryptjs |
| Security middleware | Helmet, CORS, express-rate-limit |
| Data collection (planned pipeline) | Python, BeautifulSoup / Requests / Playwright |
| Version control | Git and GitHub |

## Architecture

React frontend → Express REST API → PostgreSQL database

A separate Python data-collection pipeline is intended to send cleaned product records to the backend through the internal import API. Live OpenAI integration is a planned/in-progress component and must not be assumed active in the current tested build.

## Repository Structure

```text
frontend/        React + Vite application
backend/         Node.js + Express REST API
database/        PostgreSQL schema
scraper/         Python data collection pipeline (work in progress)
documentation/   Proposal, SRS, and system design documents
diagrams/        Architecture, ER, use-case, and activity diagrams
README.md
```

## Database

The supplied PostgreSQL schema defines ten core tables:

- `admin`
- `category`
- `source`
- `product`
- `product_spec`
- `price_history`
- `search_query`
- `recommendation`
- `scrape_job`
- `activity_log`

The backend initialization script documentation also describes an optional `app_user` extension for shopper registration/profile functionality. Verify the live database before assuming this optional table exists in every environment.

## Backend Setup

Requirements: Node.js 18+, PostgreSQL, and npm.

```bash
cd backend
npm install
```

Create a PostgreSQL database named `product_discovery`, copy `.env.example` to `.env`, and set the required environment variables (`DATABASE_URL`, `JWT_SECRET`, `INTERNAL_API_KEY`). Never commit `.env` or real credentials.

```bash
npm run db:init
npm run admin:create
npm run dev
```

Health check:

```http
GET http://localhost:5000/api/health
```

## API Overview

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/health` | Public |
| POST | `/api/admin/login` | Public |
| GET | `/api/products` | Public |
| GET | `/api/products/:id` | Public |
| GET | `/api/products/categories` | Public |
| POST | `/api/search` | Public |
| GET | `/api/search/:queryId` | Public |
| POST | `/api/compare` | Public |
| GET/POST/PUT | `/api/admin/sources` | Admin JWT |
| PATCH | `/api/admin/sources/:id/status` | Admin JWT |
| GET/POST | `/api/admin/scrape-jobs` | Admin JWT |
| POST | `/api/admin/data/clean` | Admin JWT |
| GET/PUT/DELETE | `/api/admin/products[/:id]` | Admin JWT |
| GET | `/api/admin/logs` | Admin JWT |
| GET | `/api/admin/reports/summary` | Admin JWT |
| POST | `/api/internal/products/import` | Internal API key |

Admin endpoints require `Authorization: Bearer <JWT>`. Internal product import requires `X-Internal-Key`.

## Testing Summary

The following ten checks were completed successfully in the local testing session:

1. Database health and connectivity.
2. Admin login with valid credentials.
3. Protected admin API access with Bearer token.
4. Public product listing.
5. Natural-language search endpoint response (rule-based fallback; `aiFallback: true`).
6. Product comparison.
7. Invalid admin login returns `INVALID_CREDENTIALS`.
8. Empty search query returns `VALIDATION_ERROR`.
9. Protected endpoint without token returns `UNAUTHORIZED`.
10. Imported product is retrievable from the admin product list.

## Security Notes

- Keep `.env`, database credentials, JWT secrets, internal API keys, and bearer tokens out of Git.
- Rotate any credentials or secrets that may have been exposed during development.
- Remove temporary test accounts/scripts and test product records before production.
- Respect each source website's terms, robots rules, and permitted access methods.

## Documentation

See the `documentation/` and `diagrams/` folders for the project proposal, SRS, system design, architecture diagram, ER diagram, use-case diagram, and activity diagram.
