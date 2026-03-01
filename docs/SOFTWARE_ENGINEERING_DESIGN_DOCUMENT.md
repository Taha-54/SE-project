# HostelHero PK — Software Engineering Design Document

**Project:** HostelHero PK — Smart Hostel Marketplace Platform  
**Document Type:** Architecture & Design Specification  
**Version:** 1.0  
**Date:** March 1, 2025

---

## Executive Summary

HostelHero PK is an all-in-one smart hostel ecosystem designed for Pakistani students. It integrates verified hostel listings, a safety score system, room management, booking, reviews, AI roommate matching, and a home-cooked food marketplace. This document provides the engineering foundation for converting approved requirements into a fully structured, production-ready product.

---

## 1. Architecture Design

### 1.1 Selected Architectural Style: Three-Tier Architecture

The **Three-Tier Architecture** is selected over Client-Server for the following reasons:

| Criterion | Three-Tier | Client-Server |
|-----------|------------|---------------|
| Scalability | Independent scaling of each tier | Tight coupling limits scaling |
| Maintainability | Clear separation of concerns | Mixed responsibilities |
| Deployment | Can deploy tiers separately | Single deployment unit |
| Technology flexibility | Each tier can use optimal stack | Monolithic technology choice |

**Justification:** Three-tier architecture aligns with the tech stack (Next.js frontend, Express backend, PostgreSQL database) and supports semester-scoped development while allowing future expansion.

---

### 1.2 Layer Descriptions

#### 1.2.1 Presentation Layer (Tier 1)

- **Technology:** Next.js 14+ (React-based SSR/CSR)
- **Responsibilities:**
  - User interface rendering
  - Form validation (client-side)
  - Routing and navigation
  - State management (React Query / Zustand)
  - Responsive design (mobile-first for students)
- **Components:** Pages, components, layouts, API route handlers (BFF pattern)

#### 1.2.2 Application Layer (Tier 2)

- **Technology:** Node.js + Express.js
- **Responsibilities:**
  - Business logic execution
  - Request validation and sanitization
  - Authentication & authorization
  - Session management
  - API orchestration
  - Safety score calculation, AI roommate matching logic
- **Components:** Controllers, services, middleware, utilities

#### 1.2.3 Data Layer (Tier 3)

- **Technology:** PostgreSQL
- **Responsibilities:**
  - Persistent storage
  - Transaction management
  - Data integrity enforcement
  - Query optimization
- **Components:** Tables, views, stored procedures, triggers

---

### 1.3 Communication Flow

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                           CLIENT (Browser / Mobile)                              │
└─────────────────────────────────────────────────────────────────────────────────┘
                                         │
                                         │ HTTPS (REST/JSON)
                                         ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                     PRESENTATION LAYER (Next.js)                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐ │
│  │   Pages      │  │  Components  │  │  API Routes  │  │  Client-Side Logic   │ │
│  │  (SSR/CSR)   │  │  (UI)       │  │  (BFF)       │  │  (State, Routing)    │ │
│  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────────┘
                                         │
                                         │ HTTP / Internal API
                                         ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                     APPLICATION LAYER (Express.js)                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐ │
│  │ Controllers  │──│  Services    │──│  Middleware  │  │  Utilities           │ │
│  │ (HTTP)       │  │ (Business)   │  │ (Auth, etc)  │  │ (Safety, Matching)   │ │
│  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────────┘
                                         │
                                         │ SQL (pg/Prisma)
                                         ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                     DATA LAYER (PostgreSQL)                                      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐ │
