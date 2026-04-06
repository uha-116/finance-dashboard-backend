# Finance Dashboard Backend System

## 1. Project Title
**Finance Dashboard Backend System**

## 2. Overview
The Finance Dashboard Backend System is a secure, robust, and highly structured API built to manage financial records and securely aggregate analytical summaries. Designed strictly around role-based access control (RBAC), the system ensures that financial teams and stakeholders can interact with the data according to their specific permissions. 

It was built to fulfill a backend engineering assignment, demonstrating clean architecture, separation of concerns, and resilient data processing. The system prevents unauthorized access, guarantees accurate financial aggregations (like net balances and trends), and exposes a clean, documented RESTful API.

## 3. Features
* **User & Role Management:** Admins can fully manage user lifecycles, assign specific roles (`Admin`, `Analyst`, `Viewer`), and securely toggle account activation status.
* **Financial Records:** Comprehensive CRUD operations securely track income and expenses, complete with category groupings, strict date validations, and notes.
* **Dashboard APIs:** Dynamically aggregates financial data to compute Total Income, Total Expenses, Net Balance, Category-wise Totals, and Time-bound Trends (monthly and weekly).
* **Access Control:** A rigorous RBAC implementation ensuring strict permission boundaries—nobody can escalate their privileges or access unauthorized routes.
* **Validation & Error Handling:** Centralized, structured schema validation ensuring that only clean, well-typed input reaches the business logic.

## 4. Tech Stack
* **Backend Framework:** Node.js with Express.js (v5)
* **Database:** SQLite3 via `better-sqlite3` (Synschronous, highly-performant local SQL operations)
* **Authentication:** JSON Web Tokens (`jsonwebtoken`)
* **Security:** Password hashing via `bcrypt`
* **Development Tools:** `nodemon`, explicitly configured standard `.env` environments

## 5. Architecture & Design Decisions ⭐
The application utilizes a **Layered (N-Tier) Architecture** with strict Separation of Concerns. The directory is structured as follows:
* `routes/`: Maps HTTP methods and paths to the corresponding controller functions, applying the necessary middleware (Auth, Role Guard, Validation).
* `controllers/`: Handles HTTP requests and responses. Parses request data, passes it to the Service layer, and formats the JSON response.
* `services/`: Encapsulates all core business logic (e.g., password hashing, token generation, record computations).
* `models/`: The Data Access Layer. Contains raw SQL queries executed synchronously via `better-sqlite3`.
* `middleware/`: Reusable guards for processing requests before they hit the controller.

**Why this design?**
This layered approach decouples the request/response cycle (Controllers) from the business logic (Services) and database interactions (Models). If we transition from SQLite to PostgreSQL, only the `models` layer changes. If we switch frameworks, only `controllers`/`routes` change. 

**Tradeoffs:**
Using `better-sqlite3` is highly optimal and performant for single-node setups and the scope of this assignment. However, synchronous database queries block the event loop—a tradeoff that is perfectly fine for SQLite's speed, but would require asynchronous rewriting if a network-based database like PostgreSQL is introduced.

## 6. Data Modeling
The database schema revolves around two primary entities with normalized relationships:

* **Users Table:**
  * `id` (PK, UUID or Auto-increment)
  * `name`, `email` (Unique) 
  * `password_hash` (Secured bcrypt hash)
  * `role` (Text constraint: 'admin', 'analyst', 'viewer')
  * `is_active` (Integer constraint: 1 or 0)
  * `created_at`

* **Records Table:**
  * `id` (PK)
  * `user_id` (FK to Users) - Ensures data integrity and tracking of the creator.
  * `amount` (Numeric constraints > 0)
  * `type` (Text constraint: 'income', 'expense')
  * `category` (Text)
  * `date` (Date string)
  * `notes` (Nullable text)
  * `created_at`, `updated_at`

**Why?** The schema relies on standard relational modeling to ensure constraints directly at the database layer (preventing orphaned records, enforcing unique emails), giving maximum data integrity regardless of backend bugs.

