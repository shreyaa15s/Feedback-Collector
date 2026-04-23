# Feedback Collector

A full-stack web application to collect, display, filter, and manage user feedback. Built with React (frontend) and Node.js + Express + MongoDB (backend).

---

## Tech Stack

**Frontend**
- React 18
- Bootstrap 5
- Axios

**Backend**
- Node.js
- Express.js
- MongoDB + Mongoose
- dotenv, cors

---

## Project Structure

```
feedback-collector/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── FeedbackForm.js       # Form to submit feedback
│   │   │   ├── FeedbackList.js       # Renders list of feedback entries
│   │   │   ├── FeedbackItem.js       # Single feedback card
│   │   │   └── ModalComponent.js     # Confirmation modal for delete
│   │   ├── pages/
│   │   │   └── Home.js               # Main page view
│   │   ├── services/
│   │   │   └── feedbackService.js    # API call handlers
│   │   ├── utils/
│   │   │   └── helpers.js            # Utility/helper functions
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
└── backend/
    ├── config/
    │   └── db.js                     # MongoDB connection
    ├── controllers/
    │   └── feedbackController.js     # Request handlers
    ├── models/
    │   └── Feedback.js               # Mongoose schema
    ├── routes/
    │   └── feedbackRoutes.js         # API routes
    ├── services/
    │   └── feedbackService.js        # Business logic layer
    ├── .env
    └── server.js
```

---

## Features

- Submit feedback with name, email, and message
- View all submitted feedback entries
- Filter feedback by keyword (name or message)
- Filter feedback by date
- Delete feedback with confirmation modal

---

## Getting Started

### Prerequisites

- Node.js (v16 or above)
- MongoDB (running locally or via Atlas)
- npm

---

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory:

```
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/feedback_collector
```

Start the backend server:

```bash
npm run dev
```

Server will run at `http://localhost:5000`

---

### Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env` file in the `frontend/` directory:

```
REACT_APP_API_BASE_URL=http://localhost:5000/api/feedback
```

Start the frontend:

```bash
npm start
```

App will run at `http://localhost:3000`

---

## API Endpoints

| Method | Endpoint           | Description              |
|--------|--------------------|--------------------------|
| GET    | /api/feedback      | Fetch all feedback       |
| POST   | /api/feedback      | Submit new feedback      |
| DELETE | /api/feedback/:id  | Delete feedback by ID    |

---

## Author

**Shreya Sharma**  
Assignment submission — Feedback Collector