│  │   Users      │  │   Hostels    │  │   Bookings   │  │  FoodProviders       │ │
│  │   Reviews    │  │   Rooms      │  │   Payments   │  │  Complaints, etc.    │ │
│  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────────┘
```

---

### 1.4 Scalability Reasoning

- **Horizontal scaling:** Each tier can scale independently; multiple Express instances behind a load balancer; PostgreSQL read replicas for read-heavy workloads.
- **Vertical scaling:** Suitable for MVP (single instances); migration path to cloud auto-scaling (AWS EC2/ECS, Render).
- **Caching:** Redis (future) for sessions and frequently accessed data (hostel listings, safety scores).
- **CDN:** Static assets and images served via CDN for fast loading across Pakistan.

---

## 2. Data Modeling

### 2.1 Entity List with Attributes

| Entity | Attributes | Primary Key | Foreign Keys |
|--------|------------|-------------|--------------|
| **User** | id, email, password_hash, role, phone, full_name, created_at, updated_at | id | — |
| **Hostel** | id, owner_id, name, address, city, area, latitude, longitude, safety_score, is_verified, total_rooms, created_at, updated_at | id | owner_id → User |
| **HostelSafety** | id, hostel_id, cctv, biometric, female_only_floors, security_guard, emergency_contact, created_at | id | hostel_id → Hostel |
| **Room** | id, hostel_id, room_type, capacity, price_per_month, is_available, created_at | id | hostel_id → Hostel |
| **Booking** | id, user_id, room_id, hostel_id, status, start_date, end_date, total_amount, created_at | id | user_id → User, room_id → Room, hostel_id → Hostel |
| **Review** | id, user_id, hostel_id, rating, comment, created_at | id | user_id → User, hostel_id → Hostel |
| **Complaint** | id, user_id, hostel_id, title, description, status, response_timer_started_at, responded_at, created_at | id | user_id → User, hostel_id → Hostel |
| **FoodProvider** | id, user_id, name, address, latitude, longitude, hygiene_score, rating, delivery_timing, created_at | id | user_id → User |
| **FoodSubscription** | id, user_id, food_provider_id, plan_type, start_date, end_date, monthly_amount, status, created_at | id | user_id → User, food_provider_id → FoodProvider |
| **RoommatePreference** | id, user_id, sleep_schedule, study_habits, cleanliness_level, ac_preference, smoking_preference, created_at | id | user_id → User |
| **Payment** | id, booking_id, amount, method, status, transaction_id, created_at | id | booking_id → Booking |

---

### 2.2 Relationships and Cardinality

| Relationship | Cardinality | Description |
|--------------|-------------|-------------|
| User → Hostel | 1:N | One owner can own many hostels |
| User → Booking | 1:N | One student can have many bookings |
| Hostel → Room | 1:N | One hostel has many rooms |
| Hostel → Review | 1:N | One hostel has many reviews |
| User → Review | 1:N | One user can write many reviews |
| Hostel → Complaint | 1:N | One hostel can have many complaints |
| User → RoommatePreference | 1:1 | One user has one preference profile |
| User → FoodSubscription | 1:N | One user can subscribe to multiple providers |
| FoodProvider → FoodSubscription | 1:N | One provider has many subscribers |
| Hostel → HostelSafety | 1:1 | One hostel has one safety record |

---

### 2.3 Normalization

**1NF (First Normal Form):**  
All attributes are atomic. No multi-valued attributes. Each table has a primary key.

**2NF (Second Normal Form):**  
1NF + no partial dependencies. All non-key attributes depend on the entire primary key. Composite keys (e.g., in junction tables) have no partial dependencies.

**3NF (Third Normal Form):**  
2NF + no transitive dependencies. Non-key attributes depend only on the primary key. Example: `hostel.city` depends on `hostel_id`, not on `hostel.owner_id`; `HostelSafety` is separate to avoid transitive dependency of safety attributes on Hostel.

---

### 2.4 ERD Schema (Text Format)

```
┌─────────────┐       ┌─────────────┐       ┌─────────────┐
│    User     │       │   Hostel    │       │    Room     │
├─────────────┤       ├─────────────┤       ├─────────────┤
│ id (PK)     │───┐   │ id (PK)     │───┐   │ id (PK)     │
│ email       │   │   │ owner_id(FK)│◄──┘   │ hostel_id   │──┐
│ role        │   └──►│ name        │       │ room_type   │  │
│ ...         │       │ safety_score│       │ price       │  │
└─────────────┘       └──────┬──────┘       └──────┬──────┘  │
       │                     │                     │         │
       │                     │              ┌──────┴──────┐  │
       │                     │              │   Booking   │  │
       │                     │              ├─────────────┤  │
       │                     │              │ id (PK)     │  │
       │                     │              │ user_id(FK) │◄─┘
       │                     │              │ room_id(FK) │
       │                     │              │ hostel_id   │
       │                     │              │ status      │
       │                     │              └─────────────┘
       │                     │
       │                     ├──────────────► Review (user_id, hostel_id)
       │                     ├──────────────► Complaint (user_id, hostel_id)
       │                     └──────────────► HostelSafety (hostel_id) 1:1
       │
       ├────────────────────► RoommatePreference (user_id) 1:1
       └────────────────────► FoodSubscription ◄── FoodProvider (user_id)
