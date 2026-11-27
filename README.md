# INDEX - Jobs, Networking & Referral Platform

> **Your Next Opportunity Is One Connection Away.**

INDEX is a full-stack platform built on the MERN stack that connects job seekers with hiring companies and verified employees offering internal job referrals.

---

## Core Modules

1. **Job Portal**: Search and browse jobs across 50+ hiring companies with location, role, and salary filtering.
2. **Referral Marketplace**: Connect directly with verified employees from tech companies willing to refer candidates.
3. **Professional Community**: A community feed to post hiring updates, referral announcements, and candidate showcases.
4. **AI Cold Email Assistant**: Generate targeted outreach emails and launch them directly in default mail clients.
5. **Company Directory**: Searchable profiles for top tech employers with available positions.

---

## Technology Stack

- **Frontend**: React, Vite, Tailwind CSS, Redux Toolkit, Lucide Icons
- **Backend**: Node.js, Express.js, MongoDB with Mongoose, JWT Authentication
- **Cloud Assets**: Cloudinary for resumes and profile images

---

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- MongoDB instance (local or Atlas)

### Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone https://github.com/anujsaroj7518-ops/job-portal.git
   cd job-portal
   ```

2. **Backend Setup:**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   npm run dev
   ```

3. **Frontend Setup:**
   ```bash
   cd ../frontend
   npm install
   cp .env.example .env
   npm run dev
   ```

---

## Environment Variables

### Backend (`backend/.env`)
- `PORT`: Server port (default: 8000)
- `MONGO_URI`: MongoDB connection string
- `SECRET_KEY`: JWT secret key
- `CLOUD_NAME`: Cloudinary cloud name
- `API_KEY`: Cloudinary API key
- `API_SECRET`: Cloudinary API secret
- `GEMINI_API_KEY`: (Optional) Google Gemini API key for cold email drafting

### Frontend (`frontend/.env`)
- `VITE_BACKEND_URL`: URL of the backend server (e.g. `http://localhost:8000`)

---

## API Overview

- `/api/v1/user` - User registration, authentication, and profile management
- `/api/v1/job` - Job creation, retrieval, and search
- `/api/v1/company` - Company directory and details
- `/api/v1/application` - Job application workflows
- `/api/v1/referral` - Referral posts and candidate referral requests
- `/api/v1/community` - Posts, likes, and comments
- `/api/v1/ai` - AI cold email generator
