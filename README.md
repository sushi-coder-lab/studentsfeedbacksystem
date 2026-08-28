# 🎓 Student Feedback Manager

A simple **full-stack Student Feedback Management System** that allows students to submit feedback with a rating and comment, while providing a dashboard to view all submitted feedback.

The project demonstrates how a **frontend, REST API, backend server, and MongoDB database** work together in a complete web application.

---

## 📌 Project Overview

**Student Feedback Manager** is an educational full-stack web application designed to collect and manage student feedback.

Students can:

* Enter their name
* Give a rating from **1 to 5 stars**
* Write a feedback comment
* Submit their feedback
* View previously submitted feedback

The application uses **Node.js and Express.js** for the backend and **MongoDB with Mongoose** for persistent data storage.

---

## ✨ Features

* ⭐ Star-based feedback rating system
* 📝 Student feedback submission form
* 💾 Store feedback in MongoDB
* 📋 Display all submitted feedback
* 🔌 RESTful API
* 📱 Responsive frontend
* ⚡ Express.js backend
* 🗄️ Mongoose database integration
* 🌐 CORS support
* 🔐 Environment variable configuration using `.env`

---

## 🛠️ Tech Stack

| Technology | Purpose                       |
| ---------- | ----------------------------- |
| HTML5      | Frontend structure            |
| CSS3       | Styling and responsive design |
| JavaScript | Frontend functionality        |
| Node.js    | Backend runtime               |
| Express.js | REST API and server           |
| MongoDB    | Database                      |
| Mongoose   | MongoDB object modeling       |
| CORS       | Cross-origin request handling |
| npm        | Package management            |

---

## 🏗️ Project Architecture

```text
Frontend
   │
   │ HTTP Request
   ▼
Express.js REST API
   │
   │ Mongoose
   ▼
MongoDB Database
   │
   │ Stored Feedback
   ▼
Express.js API
   │
   ▼
Frontend Dashboard
```

### Application Flow

```text
Student
   │
   ▼
Feedback Form
   │
   ▼
JavaScript Fetch API
   │
   ▼
POST /api/feedback
   │
   ▼
Express Route
   │
   ▼
Controller
   │
   ▼
Mongoose Model
   │
   ▼
MongoDB
```

---

## 📂 Project Structure

```text
phase-6-project/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   └── feedbackController.js
│   │
│   ├── models/
│   │   └── Feedback.js
│   │
│   ├── routes/
│   │   └── feedbackRoutes.js
│   │
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── css/
│   │   └── style.css
│   │
│   ├── js/
│   │   ├── getFeedback.js
│   │   └── submitFeedback.js
│   │
│   ├── feedback.html
│   └── index.html
│
├── .gitignore
└── README.md
```

---

## 📄 Folder & File Responsibilities

### Backend

**`server.js`**

Main entry point of the backend application. It:

* Creates the Express server
* Loads environment variables
* Connects middleware
* Serves the frontend
* Registers API routes
* Starts the server

**`config/db.js`**

Handles the MongoDB database connection.

**`models/Feedback.js`**

Defines the Mongoose schema and model for feedback data.

**`controllers/feedbackController.js`**

Contains the application logic for:

* Creating feedback
* Retrieving feedback

**`routes/feedbackRoutes.js`**

Defines the API endpoints related to feedback.

### Frontend

**`index.html`**

Contains the feedback submission form.

**`feedback.html`**

Displays submitted feedback entries.

**`submitFeedback.js`**

Collects form data and sends it to the backend API.

**`getFeedback.js`**

Fetches feedback from the API and displays it on the feedback page.

**`style.css`**

Contains the application's styling and responsive design.

---

# 🚀 Getting Started

## Prerequisites

Before running the project, make sure you have the following installed:

