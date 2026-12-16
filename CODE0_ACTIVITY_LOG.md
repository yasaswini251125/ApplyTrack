# CodeZero Development Activity Log

Activity 1: Project Architecture Analysis

Date: 16 December 2026

Objective: Understand the overall architecture, folder structure, technology stack, and request flow of the ApplyTrack MERN application.

Tool Used: CodeZero AI IDE

Activity Performed:
Used CodeZero to analyze the ApplyTrack repository without modifying source files.

Areas Analyzed:

MERN architecture and client-server separation.

React frontend structure and Axios API communication.

Express backend routes, controllers, models, and middleware.

MongoDB schemas and application data management.

User registration, login, and JWT cookie authentication.

Dashboard data retrieval and display.

Application creation request flow.

Outcome:
Obtained an architectural overview of the application and understood how frontend requests travel through backend routes, middleware, controllers, and Mongoose models before reaching MongoDB.

Files Reviewed:

client/src/api.js

client/src/context/AuthContext.jsx

client/src/pages/Dashboard.jsx

server/src/app.js

server/src/server.js

server/src/routes/

server/src/controllers/

server/src/models/

server/src/middleware/

Code Changes: None. Analysis only.
 
 
Activity 2: Authentication and Security Review

Date: 16 December 2026

Objective: Review the security implementation of the ApplyTrack authentication system and identify potential weaknesses.

Tool Used: CodeZero AI IDE

Activity Performed:
Used CodeZero to inspect the authentication implementation, password handling, JWT configuration, cookie settings, authentication middleware, CORS configuration, rate limiting and request validation.

Files Reviewed:

server/src/controllers/authController.js

server/src/utils/token.js

server/src/middleware/auth.js

server/src/app.js

Confirmed Security Measures:

Password hashing using bcrypt.

JWT-based authentication.

HTTP-only authentication cookies.

Credential-enabled CORS configuration.

API rate limiting.

Protected routes using authentication middleware.

Potential Improvements Identified:

Review JWT expiration and token invalidation strategy.

Verify production cookie security settings.

Review CSRF protection based on deployment configuration.

Review rate-limiting strategy for authentication endpoints.

Verify production CORS configuration.

Review password validation requirements.

Outcome:
Identified existing security mechanisms and potential areas for improvement. Findings were reviewed critically to distinguish actual vulnerabilities from design trade-offs.
Code Changes: None. Security review only.


 Activity 3: Job Application CRUD and Data Isolation Review

Date: 16 December 2026

Objective: Examine the complete job application CRUD functionality, interview management, input validation and user ownership enforcement.

Tool Used: CodeZero AI IDE

Activity Performed:
Used CodeZero to trace frontend API requests through Express routes and controllers to MongoDB operations.

Areas Reviewed:

Create, retrieve, update and delete job applications.

Application search and status filtering.

Adding and deleting interview records.

User ownership checks in database queries.

Zod and Mongoose validation.

Error handling and unauthorized access prevention.

Key Findings:

Application queries consistently use the authenticated user's ID.

Application creation assigns the authenticated user's ID on the server.

Unauthorized application access returns a not-found response.

Interview operations verify ownership of the parent application.

Input validation is implemented using Zod and Mongoose.

Error handling covers validation errors, duplicate records and invalid ObjectIds.

Potential Improvements:

Introduce pagination for larger application datasets.

Investigate interview date and timezone handling.

Consider more scalable search functionality.

Evaluate optional application history and duplicate prevention.

Outcome:
Confirmed that the current CRUD implementation follows user-scoped database access and provides multiple layers of input validation. Identified scalability and usability improvements.

Code Changes: None. Review only.


Activity 4: Automated Testing Review

Date: 16 December 2026

Tool Used: CodeZero AI IDE

Objective

To review the existing automated testing setup, identify testing gaps, and recommend a practical testing strategy for the ApplyTrack MERN application.

Activity Performed

Used CodeZero to analyze the existing test files, testing framework, dependencies, backend API coverage, authentication, CRUD operations, authorization, data isolation, and error handling.

Files Reviewed

server/tests/health.test.js

server/package.json

Backend routes, controllers, and related application files.

Findings

Only one automated test currently exists, covering the GET /api/health endpoint.

The project uses Node.js built-in test runner (node --test) and Supertest.

mongodb-memory-server is installed as a development dependency but is not yet used in the existing tests.

Authentication, application CRUD, interview management, dashboard, and authorization tests are missing.

Cross-user data isolation and invalid input handling have not been covered by automated tests.

Recommendations

Implement authentication tests for registration, login, logout, and protected routes.

Add application CRUD and interview operation tests.

Test user authorization and cross-user data isolation.

Add validation and error-handling tests.

Use mongodb-memory-server for isolated database testing.

Expand test coverage for the backend API.

Outcome

Identified the existing testing setup and major gaps. Prepared a recommended test plan for improving automated testing and reliability.

Code Changes: None. Analysis and recommendations only.
