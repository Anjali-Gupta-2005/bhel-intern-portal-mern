# BHEL Intern Portal

A full-stack MERN application developed to streamline the internship management process at BHEL. The portal provides separate interfaces for interns and HR administrators, allowing interns to register online while enabling HR to manage applications, track attendance, and maintain internship records.

---

## Features

### Intern Portal

- Online internship registration
- Application form with personal and academic details
- Responsive user interface
- Form validation
- Easy application submission

**Screenshot**

<img width="1600" height="827" alt="image" src="https://github.com/user-attachments/assets/586f3614-1358-419a-a7d4-23df744acab8" />
<img width="1600" height="1282" alt="image" src="https://github.com/user-attachments/assets/03d83198-34d3-4f34-a7fc-0634485b06b3" />
<img width="1600" height="812" alt="image" src="https://github.com/user-attachments/assets/74dbe60a-e22b-492f-93b1-1de5fbac9fd7" />

---

### HR Authentication

- Secure HR login using JWT authentication
- Protected HR dashboard
- Persistent login using stored authentication token

**Screenshot**

<img width="916" height="1184" alt="image" src="https://github.com/user-attachments/assets/46f5d124-c5f3-44c9-a62c-d178b124f79e" />

---

### HR Dashboard

- Overview of internship records
- Quick navigation between different management sections
- Secure logout functionality

**Screenshot**

<img width="1600" height="978" alt="image" src="https://github.com/user-attachments/assets/e6786f8d-3d6a-41b3-9e73-61364b364131" />

---

### Pending Applications

- View newly submitted internship applications
- Review applicant details
- Approve or reject applications

**Screenshot**

<img width="1600" height="841" alt="image" src="https://github.com/user-attachments/assets/aff9cf38-cfa9-463f-9220-e455dbd23075" />


---

### Current Interns

- View all active interns
- Search and manage intern records
- Track internship progress

**Screenshot**

<img width="1600" height="1323" alt="image" src="https://github.com/user-attachments/assets/bd8c3bd0-ad15-4174-b438-1b420e0646c9" />


---

### Attendance Management

- Daily attendance marking
- Mark individual interns as Present or Absent
- Mark all interns present in one click
- Attendance percentage calculation
- Export attendance data as CSV

**Screenshot**

<img width="1600" height="1398" alt="image" src="https://github.com/user-attachments/assets/c91aaab8-1308-461b-8c62-fbcfd33d469d" />


---

### Past Interns

- Maintain records of completed internships
- View previous intern details

**Screenshot**

<img width="1600" height="598" alt="image" src="https://github.com/user-attachments/assets/ce61e448-65f1-4081-9a81-a4f67e2d75a3" />


---

###  Interns Registration
<img width="1600" height="1374" alt="image" src="https://github.com/user-attachments/assets/1f7d380e-ca7e-4076-a15c-bc2cb1f6fd7a" />


## Tech Stack

### Frontend

- React
- Vite
- React Router
- Axios
- React Hot Toast
- CSS

### Backend

- Node.js
- Express.js
- JWT Authentication

### Database

- MongoDB
- Mongoose

---

## Project Structure

```
bhel-intern-portal-mern/
│
├── client/
│   ├── src/
│   ├── public/
│   └── ...
│
├── server/
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   └── ...
│
└── README.md
```

---

## Installation

### Clone the repository

```bash
git clone <repository-url>
cd bhel-intern-portal-mern
```

### Install frontend dependencies

```bash
cd client
npm install
```

### Install backend dependencies

```bash
cd ../server
npm install
```

---

## Environment Variables

Create a `.env` file inside the `server` directory.

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

---

## Running the Project

### Start Backend

```bash
cd server
npm run dev
```

### Start Frontend

```bash
cd client
npm run dev
```

The frontend will run on:

```
http://localhost:5173
```

The backend will run on:

```
http://localhost:5000
```

---

## API Overview

### HR

- HR Login
- Get Dashboard Data

### Intern Management

- Register Intern
- Get Pending Applications
- Approve / Reject Applications
- Get Current Interns
- Get Past Interns

### Attendance

- Mark Attendance
- Update Attendance
- Export Attendance Records

---

## Author

**Anjali Gupta**

GitHub: https://github.com/Anjali-Gupta-2005
