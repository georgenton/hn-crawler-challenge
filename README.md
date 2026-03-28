# Hacker News Crawler Challenge

This project implements a web crawler that extracts the first 30 entries from Hacker News and provides filtering capabilities based on title length, points, and comments.

## 🚀 Overview

The system scrapes real-time data from Hacker News, applies filtering logic, stores usage metrics, and exposes the results through a REST API and a simple web interface.

The focus of this solution is **clarity, testability, and separation of concerns**.

---

## 🧱 Architecture

The project follows a layered architecture inspired by Clean Architecture:

```
src/
├── domain/           # Core models and business rules
├── application/      # Use cases
├── infrastructure/   # External concerns
│   ├── scraping/
│   ├── persistence/
│   └── web/
└── server.ts
```

### Key principles

* Separation of concerns
* Testable business logic
* Infrastructure isolated from domain
* Minimal coupling between layers

---

## 🧠 Core Functionality

### Scraping

* Extracts the first 30 entries from Hacker News
* Parses:

  * Rank
  * Title (excluding domain metadata)
  * Points
  * Comments

Edge cases handled:

* Missing points → defaults to 0
* "discuss" → treated as 0 comments

---

### Filtering

Two filtering modes:

1. **More than 5 words**

   * Sorted by comments (descending)

2. **Less or equal to 5 words**

   * Sorted by points (descending)

Word counting:

* Only spaced words are counted
* Symbols are ignored

---

## 🗄️ Persistence

Usage logs are stored in SQLite.

Each request records:

* Timestamp
* Filter applied
* Execution time
* Result count

---

## 🔌 API

### GET /entries

Returns the scraped entries.

---

### GET /entries/filter?type=

Valid values:

* `more-than-5-words`
* `less-or-equal-5-words`

---

## 🧪 Testing

* Unit tests:

  * Word counting
  * Filtering logic
* Integration tests:

  * API endpoints
* Scraper tested using HTML fixtures (deterministic testing)

Run tests:

```
npm run test
```

---

## 💻 Running the project

Install dependencies:

```
npm install
```

Run server:

```
npm run dev
```

Open:

```
http://localhost:3001
```

---

## 🧠 Design Decisions

See `docs/decisions.md` for detailed explanations of key architectural choices.

---

## 💡 Author Notes

This solution prioritizes maintainability and testability over quick implementation.

Key considerations:

* Deterministic testing using fixtures
* Clear separation between business logic and infrastructure
* Minimal UI to validate system behavior

---

## 🚀 Possible Improvements

* Add caching to avoid repeated scraping
* Introduce retries and timeout handling
* Replace SPA with React for scalability
* Add pagination
* Containerize with Docker