## 7. API Design
The API is fully RESTful and provides structured JSON responses.

* **Auth Module:**
  * `POST /auth/login` - Authenticates user. Returns `{ success: true, data: { token } }`.
* **User Module (Admin Only):**
  * `POST /users` - Creates a new user.
  * `GET /users` - Lists all registered users.
  * `PATCH /users/:id` - Updates a user's role or active status.
* **Records Module:**
  * `POST /records` - Adds a financial record (Admin).
  * `GET /records` - Lists records with support for query filters like `?type=income` (Viewer/Analyst/Admin).
  * `PATCH /records/:id` - Updates a record details (Admin).
  * `DELETE /records/:id` - Triggers deletion of a record (Admin).
* **Dashboard Module (Read-only):**
  * `GET /dashboard/summary` - Computes and returns aggregated totals, net balance, and recent activities.
  * `GET /dashboard/trends` - Provides bucketed weekly and monthly income/expense trends.

## 8. Access Control Logic ⭐
Access control is handled via a specialized, fail-safed middleware pipeline:

1. **Authentication (`authMiddleware.js`):** 
   * Verifies the Bearer JWT token from headers.
   * Decodes the payload to fetch user context.
   * Proactively verifies that the user's `is_active` status is `1` inside the DB. If deactivated mid-session, access is instantly denied.

2. **Authorization (`roleGuard.js`):**
   * Express routes are wrapped in a generic `roleGuard(['admin', 'analyst'])` function.
   * If the decoded user's role is not within the explicitly passed array, a `403 FORBIDDEN` is immediately returned.
   * **Rule sets mapped:** Viewer (Read dashboard/records), Analyst (Read/Filter dashboard/records), Admin (Full CRUD for everything).

## 9. Validation & Error Handling
**Validation Strategy:**
Input validation is handled via highly-specific middleware (e.g., `validateRecord.js`) *before* reaching the controller. It validates strict type checks (amount is a number > 0, dates are valid non-future ISO dates, emails are validly formatted). 

**Error Handler Middleware (`errorHandler.js`):**
All exceptions bubble up to an isolated error handler ensuring that:
1. No technical stack traces or DB queries leak to the client.
2. Standardized error structures are preserved: `{ success: false, error: { code: 'NOT_FOUND', message: 'User does not exist.' } }`.
3. Standard HTTP status codes map to behavior: 
   * `400` (Validation), `401` (Unauthorized), `403` (Forbidden), `404` (Not Found), `409` (Conflict - e.g., duplicate email), `500` (Internal).


## 10. Assumptions Made
* **Database Isolation:** Single-tenant environment meant for internal company use.
* **Currency Support:** Assumed normalized as a single currency (e.g., USD base) for aggregations; no exchange-rate logic exists inside this iteration.
* **Timezones:** All dates and trends bucketed in standard UTC strings.

## 11. Limitations
* **Scale-Out:** Because the system uses `better-sqlite3` on a local file, horizontal scaling across multiple load-balanced node instances is not possible without migrating to external RDBMS (like PostgreSQL).
* **Caching:** Dashboard endpoints aggregate computations on the fly directly querying the DB, which may strain resources at extremely high transaction volumes without an intermediate Redis-layer.
* **Pagination:** Basic lists return full dataset arrays. 

## 12. Future Improvements
* **Soft Deletes:** Implementing an `is_deleted` column to preserve historical data rather than hard-deleting records out of the DB.
* **Audit Logging:** An interceptor that records all `POST`, `PATCH`, and `DELETE` requests directly to an immutable log table for total financial traceability.
* **Rate-limiting:** Implement Redis or `express-rate-limit` to prevent brute force entries on the authentication endpoint.

## 13. Conclusion
This backend system provides a deeply secure, structurally sound foundation for modern financial governance. By meticulously pairing a structured N-tier architecture with stringent permission pipelines and unified error handling, this API delivers deterministic behavior uniquely suited for high-stakes enterprise applications.