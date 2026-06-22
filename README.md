# CareerGPT

CareerGPT is a production-ready AI career assistant for students and job seekers. It combines a ChatGPT-style assistant with focused career workflows for resumes, ATS checks, interview preparation, learning roadmaps, project idea recommendations, profile management, and a progress dashboard.

## Features

- JWT authentication with register, login, logout, protected routes, bcrypt password hashing, and persistent localStorage sessions
- CareerGPT chat with saved conversations, rename/delete, typing indicator, auto-scroll, markdown-style formatting, and Gemini-powered responses
- Smart career mode for role guidance, skill recommendations, interview preparation, learning plans, and project advice
- PDF resume analysis with score, strengths, weaknesses, and improvement suggestions
- ATS checker using weighted scoring: keyword match 40%, skills match 25%, resume sections 15%, project relevance 10%, experience relevance 10%
- Interview question generation by role with technical, HR, and behavioral answers
- Learning roadmap generator with beginner, intermediate, and advanced timeline UI
- Project Ideas Generator for beginner, intermediate, and advanced portfolio-worthy project ideas
- Dashboard metrics and recent activity
- Profile update, password change, and account deletion

## Tech Stack

Frontend: React.js, JavaScript, HTML5, Tailwind CSS, React Router DOM  
Backend: Node.js, Express.js, MongoDB Atlas, Mongoose, JWT Authentication, bcryptjs  
AI: Gemini API

## Installation

```bash
npm run install:all
```

Create environment files:

```bash
cp client/.env.example client/.env
cp server/.env.example server/.env
```

The server includes a small Node.js `.env` loader so the project stays inside the requested dependency list without adding `dotenv`.

PowerShell example:

```powershell
$env:PORT="5000"
$env:CLIENT_URL="http://localhost:5173"
$env:MONGODB_URI="mongodb+srv://<username>:<password>@<cluster-url>/careergpt"
$env:JWT_SECRET="replace-with-a-long-random-secret"
$env:GEMINI_API_KEY="your-gemini-api-key"
npm run server
```

Start the frontend in another terminal:

```bash
npm run dev
```

Frontend: `http://localhost:5173`  
Backend health check: `http://localhost:5000/api/health`

## Environment Variables

Client:

- `VITE_API_URL`: Backend API URL, usually `http://localhost:5000/api`

Server:

- `PORT`: API port
- `CLIENT_URL`: Allowed frontend origin
- `MONGODB_URI`: MongoDB Atlas connection string
- `JWT_SECRET`: Secret used to sign JWT tokens
- `GEMINI_API_KEY`: Gemini API key

## API Setup

Create a Gemini API key in Google AI Studio and set it as `GEMINI_API_KEY`. Resume and ATS modules send PDF data to Gemini using inline data. If the key is missing or Gemini fails, CareerGPT returns structured fallback output so local UI workflows still function.

## Folder Structure

```text
client/
  src/
    components/
    pages/
    routes/
    services/
server/
  controllers/
  middleware/
  models/
  routes/
  services/
```

## Deployment

1. Build the client with `npm run build --prefix client`.
2. Deploy `client/dist` to a static host.
3. Deploy `server` to a Node.js host.
4. Add `MONGODB_URI`, `JWT_SECRET`, `GEMINI_API_KEY`, `CLIENT_URL`, and `PORT` in the server host.
5. Set `VITE_API_URL` to the deployed server URL before building the client.

## Screenshots

Add screenshots of:

- Landing page
- Dashboard
- CareerGPT chat
- Resume analyzer
- ATS checker
- Learning roadmap
- Project Ideas Generator

## Notes

- Only the requested technologies are used.
- PDF upload is handled as base64 JSON to avoid adding unapproved upload middleware.
- The UI is responsive, dark themed, and built with Tailwind CSS transitions only.
