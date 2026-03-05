# Aether Systems — User Service Requirements

**Document Version:** 1.0
**Status:** Approved
**Last Updated:** 2026-03-04
**Owner:** Aether Engineering

---

## 1. Overview

### 1.1 Purpose

The Aether User Service is a lightweight HTTP service that handles user registration, authentication, and profile retrieval for the Aether platform. It is a standalone Node.js process with no external runtime dependencies.

### 1.2 Scope

This document covers the three public API endpoints, the user data model, password handling, token issuance, validation rules, and service configuration. Persistent storage, HTTPS, CORS, and rate limiting are out of scope for this release.

### 1.3 Non-Goals

The following are explicitly not covered by this version of the service:

- Persistent data storage across service restarts
- Token validation on protected routes
- HTTPS / TLS termination
- CORS header management
- Rate limiting or brute-force protection
- Automated test suite

---

## 2. Technology Stack

| Concern | Choice |
|---|---|
| Runtime | Node.js (no minimum version specified) |
| HTTP layer | Node.js built-in `http` module (no framework) |
| Crypto | Node.js built-in `crypto` module |
| External dependencies | None |
| Data storage | In-process memory (array) |
| Entry point | `src/index.js` |
| Start command | `node src/index.js` |

---

## 3. Service Configuration

Configuration is managed in `src/config.js` as exported constants. There is no environment variable support; all values are defined directly in the configuration file.

| Key | Value | Used |
|---|---|---|
| `DB_host` | `"localhost"` | No |
| `DB_PORT` | `5432` | No |
| `db_Name` | `"aether_users"` | No |
| `secret` | `"supersecretkey123"` | Yes — HMAC key for password hashing |
| `TokenExpiry` | `3600` | No |
| `debug` | `true` | Yes — enables startup log message |
| `max_connections` | `10` | No |
| `RetryCount` | `3` | No |

The service listens on port **3000**, hardcoded in `src/index.js`.

When `debug` is `true`, a startup message is printed to stdout when the server begins listening.

---

## 4. Data Model

### 4.1 User Object (Internal)

Users are stored in a module-level in-memory array in `src/auth.js`. All data is lost when the process exits.

| Field | Type | Notes |
|---|---|---|
| `id` | number | Auto-incremented integer starting at 1 |
| `username` | string | Provided at registration |
| `email` | string | Unique identifier; case-sensitive |
| `password` | string | SHA-256 HMAC hex digest of the raw password |
| `role` | string | Provided at registration; defaults to `"user"` if omitted |
| `active` | boolean | Always `true` at creation |
| `created_at` | Date | Set at registration time |
| `last_login_timestamp` | Date | Set on each successful login |

### 4.2 User Response Object

The following fields are returned in API responses. The password field is never included.

| Response Field | Source Field | Notes |
|---|---|---|
| `id` | `id` | |
| `username` | `username` | |
| `email` | `email` | |
| `role` | `role` | |
| `created` | `created_at` | |
| `active` | `is_active` | Field does not exist on user object; always `undefined` |
| `lastLogin` | `last_login_timestamp` | `undefined` until first login |
| `permissions` | `permissions` | Field is never set on user object; always `undefined` |

---

## 5. API Endpoints

### 5.1 Register — `POST /register`

Creates a new user account.

**Request body (JSON):**

| Field | Type | Required | Notes |
|---|---|---|---|
| `username` | string | Yes | Any non-empty string |
| `password` | string | Yes | Any non-empty string |
| `email` | string | Yes | Must pass email validation (see §6) |
| `role` | string | No | Defaults to `"user"` if omitted or falsy |

**Validation order:**
1. `username` must be present and non-empty.
2. `password` must be present and non-empty.
3. `email` must be present and non-empty.
4. `email` must pass the format check in `utils.validate_Email()`.
5. `email` must not already exist in the users array (case-sensitive comparison).

**On success — HTTP 201:**
```json
{
  "success": true,
  "user": { "<UserResponseObject>" }
}
```

**On failure — HTTP 400:**
```json
{
  "success": false,
  "error": "<message>"
}
```

