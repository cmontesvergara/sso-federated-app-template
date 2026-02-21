# SSO Federated App Template

This is a clean, scalable template repository for creating backend applications that federate authentication with the central Empire SSO system (`v2.5.0+`). It abstracts all the manual OAuth2 code exchanges, session validation, logout revocation, and resource synchronization behind clean middleware.

## Features
- **Clean Architecture:** Separation of concerns using `controllers`, `services`, and `middlewares`.
- **Pre-configured Middleware:** Drop-in `ssoAuthMiddleware` to protect your business routes.
- **Resource Synchronization (Pull Model):** Built in `/api/sso/resources` synced out of the box and secured by IP/DNS whitelisting `ssoSyncGuardMiddleware`.
- **Vanilla REST:** Does NOT depend on `@bigsoco/sso-sdk`, it utilizes direct HTTP requests under the hood mimicking the `empire-admin-backend` source of truth.

## Setup

1. Clone this repository to start a new service.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and fill the variables.
4. Run `npm run dev` to start the server in development mode.

## Environment Variables
See `.env.example` for the required configuration. Ensure your `APP_ID` matches what is configured in the Empire Single Sign On platform.

## Available Routes Structure
- `POST /api/auth/exchange` - Exchange OAuth Code with SSO Backend
- `GET /api/auth/session` - Validate session and get User info
- `POST /api/auth/logout` - Revoke Token and clear cookies
- `GET /api/sso/resources` - Expose Application Permissions to SSO Portal
