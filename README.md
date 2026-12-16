 ## ApplyTrack – Job Application Tracker

ApplyTrack is a MERN stack web application that helps job seekers organize and track their job applications and interview progress in one place.

Users can create accounts, manage job applications, record interview details, monitor application statuses, and view a dashboard summarizing their job search activity.

## Features

- User Authentication: Register and log in securely using password hashing and JWT-based authentication.
- Dashboard: View application statistics, status summaries, recent applications, and upcoming interviews.
- Application Management: Add, view, update, and delete job applications.
- Application Status Tracking: Track application progress through different stages.
- Interview Management: Add and manage interview details associated with job applications.
- Search and Filtering: Find applications using available search and status filters.
- Data Persistence: Store user and application information in MongoDB.
- Responsive Interface: Access the application through desktop and smaller-screen layouts.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript |
| Styling | CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| Validation | Zod |
| API Communication | Axios |
| Testing | Node.js Test Runner, Supertest |
| Development Tools | VS Code, Code0 |

## Project Architecture

ApplyTrack follows a client-server architecture.

1. The React frontend provides the user interface.
2. Axios sends HTTP requests to the Express backend.
3. Express routes direct requests to the appropriate controllers.
4. Authentication middleware verifies protected requests.
5. Controllers validate input and execute application logic.
6. Mongoose interacts with MongoDB to store and retrieve data.
7. Responses are returned to the frontend and displayed to the user.

### Project Structure

```text
ApplyTrack/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── api.js
│   │   └── App.jsx
│   └── package.json
│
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
│   │
│   ├── tests/
│   │   └── health.test.js
│   ├── .env.example
│   └── package.json
│
├── CODE0_ACTIVITY_LOG.md
├── README.md
└── .gitignore
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB connection (MongoDB Atlas or a local MongoDB instance)
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/yasaswini251125/ApplyTrack.git
cd ApplyTrack
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory using `.env.example` as a reference.

Configure the environment variables with your own values. Do not commit your `.env` file or expose database credentials and JWT secrets.

### 3. Start the Backend

```bash
npm run dev
```

### 4. Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## API Overview

The backend provides REST API endpoints for authentication, applications, interviews, and dashboard information.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |
| POST | `/api/auth/logout` | Log out a user |
| GET | `/api/auth/me` | Retrieve the authenticated user |
| GET | `/api/applications` | Retrieve applications |
| POST | `/api/applications` | Create an application |
| GET | `/api/applications/:id` | Retrieve a specific application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |
| POST | Application interview endpoint | Add an interview |
| DELETE | Application interview endpoint | Delete an interview |
| GET | `/api/dashboard/summary` | Retrieve dashboard statistics |

**Note:** Interview endpoint paths and request formats should be checked against the actual route definitions in the repository before relying on them.

## Validation and Error Handling

- Backend request validation is implemented using Zod.
- Passwords are hashed using bcrypt.
- Protected routes use authentication middleware.
- Application operations check user ownership.
- API errors are handled through backend error-handling logic.
- Invalid requests are rejected instead of being processed as valid input.

## Testing

### Automated Testing

The project currently includes a backend health endpoint test using Node.js's built-in test runner and Supertest.

Run the test suite:

```bash
cd server
npm test
```

The existing automated test checks whether the health endpoint responds successfully with the expected response.

**Current automated test coverage is limited.** Authentication, application CRUD, interview management, dashboard calculations, and cross-user authorization do not yet have dedicated automated integration tests.

### Manual Testing

The following workflows were manually checked during development:

- User registration and login.
- Invalid login credentials.
- Access to protected routes.
- Application creation.
- Application persistence after refreshing the page.
- Updating application information.
- Adding and managing interview details.
- Deleting applications and interviews.
- Dashboard count and status updates.
- Logout and redirection.
- Responsive layout behavior.

Cross-user data isolation should also be tested using two separate accounts before submission.

## AI Development Experience – Code0

I used the Code0 VS Code extension by Frigga Labs to analyze the application architecture, review security implementation, understand CRUD operations, and identify gaps in automated testing.

The following activities were performed:

| Activity | How Code0 Helped | Independent Verification | Outcome |
|---|---|---|---|
| Project Architecture Analysis | Analyzed the React frontend, Express backend, routes, controllers, models, and request flow. | Reviewed the project structure and manually checked application workflows. | Improved understanding of the full-stack architecture. |
| Authentication and Security Review | Examined JWT authentication, bcrypt password hashing, HTTP-only cookies, middleware, and security configurations. | Tested registration, login, invalid credentials, logout, and protected-route behavior. | Identified existing security measures and potential improvements. |
| CRUD and Data Isolation Review | Traced application creation, retrieval, updating, deletion, interview operations, and user ownership checks. | Created, updated, and deleted applications, managed interviews, and checked persistence after refreshing. | Improved understanding of CRUD operations and user-specific data handling. |
| Automated Testing Review | Analyzed existing test files, testing dependencies, and missing test coverage. | Reviewed the existing health endpoint test and compared recommendations with the current test setup. | Identified testing gaps and areas requiring additional integration tests. |

**Important:** Code0 was used for analysis and development guidance in these activities. Its recommendations were reviewed independently. The analysis activities did not automatically implement the suggested changes.

## Known Limitations and Future Improvements

- Automated test coverage currently focuses on the health endpoint.
- Email verification and password reset functionality are not implemented.
- OAuth or social login is not implemented.
- A dedicated interview editing workflow could be added.
- Application pagination could improve handling of larger datasets.
- More comprehensive integration and authorization tests are needed.
- Production deployment would require appropriate HTTPS, secure cookie, CORS, and other security configurations.

## Screenshots and Demonstration

Add actual screenshots of the running application here.

Suggested screenshots:

- Login and registration pages.
- Dashboard.
- Applications list.
- Application creation or editing.
- Interview management.

Save the screenshots inside a `screenshots/` directory and reference the real filenames here.

Example:

```markdown
![Dashboard](screenshots/dashboard.png)
```

## Repository

GitHub: https://github.com/yasaswini251125/ApplyTrack

## License

This project was developed as part of a software development assessment.