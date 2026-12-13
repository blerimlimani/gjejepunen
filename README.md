# KosovoTechJobs

A job board for IT & Telecom jobs in Kosovo, built with the MERN stack.

## Tech stack
- **Frontend:** React (Vite), React Router, Tailwind CSS
- **Backend:** Node.js, Express
- **Database:** MongoDB (from Phase 2)

## Project structure
```
kosovo-tech-jobs/
├── client/   → React frontend (port 5173)
└── server/   → Express API (port 5000)
```

## How to run it

**Backend**
```bash
cd server
npm install
cp .env.example .env
npm run dev
```
Open http://localhost:5000/api/health

**Frontend** (in a second terminal)
```bash
cd client
npm install
npm run dev
```
Open http://localhost:5173

## API (Phase 1)
| Method | Route | Description |
|---|---|---|
| GET | /api/health | Check the server is running |
| GET | /api/jobs | All jobs (filters: `?search=&city=&category=`) |
| GET | /api/jobs/:id | One job |

## Roadmap
### Phase 1 – Basics ✅ in progress
- [x] Project setup (client + server) and Git
- [x] Pages: Home, Jobs, Job Details, Login, Register, 404
- [x] Navbar (with mobile menu), Footer, JobCard
- [x] Search + filter by city and category
- [x] Fake job data (JSON)
- [x] Express server with /api/jobs routes
- [ ] Add 6+ more jobs of your own to `jobs.json`
- [ ] Add a "Categories" section on the Home page
- [ ] Add a filter by job type (Full-time / Internship / Remote)
- [ ] Add an "About" page and link it in the Navbar
- [ ] Make sure every page looks good on mobile

### Phase 2 – MongoDB, auth, connect frontend to API
### Phase 3 – Employer & job seeker features
### Phase 4 – Admin dashboard, emails, dark mode, AL/EN
### Phase 5 – Validation, security, tests, deployment