```

---

## 3. Design Principles

### 3.1 Separation of Concerns

- **Presentation:** UI and routing only; no business logic in components.
- **Application:** Business rules (safety score, roommate matching) in services; controllers handle HTTP only.
- **Data:** Database access encapsulated in repositories/models; no SQL in controllers or services.

### 3.2 High Cohesion

- Modules grouped by feature: `hostel`, `booking`, `review`, `food`, `user`, `complaint`.
- Each module contains related logic; e.g., `HostelService` handles all hostel-related operations.

### 3.3 Low Coupling

- Dependencies flow inward: Presentation → Application → Data.
- Interfaces/contracts for cross-module communication (e.g., PaymentService interface).
- No circular dependencies between modules.

### 3.4 Maintainability

- Consistent naming conventions (camelCase in JS, snake_case in DB).
- Single responsibility per function and class.
- Configuration externalized (env vars); no hardcoded values.
- Centralized error handling and logging.

### 3.5 Scalability

- Stateless application layer for horizontal scaling.
- Database queries optimized; indexes on frequently filtered columns.
- Async/await for non-blocking I/O; connection pooling for PostgreSQL.

---

## 4. Trade-Off Analysis

### 4.1 Cost vs Scalability

| Option | Cost | Scalability | Decision |
|--------|------|-------------|----------|
| Single server | Low | Limited | MVP choice |
| Auto-scaling cloud | Medium-High | High | Post-MVP |
| Serverless | Pay-per-use | High | Not chosen for semester |

**Justification:** For semester scope, a single Render/Railway instance is sufficient. Architecture allows adding load balancers and read replicas later without major refactoring.

### 4.2 Security vs Performance

| Concern | Security measure | Performance impact |
|---------|------------------|---------------------|
| Password hashing | bcrypt (cost 10) | ~100ms per auth | Acceptable |
| HTTPS | TLS encryption | Minimal | Required |
| Rate limiting | 100 req/min | Minimal | Required |
| Input validation | Joi/Zod | Negligible | Required |

**Justification:** Security measures are kept; performance impact is acceptable for MVP user load.

### 4.3 Cloud vs Local Deployment

| Factor | Cloud (Render/AWS) | Local |
|--------|--------------------|-------|
| Accessibility | Public URL | Localhost only |
| Uptime | 99%+ | Developer machine |
| Demo/Submission | Easy sharing | Limited |
| Cost | Free tier available | Free |

**Decision:** Cloud deployment (Render) for submission, demos, and real user testing.

### 4.4 Monolithic vs Microservices

| Criterion | Monolithic | Microservices |
|-----------|------------|---------------|
| Team size | 1–5 | 5+ |
| Complexity | Lower | Higher |
| Deployment | Single unit | Multiple services |
| Semester fit | ✅ Ideal | ❌ Overkill |

**Decision:** Monolithic (single Express app) for semester scope. Clear modular structure allows future extraction if needed.

---

## 5. Git Workflow

### 5.1 Repository Structure

```
hostelhero-pk/
├── backend/          # Express API
├── frontend/         # Next.js app
├── database/         # Migrations, seeds
├── docs/             # Design docs, API specs
├── .github/          # Actions, PR templates
├── README.md
└── docker-compose.yml  # Local dev (optional)
```

### 5.2 Branching Strategy

| Branch | Purpose |
|--------|---------|
| `main` | Production-ready; protected |
| `develop` | Integration branch; staging |
| `feature/xyz` | New features (e.g., feature/roommate-matching) |
| `bugfix/xyz` | Bug fixes |
| `hotfix/xyz` | Urgent production fixes |

### 5.3 Pull Request Flow

1. Create branch from `develop`: `git checkout -b feature/safety-score develop`
2. Commit with clear messages; push to origin
3. Open PR into `develop`
4. Code review (if team); CI runs
5. Merge via squash or merge commit
6. Delete feature branch

### 5.4 Example Commit Messages

```
feat(hostel): add safety score calculation API
fix(booking): correct date validation for overlapping bookings
docs: update API documentation for payments
refactor(review): extract rating aggregation to service
test(hostel): add unit tests for safety score logic
```

### 5.5 Project Board Structure

| Column | Purpose |
|--------|---------|
| **Backlog** | Unprioritized items |
| **To-Do** | Ready for development |
| **In Progress** | Actively being worked on |
| **In Review** | PR open, awaiting review |
| **Done** | Merged and deployed |

---

## 6. Modular Implementation Structure

### 6.1 Backend Folder Structure

```
backend/
├── src/
│   ├── config/          # DB, env, constants
│   ├── controllers/     # HTTP handlers
│   ├── services/        # Business logic
│   ├── models/          # ORM/DB models
│   ├── middleware/      # Auth, validation, error
│   ├── routes/          # Express routers
│   ├── utils/           # Helpers (safety score, matching)
│   └── app.js            # Express app
├── tests/
├── package.json
└── .env.example
```

### 6.2 Frontend Folder Structure

```
frontend/
├── src/
│   ├── app/             # Next.js App Router
│   │   ├── page.tsx
│   │   ├── layout.tsx
│   │   ├── hostels/
│   │   ├── bookings/
│   │   └── api/         # API route handlers (BFF)
│   ├── components/      # Reusable UI
│   ├── lib/             # API client, utils
│   ├── hooks/           # Custom React hooks
│   └── types/           # TypeScript types
├── public/
├── package.json
└── next.config.js
```

### 6.3 Controller-Service-Model Pattern

- **Controller:** Receives request, validates input, calls service, returns response. No business logic.
- **Service:** Contains business logic (safety score, roommate matching). Calls model for data.
- **Model:** Data access only. Queries and mutations to PostgreSQL.

### 6.4 Coding Standards

- ESLint + Prettier
- TypeScript for frontend; JSDoc for backend
- Max line length: 100
- 2-space indentation
- Meaningful variable/function names

### 6.5 API Structure Design

```
/api/v1/
├── /auth          # POST login, register
├── /users         # GET/PUT profile
├── /hostels       # GET list, GET :id, POST (owner)
├── /hostels/:id/reviews
├── /hostels/:id/safety
├── /rooms         # GET by hostel
├── /bookings      # GET, POST
├── /complaints    # GET, POST
├── /food-providers
├── /food-subscriptions
├── /roommate-preferences
└── /payments      # Webhook, status
```

---

## 7. MVP Definition

### 7.1 Minimum Viable Features (Included)

| Feature | Description | Priority |
|---------|-------------|----------|
| User registration & login | Student, Owner, Cook roles | Must |
| Hostel listing | CRUD for owners; search & filter for students | Must |
| Basic safety score | Display computed safety score (CCTV, guard, etc.) | Must |
| Room management | List rooms by hostel; filter by type, budget | Must |
| Verified badge | Boolean flag for inspected hostels | Must |
| Reviews & ratings | Add and view reviews | Must |
| Search & filter | Location, budget, room type | Must |
| Food providers tab | List nearby home-cooked meal providers | Must |
| WhatsApp contact button | Link to hostel owner WhatsApp | Must |
| Basic booking flow | Create booking; status tracking | Must |
| Complaint system | Submit complaint; timer for response | Should |

### 7.2 Excluded from MVP

| Feature | Reason |
|---------|--------|
| AI roommate matching | Algorithm complexity; can add post-MVP |
| Guardian mode | Requires additional auth and privacy logic |
| Electricity calculator | Nice-to-have; not core value |
| Study group finder | Requires geo-queries and extra UI |
| Digital payment gateway | Integration complexity; start with manual/cash |
| 360° virtual tours | Requires third-party media hosting |
| Full payment processing | Simulate or manual confirmation for MVP |

### 7.3 MVP Boundaries Justification

- **Geographic:** Focus on one area (e.g., H-13 Islamabad) to validate demand with limited data.
- **User types:** Student + Owner + Cook; Parent deferred.
- **Payment:** Manual confirmation or simulated; real JazzCash/EasyPaisa post-MVP.
- **AI features:** Roommate matching deferred; safety score is rule-based and included.

---

## 8. Testing Strategy

### 8.1 Unit Testing Plan

- **Framework:** Jest (backend), Vitest or Jest (frontend)
- **Scope:** Services (safety score, roommate logic), utilities, pure functions
- **Coverage target:** 70% for services

**Example:** `SafetyScoreService.calculate(hostelSafety) → number`

### 8.2 Integration Testing Plan

- **Framework:** Supertest (Express), Playwright/Cypress (frontend)
- **Scope:** API endpoints with test DB; auth flow; booking flow
- **Database:** Separate test DB or in-memory SQLite for speed

### 8.3 System Testing Plan

- **Scope:** End-to-end user journeys (register → search → book → review)
- **Environment:** Staging
- **Manual + automated:** Critical paths automated; edge cases manual

### 8.4 Sample Test Cases (from User Stories)

| User Story | Test Case |
|------------|-----------|
| As a student, I can search hostels by budget | Given hostels with prices, When filter by max 15k, Then only matching hostels returned |
| As a student, I see safety score | Given hostel with safety data, When viewing listing, Then score displayed as Safe/Moderate/Risky |
| As an owner, I can add hostel | Given authenticated owner, When POST /hostels with valid data, Then hostel created |
| As a student, I can book a room | Given available room, When POST /bookings, Then booking created and room marked unavailable |

### 8.5 Automation Approach

- **CI:** GitHub Actions runs unit + integration tests on PR
- **Pre-commit:** ESLint, Prettier
- **Scheduled:** E2E on develop branch nightly (optional)

---

## 9. Deployment Strategy

### 9.1 Environments

| Environment | Purpose | URL | Database |
|-------------|---------|-----|----------|
| Development | Local dev | localhost:3000 / 5000 | Local PostgreSQL |
| Staging | QA, demo | staging.hostelhero.pk | Staging DB |
| Production | Live users | hostelhero.pk | Production DB |

### 9.2 Deployment Steps (Render)

1. Connect GitHub repo to Render
2. Create Web Service for backend (Node, start command: `node src/app.js`)
3. Create Web Service for frontend (Node, build: `npm run build`, start: `npm start`)
4. Create PostgreSQL database (Render Postgres)
5. Set environment variables in Render dashboard
6. Deploy; Render auto-deploys on push to `main`

### 9.3 Environment Variable Management

- **Never commit** `.env` to Git
- Use `.env.example` with placeholder values
- Render: Environment tab for each service
- Required vars: `DATABASE_URL`, `JWT_SECRET`, `NEXT_PUBLIC_API_URL`

### 9.4 Security Considerations

- HTTPS only (Render provides)
- CORS restricted to frontend origin
- Rate limiting on auth endpoints
- Helmet.js for Express headers
- Parameterized queries (Prisma/ORM) to prevent SQL injection

---

## 10. CI/CD Awareness

### 10.1 Continuous Integration

- **Definition:** Automated build and test on every commit/PR
- **Purpose:** Catch bugs early; ensure codebase stays healthy
- **Tools:** GitHub Actions

### 10.2 Continuous Deployment

- **Definition:** Automated deployment to staging/production after successful CI
- **Purpose:** Fast, repeatable releases; reduce manual errors
- **Tools:** GitHub Actions + Render webhook or native integration

### 10.3 GitHub Actions Workflow Example

```yaml
# .github/workflows/ci.yml
name: CI