Error messages returned (verbatim):

| Condition | Message |
|---|---|
| `username` missing | `"Username required"` |
| `password` missing | `"Password required"` |
| `email` missing or empty | `"Email required"` |
| Email fails format validation | `"Invalid email"` |
| Email already registered | `"Email already exists"` |

---

### 5.2 Login — `POST /login`

Authenticates a user by email and password and returns a token.

**Request body (JSON):**

| Field | Type | Required |
|---|---|---|
| `email` | string | Yes |
| `password` | string | Yes |

**Behavior:**
1. The provided password is hashed with SHA-256 HMAC.
2. The users array is searched for a matching email (case-sensitive).
3. The stored password hash is compared against the computed hash.
4. The user's `active` field is checked.
5. On success, `last_login_timestamp` is updated and a token is generated.

**On success — HTTP 200:**
```json
{
  "success": true,
  "token": "<base64_token>",
  "user": { "<UserResponseObject>" }
}
```

**On failure — HTTP 401:**
```json
{
  "success": false,
  "error": "<message>"
}
```

Error messages returned (verbatim):

| Condition | Message |
|---|---|
| Email not found | `"User not found"` |
| Password hash does not match | `"Wrong password"` |
| `active` is false | `"Account is disabled"` |

---

### 5.3 Get User — `GET /user/:id`

Returns a user's profile by numeric ID. No authentication is required.

**URL parameter:** `:id` — parsed as a number from the request URL path.

**On success — HTTP 200:**

Returns the User Response Object directly (not wrapped in a `success` envelope).

**On failure — HTTP 404:**
```json
{
  "error": "User not found"
}
```

---

### 5.4 All Other Routes

Any request that does not match the three routes above receives:

**HTTP 404:**
```json
{
  "error": "Not found"
}
```

---

### 5.5 Malformed Request Body

If the request body cannot be parsed as JSON:

**HTTP 400:**
```json
{
  "error": "Bad JSON"
}
```

---

## 6. Email Validation

Email validation is implemented in `utils.validate_Email()`. An email is considered valid if all of the following are true:

1. The value is a non-empty string.
2. It contains the `@` character.
3. It contains the `.` character.
4. It contains exactly one `@` character.

No further format checking is performed. Strings such as `"@."` or `"a@b.c."` pass this validation.

---

## 7. Password Hashing

Passwords are hashed using `crypto.createHmac("sha256", secret)` where `secret` is the value from `config.secret`. The result is a hex-encoded digest string. Passwords are stored and compared in this hashed form; plaintext passwords are never persisted.

---

## 8. Token Generation

On successful login, a token is generated by `utils.GenerateToken(userId, role)`. The token is constructed as:

```
base64( "userId:role:timestamp" )
```

where `timestamp` is `Date.now()`.

The token is returned to the caller in the login response. **The service does not validate this token on any subsequent request.** No endpoint requires a token to be present.

---

## 9. Role Management

Users are assigned a role at registration time. The role defaults to `"user"` if none is supplied.

An internal `UpdateUserRole(id, newRole)` function exists in `src/auth.js` that can update a user's role by ID. This function is not exposed via any API endpoint.

---

## 10. Request Handling

The server uses Node.js's `http.createServer`. Request bodies are collected by concatenating incoming data chunks into a string, which is then parsed as JSON. All routing is handled by explicit `if`/`else if` checks against `req.url` and `req.method` in `src/index.js`.

---

## 11. Project Structure

```
Aether Systems/
├── src/
│   ├── index.js      # HTTP server, routing, body parsing
│   ├── auth.js       # Registration, login, user retrieval, role update
│   ├── utils.js      # Password hashing, email validation, token generation, response formatting
│   └── config.js     # Static configuration constants
├── package.json      # Package metadata; no external dependencies; no test script
└── Engineering Style Guide.md
```

---

## 12. Engineering Style Guide

The repository includes an `Engineering Style Guide.md` that documents preferred conventions for indentation, naming, string quoting, use of `const`/`let`, early returns, and async patterns. Adherence to this guide during development is expected.

---

*End of Requirements Document*
