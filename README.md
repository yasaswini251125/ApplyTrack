# ApplyTrack

ApplyTrack is a full-stack MERN job application and interview management platform. It helps job seekers organize applications, monitor their progress, and keep interview details in one place.

## Features

- User registration and login with bcrypt password hashing and JWT authentication.
- HTTP-only authentication cookie and protected application routes.
- Personal job application management: create, read, update and delete.
- Track company, role, location, job type, work mode, salary, job URL, status, applied date, follow-up date and notes.
- Add and remove interview rounds with date, mode, notes and outcome.
- Search applications by company or role and filter by status.
- Dashboard metrics, application pipeline, recent applications and upcoming interviews.
- Server-side validation with Zod and Mongoose.
- Centralized API error handling, security headers, CORS and API rate limiting.
- Responsive React interface.

## Technology

**Frontend:** React, Vite, React Router, Axios, Lucide React, CSS  
**Backend:** Node.js, Express, Mongoose, MongoDB  
**Authentication/security:** JWT, bcryptjs, HTTP-only cookies, Helmet, CORS, express-rate-limit  
**Validation/testing:** Zod, Mongoose validation, Node test runner, Supertest

## Architecture

```text
ApplyTrack/
├── client/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── api.js
│       └── App.jsx
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   └── tests/
└── README.md
```

The React client communicates with the Express REST API using Axios. Authentication is maintained in an HTTP-only cookie. Protected backend routes verify the JWT and scope application queries to the authenticated user's ID. Mongoose persists users and applications in MongoDB.

## Prerequisites

- Node.js 20 or newer
- npm
- MongoDB Atlas account or local MongoDB instance
- Git

## Setup

### 1. Clone the repository

```bash
git clone YOUR_PUBLIC_REPOSITORY_URL
cd ApplyTrack
```

### 2. Configure the backend

```bash
cd server
npm install
```

Copy `.env.example` to `.env` and configure:

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
```

Use a strong, unique JWT secret. Never commit `.env`.

### 3. Start the backend

```bash
npm run dev
```

The API starts at `http://localhost:5000`. Check `http://localhost:5000/api/health`.

### 4. Start the frontend

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173`.

## API overview

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/api/auth/register` | Register user | No |
| POST | `/api/auth/login` | Log in | No |
| POST | `/api/auth/logout` | Log out | No |
| GET | `/api/auth/me` | Current user | Yes |
| GET | `/api/applications` | List/search/filter applications | Yes |
| POST | `/api/applications` | Create application | Yes |
| GET | `/api/applications/:id` | Get application | Yes |
| PUT | `/api/applications/:id` | Update application | Yes |
| DELETE | `/api/applications/:id` | Delete application | Yes |
| POST | `/api/applications/:id/interviews` | Add interview | Yes |
| DELETE | `/api/applications/:id/interviews/:interviewId` | Delete interview | Yes |
| GET | `/api/dashboard/summary` | Dashboard summary | Yes |

## Testing

Backend health endpoint test:

```bash
cd server
npm test
```

The test suite includes a health endpoint smoke test. Manually verify the complete user journey using the checklist below before submitting:

1. Register a new account with valid details.
2. Confirm duplicate email registration is rejected.
3. Log in and refresh the browser; the session should remain active.
4. Add an application and verify it appears in the list and dashboard.
5. Edit an application and verify the updated fields.
6. Search by company and filter by status.
7. Add an interview and confirm it appears in the interview view.
8. Delete an interview and confirm it is removed.
9. Delete an application and confirm it disappears.
10. Log out and confirm protected pages redirect to login.
11. Register a second user and verify the first user's applications are not visible.

## Known limitations / future improvements

- Email verification, password reset and OAuth are not implemented.
- Interview outcome is stored, but a dedicated edit-interview workflow is not yet provided.
- Dashboard analytics are intentionally focused on core application counts.
- Automated tests currently cover the API health endpoint; full integration tests for authentication and application workflows should be added before production use.
- Production deployment requires HTTPS, production cookie configuration, a restricted CORS origin, secure environment variables and deployment-specific frontend/API URLs.
- For cross-site production deployments, configure secure cookies and an appropriate CSRF protection strategy.

## AI development experience — Code0

**Important:** Complete this section with your actual Code0 usage. Do not claim activities that you did not perform. Keep the prompts, suggestions, independent checks and outcomes as evidence.

| Development activity | What I asked Code0 | What I independently verified | Outcome |
|---|---|---|---|
| Architecture review | [Add actual prompt/task] | [Record your review] | [Record actual outcome] |
| React component development | [Add actual prompt/task] | [Test rendering and interactions] | [Record actual outcome] |
| Express API development | [Add actual prompt/task] | [Test API status codes and responses] | [Record actual outcome] |
| MongoDB integration | [Add actual prompt/task] | [Verify saved and retrieved records] | [Record actual outcome] |
| Debugging/refactoring | [Add actual prompt/task] | [Reproduce issue and verify fix] | [Record actual outcome] |

## Screenshots / demonstration

Add genuine screenshots of your running application to a `screenshots/` folder and embed them here. Add a short screen-recording link after recording a working demonstration.

## License

This project is available for assessment and educational use.
