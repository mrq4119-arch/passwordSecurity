# Password Security Analyzer

Full Stack Cyber Security Project (**Qamar: 129, Anas: 007**) using HTML, CSS, JavaScript, Node.js, Express.js, MongoDB, Mongoose, bcrypt, and JWT.

## Privacy Rule
Password strength and policy checks run **100% locally in the browser**. Analyzed passwords are never sent, saved, or logged.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in your `MONGO_URI` and `JWT_SECRET`.
3. Start MongoDB, then run:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:5000`.

## Postman Testing
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/user/profile` (Bearer token)
- `GET /api/policy`
- `GET /api/admin/stats` (Admin Bearer token)
- `PUT /api/admin/policy` (Admin Bearer token)
