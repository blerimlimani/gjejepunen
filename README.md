# GjejePunën

Punë në IT & Telekom në Kosovë – a job board for IT and Telecom jobs in Kosova, built with the MERN stack.

## Tech stack
- **Frontend:** React (Vite), React Router, Tailwind CSS
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB Atlas

## Project structure
```
gjejepunen/
├── client/                → React frontend (port 5173)
│   └── src/
│       ├── api.js         → all requests to the backend
│       ├── constants.js   → cities, categories, job types
│       ├── components/    → Navbar, Footer, JobCard, JobForm...
│       └── pages/         → Home, Jobs, JobDetails, PostJob, EditJob...
└── server/                → Express API (port 5000)
    ├── config/db.js       → MongoDB connection
    ├── models/            → Job, User and Application schemas
    ├── middleware/        → JWT check (auth.js) and CV upload (upload.js)
    ├── routes/            → auth, jobs and applications routes
    ├── data/jobs.json     → sample jobs
    └── seed.js            → loads sample jobs into MongoDB
```

## How to run it

**Backend**
```bash
cd server
npm install
cp .env.example .env     # then put your MongoDB connection string in .env
npm run seed             # adds the sample jobs to the database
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

## API
| Method | Route | Description |
|---|---|---|
| GET | /api/health | Check the server is running |
| GET | /api/jobs | All jobs (filters: `?search=&city=&category=&type=`) |
| POST | /api/auth/register | Create an account (job seeker or employer) |
| POST | /api/auth/login | Log in, returns a JWT token |
| GET | /api/auth/me | Logged-in user (token needed) |
| GET | /api/jobs/:id | One job |
| GET | /api/jobs/mine | Employer's own jobs (employer token) |
| POST | /api/jobs | Create a job (employer token) |
| PUT | /api/jobs/:id | Update own job (employer token) |
| DELETE | /api/jobs/:id | Delete own job (employer token) |
| POST | /api/applications/:jobId | Apply with CV (PDF) + message (job seeker) |
| GET | /api/applications/mine | My applications (job seeker) |
| GET | /api/applications/status/:jobId | Did I apply to this job? |
| DELETE | /api/applications/:id | Withdraw a pending application (job seeker) |
| GET | /api/applications/job/:jobId | Applicants for my job (employer) |
| PATCH | /api/applications/:id/status | Change status (employer) |
| GET | /api/applications/:id/cv | Open the CV (applicant or employer) |

**Demo employer** (created by `npm run seed`): `demo@gjejepunen.com` / `demo1234`

## Roadmap
### Phase 1 – Basics ✅
- [x] Project setup (client + server) and Git
- [x] Pages: Home, Jobs, Job Details, Login, Register, 404
- [x] Navbar, Footer, JobCard
- [x] Search + filters (city, category, job type)
- [x] Rename project to GjejePunën

### Phase 2 – Database, API & Auth ✅
- [x] MongoDB Atlas + Mongoose Job model
- [x] Seed script
- [x] Full CRUD API for jobs
- [x] Frontend loads jobs from the API
- [x] Post a job, edit a job, delete a job
- [x] User model + register/login with JWT (passwords hashed with bcrypt)
- [x] Only employers can post jobs, and only the owner can edit/delete them
- [x] "My jobs" page for employers

### Phase 3 – Applications ✅
- [x] Job seekers apply with a CV (PDF, max 2 MB, stored in MongoDB) and a message
- [x] One application per job, withdraw while Pending
- [x] "My applications" page with status
- [x] Employers see applicants per job, open CVs, and set status (Pending / Reviewed / Accepted / Rejected)
- [x] Applicant count on "My jobs"
### Phase 4 – Admin dashboard, emails, dark mode, AL/EN
### Phase 5 – Validation, security, tests, deployment

## Author
Blerim Limani – [GitHub](https://github.com/blerimlimani)
