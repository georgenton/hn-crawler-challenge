# Architectural Decision Record

## 1. Scraping Strategy

### Decision

Use Cheerio for HTML parsing.

### Alternatives considered

* Puppeteer

  * Pros: full browser rendering, handles dynamic content
  * Cons: heavy, slower, unnecessary for static HTML

* Axios + Regex

  * Pros: simple
  * Cons: fragile and hard to maintain

### Rationale

Hacker News is server-rendered, so Cheerio provides a lightweight and efficient solution without unnecessary complexity.

---

## 2. Architecture Pattern

### Decision

Use a layered architecture inspired by Clean Architecture.

### Alternatives considered

* Monolithic structure

  * Pros: faster to implement
  * Cons: hard to test and maintain

* MVC

  * Pros: familiar pattern
  * Cons: mixes domain and infrastructure concerns

### Rationale

The layered approach improves testability, separation of concerns, and maintainability.

---

## 3. Persistence

### Decision

Use SQLite for logging.

### Alternatives considered

* In-memory storage

  * Pros: simple
  * Cons: no persistence

* PostgreSQL

  * Pros: scalable
  * Cons: overkill for this challenge

### Rationale

SQLite provides persistence with zero setup and is sufficient for usage tracking.

---

## 4. UI Strategy

### Decision

Use a simple SPA with vanilla JavaScript.

### Alternatives considered

* React

  * Pros: scalable UI
  * Cons: unnecessary complexity for this challenge

### Rationale

The goal is to validate backend functionality, not build a complex frontend.

---

## 5. Testing Strategy

### Decision

Use unit + integration + fixture-based tests.

### Alternatives considered

* Only unit tests

  * Pros: fast
  * Cons: doesn't validate full system

* Only integration tests

  * Pros: realistic
  * Cons: harder to debug

### Rationale

Combining both ensures correctness and reliability.