on:
  push:
    branches: [develop, main]
  pull_request:
    branches: [develop, main]

jobs:
  backend-test:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:15
        env:
          POSTGRES_PASSWORD: postgres
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
          cache-dependency-path: backend/package-lock.json
      - run: cd backend && npm ci && npm run test

  frontend-build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
          cache-dependency-path: frontend/package-lock.json
      - run: cd frontend && npm ci && npm run build
```

---

## 11. Evaluation Alignment

### 11.1 Mark Distribution Mapping

| Section | Marks | Content Delivered |
|---------|-------|-------------------|
| **Architecture** | 10 | Section 1: Three-tier design, layer descriptions, communication flow, diagram, scalability |
| **Data Modeling** | 5 | Section 2: Entities, attributes, PK/FK, relationships, cardinality, normalization, ERD |
| **Trade-Off** | 3 | Section 4: Cost vs scalability, security vs performance, cloud vs local, monolithic vs microservices |
| **Git Workflow** | 2 | Section 5: Repository structure, branching, PR flow, commits, project board |

### 11.2 CLO1 Requirements Fulfillment

**CLO1 (Course Learning Outcome 1):** Apply software engineering principles to design and develop software systems.

| CLO1 Criterion | Fulfillment |
|----------------|-------------|
| Architecture selection | Three-tier chosen with justified rationale |
| Layer separation | Presentation, Application, Data clearly defined |
| Data design | Normalized ER model with relationships |
| Trade-off reasoning | Documented decisions with justification |
| Process adherence | Git workflow, testing, deployment documented |
| Engineering discipline | Structured, professional, implementation-ready |

---

## Appendix A: Technology Stack Summary

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 14, React, TypeScript |
| Backend | Node.js, Express.js |
| Database | PostgreSQL |
| ORM | Prisma |
| Auth | JWT |
| Hosting | Render (or AWS) |
| Version Control | GitHub |

---

## Appendix B: Document Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-03-01 | — | Initial document |

---

*End of Software Engineering Design Document*