* [Node.js](https://nodejs.org/)
* npm
* MongoDB

You can either use:

* Local MongoDB
* MongoDB Atlas

---

## 📥 Installation

### 1. Clone the Repository

```bash
git clone <your-repository-url>
```

Navigate into the project:

```bash
cd phase-6-project
```

---

### 2. Navigate to Backend

```bash
cd backend
```

---

### 3. Install Dependencies

```bash
npm install
```

---

## 🔐 Environment Variables

Create a `.env` file inside the `backend` folder:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/student-feedback
```

### MongoDB Atlas

If you are using MongoDB Atlas, replace the local MongoDB URI with your Atlas connection string:

```env
MONGODB_URI=your_mongodb_atlas_connection_string
```

> ⚠️ Never commit your `.env` file to GitHub. Make sure `.env` is included in `.gitignore`.

---

# ▶️ Running the Application

Start the backend server from the `backend` directory:

```bash
npm start
```

The server will run at:

```text
http://localhost:3000
```

Open the application in your browser:

```text
http://localhost:3000/index.html
```

---

# 🔌 API Documentation

The application provides RESTful APIs for managing student feedback.

## 1. Create Feedback

### Endpoint

```http
POST /api/feedback
```

### Request Body

```json
{
  "name": "Ali",
  "rating": 5,
  "comment": "Great learning experience"
}
```

### Example Response

```json
{
  "message": "Feedback submitted successfully",
  "feedback": {
    "name": "Ali",
    "rating": 5,
    "comment": "Great learning experience"
  }
}
```

---

## 2. Get All Feedback

### Endpoint

```http
GET /api/feedback
```

### Description

Returns all feedback entries stored in the MongoDB database.

### Example Response

```json
[
  {
    "name": "Ali",
    "rating": 5,
    "comment": "Great learning experience"
  },
  {
    "name": "Priya",
    "rating": 4,
    "comment": "Very useful course"
  }
]
```

---

# 🗃️ Data Model

The application stores feedback using the following structure:

```text
Feedback
│
├── name
├── rating
└── comment
```

| Field     | Type   | Description        |
| --------- | ------ | ------------------ |
| `name`    | String | Student's name     |
| `rating`  | Number | Rating from 1 to 5 |
| `comment` | String | Student feedback   |

---

# 🔄 How the Application Works

### Step 1 — Submit Feedback

The student fills out the feedback form with:

* Name
* Star rating
* Comment

### Step 2 — Frontend Request

JavaScript sends the feedback data to:

```http
POST /api/feedback
```

### Step 3 — Backend Processing

Express receives the request and passes the data to the feedback controller.

### Step 4 — Database Storage

The controller uses the Mongoose model to save the feedback in MongoDB.

### Step 5 — View Feedback

The feedback page sends:

```http
GET /api/feedback
```

The backend retrieves the stored feedback and returns it to the frontend.

### Step 6 — Display Data

JavaScript receives the response and dynamically displays the feedback entries on the page.

---

# 🧠 Key Concepts Learned

This project demonstrates practical understanding of:

* Frontend and backend communication
* REST APIs
* HTTP methods
* Express.js routing
* Controllers
* Middleware
* MongoDB
* Mongoose
* Schema and Model
* CRUD fundamentals
* Fetch API
* JSON data
* Environment variables
* CORS
* Static file serving
* Full-stack application architecture

---

# 🔒 Security Considerations

The project uses environment variables for sensitive configuration.

Example:

```env
MONGODB_URI=your_database_connection_string
```

The `.env` file should **not** be committed to GitHub.

Recommended `.gitignore`:

```gitignore
node_modules/
.env
```

---

# 🚧 Future Improvements

The project can be extended with:

* ✏️ Edit feedback
* 🗑️ Delete feedback
* 🔐 Admin authentication
* 🔎 Search feedback
* 📄 Pagination
* ⭐ Average rating calculation
* 📊 Rating charts and analytics
* ✅ Better input validation
* ❌ Improved error handling
* 🔔 Success and error notifications
* 📱 Improved mobile UI

---

# 📊 Possible Dashboard Improvements

In future versions, the dashboard could display:

```text
Total Feedback     Average Rating
      120                ⭐ 4.5

★★★★★  65%
★★★★☆  20%
★★★☆☆  10%
★★☆☆☆   3%
★☆☆☆☆   2%
```

This would make the application more useful for analyzing student satisfaction.

---

# 🎯 Learning Objective

The main purpose of this project is to understand how different parts of a full-stack application communicate with each other:

```text
HTML/CSS/JavaScript
        ↓
     Frontend
        ↓
    REST API
        ↓
   Express.js
        ↓
    Mongoose
        ↓
     MongoDB
```

This project provides a foundation for building larger applications using the **MERN-style backend concepts**.

---

# 🤝 Contributing

This project is primarily created for educational and learning purposes.

If you want to experiment with the project:

1. Fork the repository
2. Create a new branch
3. Make your changes
4. Commit your changes
5. Push the branch
6. Create a Pull Request

---

# 📜 License

This project is created for **educational purposes**.

---

## 👨‍💻 Author

**Sushil**

Built as part of a full-stack web development learning project.

---

⭐ If you found this project useful, consider giving the repository a star!
