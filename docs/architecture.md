# Architecture Documentation — LUMEN

## 1. Architectural Philosophy

LUMEN follows a **Clean Modular Monolith** architecture. This avoids the operational complexity, network latency, and distributed transaction hurdles of microservices while maintaining strict separation of concerns, enterprise security, and maintainability.

```text
┌─────────────────────────────────────────────────────────────┐
│                       React 18 SPA                          │
│     (Vite • Tailwind CSS • Framer Motion • Recharts)        │
└──────────────────────────────┬──────────────────────────────┘
                               │
                          REST / JSON
                         (Bearer JWT)
                               │
┌──────────────────────────────▼──────────────────────────────┐
│                    Spring Boot 3 Backend                    │
│                                                             │
│  ┌───────────────────────────────────────────────────────┐  │
│  │                    Security Layer                     │  │
│  │    (JwtAuthenticationFilter, UserPrincipal, CORS)     │  │
│  └───────────────────────────┬───────────────────────────┘  │
│                              │                              │
│  ┌───────────────────────────▼───────────────────────────┐  │
│  │                   Controller Layer                    │  │
│  │        (HTTP Endpoints, DTO Validation, Routing)      │  │
│  └───────────────────────────┬───────────────────────────┘  │
│                              │                              │
│  ┌───────────────────────────▼───────────────────────────┐  │
│  │                    Service Layer                      │  │
│  │     (Academic Rules, Calculation Engines, Security)    │  │
│  └───────────────────────────┬───────────────────────────┘  │
│                              │                              │
│  ┌───────────────────────────▼───────────────────────────┐  │
│  │                   Repository Layer                    │  │
│  │          (Spring Data JPA, Hibernate, JPQL)           │  │
│  └───────────────────────────┬───────────────────────────┘  │
└──────────────────────────────┼──────────────────────────────┘
                               │
                           JDBC / SQL
                               │
┌──────────────────────────────▼──────────────────────────────┐
│                  Relational Database (MySQL)                 │
└─────────────────────────────────────────────────────────────┘
```

---

## 2. Layer Responsibilities

### 2.1 Presentation Layer (Frontend SPA)
* **Components & Pages:** Pure functional React components organized by role (`student`, `teacher`, `admin`, `public`).
* **Design Philosophy:** Dreamy academic journal aesthetic (warm ivory surfaces, powder blue, lavender, subtle champagne/gold accents, elegant serif headings, clean sans-serif UI).
* **State Management:** React Context API for authentication (`AuthContext`) and notifications (`NotificationContext`).
* **API Service Layer:** Isolated Axios client (`src/services/api.js`) that automatically attaches the `Authorization: Bearer <token>` header, handles 401 unauthenticated redirects, and standardizes responses.

### 2.2 Security Layer (Spring Security 6 & JWT)
* **Statelessness:** No server-side HTTP session state (`SessionCreationPolicy.STATELESS`).
* **Token Workflow:** Upon login, the backend issues a signed HMAC-SHA256 JWT containing user ID, email, and role claims.
* **Filter Chain:** `JwtAuthenticationFilter` intercepts each request, parses the Bearer header, validates signature and expiration, constructs `UsernamePasswordAuthenticationToken`, and populates `SecurityContextHolder`.
* **Method Security:** Endpoints are protected via `@PreAuthorize("hasRole('ADMIN')")`, etc.
* **Data Ownership:** Service methods ensure Students cannot access other students' records by manipulating IDs in the URL.

### 2.3 Controller Layer
* Responsible strictly for HTTP protocol concerns: mapping URLs, status codes, receiving DTOs, triggering Jakarta Bean Validation (`@Valid`), and delegating immediately to services.
* Returns standard payload structure `ApiResponse<T>`.

### 2.4 Service Layer (Business Logic)
* **The Server is the Source of Truth:** All academic calculations (weighted averages, GPA, attendance rates, performance classifications) are executed here.
* **Performance Calculation Engine:** Classifies students into deterministic categories (`Excellent`, `Good`, `Developing`, `Needs Attention`).
* **Attendance Engine:** Calculates aggregate and subject-level attendance percentages `(attended / total) * 100`.
* **Academic Journey Aggregator:** Synthesizes historical semester records, subjects, milestones, and assessment trends into a structured timeline DTO.

### 2.5 Repository Layer
* Utilizes Spring Data JPA interfaces.
* Employs derived query methods and JPQL queries for optimized relational data fetching.

### 2.6 Persistence Layer (MySQL / H2)
* MySQL provides relational integrity with foreign key constraints, indexes, and transaction guarantees.
* H2 is provided as a zero-configuration fallback profile.
