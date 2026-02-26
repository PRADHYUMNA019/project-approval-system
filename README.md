<<<<<<< HEAD
# Project Approval System

A full-stack, real-time Project Approval System that streamlines the submission and multi-level approval process of academic or institutional projects. Built with a Node.js/Express backend and a React frontend, it features role-based access control, real-time updates via WebSockets, file uploads to Cloudinary, and automated email notifications.

## 🚀 Features

- **Role-Based Access Control (RBAC):** Distinct dashboards and permissions for Students, Guides, and HODs (Head of Department).
- **Project Submission:** Students can submit project proposals including the title, abstract, and supporting files (PDFs, Documents, Images).
- **Multi-Level Approval Workflow:**
  - Guides review pending projects and can approve or reject them.
  - HODs review guide-approved projects for final approval or rejection.
- **Real-Time Updates:** Powered by **Socket.io**, all dashboards reflect project submissions, status changes, and deletions instantly without refreshing the page.
- **Automated Email Notifications:** Students receive immediate email updates regarding their project's approval status via **Brevo (SendinBlue)**.
- **Cloud Storage Integration:** All uploaded project files are securely stored and managed using **Cloudinary**.

## 🛠️ Technology Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** PostgreSQL (using `pg` driver)
- **Real-time Communication:** Socket.io
- **File Uploads:** Multer, Cloudinary
- **Email Service:** Brevo (SIB API V3 SDK)
- **Other:** cors, dotenv, express-session

### Frontend
- **Library:** React.js (Bootstrapped with Create React App)
- **Routing:** React Router v6
- **Real-time Client:** Socket.io-client
- **HTTP Client:** Axios
- **Notifications:** React Toastify
- **Styling:** CSS / possibly TailwindCSS

## 📂 Project Structure

```text
project-approval-system/
├── backend/                  # Node.js/Express server
│   ├── config/               # Database (db.js) and Cloudinary configurations
│   ├── controllers/          # Route logic
│   │   ├── authController.js # Handles registration and login
│   │   └── projectController.js # Handles project submissions, approvals, deletion
│   ├── utils/                # Helper functions
│   │   ├── cloudinaryHelper.js # Cloudinary deletion utilities 
│   │   └── emailService.js   # Brevo email integration
│   ├── socket.js             # Socket.io event initialization and emitters
│   ├── server.js             # Main application entry point
│   ├── .env                  # Environment variables (not tracked in Git)
│   └── package.json          # Backend dependencies
│
├── frontend/                 # React client application
│   ├── public/               # Static assets
│   ├── src/                  
│   │   ├── components/       # React components
│   │   │   ├── Navbar.js         # Navigation bar
│   │   │   ├── Home.js           # Landing page
│   │   │   ├── Registration.js   # User sign-up
│   │   │   ├── Login.js          # User log-in
│   │   │   ├── StudentDashboard.js # Student specific view
│   │   │   ├── GuideDashboard.js   # Guide specific view
│   │   │   └── HodDashboard.js     # HOD specific view
│   │   ├── styles/           # CSS modules/stylesheets
│   │   ├── App.js            # Main React component and Routing
│   │   ├── index.js          # React DOM render entry point
│   │   └── socket.js         # Socket.io client instance setup
│   ├── package.json          # Frontend dependencies
│   └── README.md             # Create React App default README
│
└── README.md                 # This documentation file
```

## ⚙️ How It Works

1. **Authentication:** Users register and log in determining their role (`student`, `guide`, or `hod`).
2. **Student Flow:** A student logs into their dashboard, fills out the project details (Title, Abstract), and uploads any relevant files. The submission is saved to the PostgreSQL database with a status of `pending`. An event is emitted via Socket.io to notify online guides.
3. **Guide Flow:** A guide dashboard displays all `pending` projects. The guide can review the details and downloaded files. Upon making a decision ("Approve" or "Reject"), the database is updated to `guide_approved` or `rejected`. An email is sent to the student, and real-time updates are pushed to connected clients.
4. **HOD Flow:** The HOD dashboard displays all projects that are `guide_approved`. The HOD reviews these and provides the final decision (`hod_approved` or `rejected`). Further real-time socket events and emails are triggered to keep the student informed.

## 💻 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) installed
- [PostgreSQL](https://www.postgresql.org/) database running locally or on the cloud
- [Cloudinary](https://cloudinary.com/) account for file storage
- [Brevo (SendinBlue)](https://www.brevo.com/) account for email sending API

### 1. Database Setup
Create a PostgreSQL database and ensure you have the required tables:
```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL -- 'student', 'guide', 'hod'
);

CREATE TABLE projects (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    abstract TEXT NOT NULL,
    student_id INTEGER REFERENCES users(id),
    status VARCHAR(50) DEFAULT 'pending',
    file_urls JSONB
);
```

### 2. Backend Setup
Navigate to the backend directory, install dependencies, and configure environment variables.
```bash
cd backend
npm install
```
Create a `.env` file in the `backend` directory:
```env
PORT=3000
SESSION_SECRET=your_super_secret_session_key
# Database
PGUSER=your_pg_user
PGHOST=localhost
PGPASSWORD=your_pg_password
PGDATABASE=your_database_name
PGPORT=5432
# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
# Brevo
SIB_API_KEY=your_brevo_api_key
```
Start the backend server:
```bash
npm start
```

### 3. Frontend Setup
Navigate to the frontend directory, install dependencies, and run the app.
```bash
cd frontend
npm install
npm start
```

The React app will typically run on [http://localhost:3001](http://localhost:3001) (or `3000` depending on your cross-env settings) and the API will be accessible at `http://localhost:3000`.

## 🤝 Contributing
Contributions, issues, and feature requests are welcome! Feel free to check the issues page.
=======
# project-approval-system
project-approval-system
>>>>>>> f3dbf9ce7ac32e611d67ac28cd314786076ed0e9
