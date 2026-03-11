# NodeAuthProject Server

Simple Express backend with JWT authentication using PostgreSQL.

## Setup

1. Copy `.env.example` to `.env` and fill in your own values.
2. Run the database setup SQL (`db_setup.sql`) to create the `users` table.
3. Install dependencies:
   ```bash
   cd server
   npm install
   npm install --save-dev nodemon # optional for development
   ```
4. Start server:
   ```bash
   npm run start   # production
   npm run dev     # restarts on changes (requires nodemon)
   ```

### Frontend

The `client` folder contains a React app with a simple login/register UI.

To run it:

```bash
cd client
npm install        # if you haven't already
npm start          # runs on http://localhost:3000
```

It talks to the backend via the proxy defined in `client/package.json`.

## API Endpoints

| Method | Path         | Description                       | Auth Required |
|--------|--------------|-----------------------------------|---------------|
| POST   | /auth/register | register new user               | no            |
| POST   | /auth/login    | login user, returns JWT         | no            |
| GET    | /auth/me       | return current user info        | yes (Bearer)  |

Include header `Authorization: Bearer <token>` for protected routes.
