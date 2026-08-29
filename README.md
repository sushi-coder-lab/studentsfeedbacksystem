# Student Feedback Manager

A simple full-stack web application for collecting and viewing student feedback. The project allows students to submit their name, rating, and comments, and displays all feedback entries in a clean dashboard.

## Features

- Student feedback form with star rating
- Submit feedback to MongoDB database
- View all submitted feedback entries
- Responsive frontend built with HTML, CSS, and JavaScript
- REST API built with Node.js and Express
- MongoDB integration for persistent storage

## Tech Stack

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- Database: MongoDB with Mongoose
- Server: Node.js

## Project Structure

```bash
phase 6 project/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── feedbackController.js
│   ├── models/
│   │   └── Feedback.js
│   ├── routes/
│   │   └── feedbackRoutes.js
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── getFeedback.js
│   │   └── submitFeedback.js
│   ├── feedback.html
│   └── index.html
├── .gitignore
└── README.md
```

## Prerequisites

Before running the project, make sure you have installed:

- Node.js
- npm
- MongoDB running locally or a MongoDB connection string

## Installation

1. Open a terminal and navigate to the project root.
2. Go to the backend folder:

```bash
cd backend
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the `backend` folder and add your MongoDB connection string:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/student-feedback
```

If you are using a cloud MongoDB database, replace the URI with your Atlas connection string.

## Run the Project

Start the backend server:

```bash
cd backend
npm start
```

The server will run on:

```bash
http://localhost:3000
```

Then open the frontend in your browser:

```bash
http://localhost:3000/index.html
```

You can also directly open the HTML file if needed, but using the Express server is recommended because the frontend fetches data from the API.

## API Endpoints

### Add Feedback

```http
POST /api/feedback
```

Request body:

```json
{
  "name": "Ali",
  "rating": 5,
  "comment": "Great learning experience"
}
```

### Get All Feedbacks

```http
GET /api/feedback
```

## Data Model

The feedback object contains:

- `name`: Student name
- `rating`: Numeric rating from 1 to 5
- `comment`: Feedback comment

## How It Works

1. User fills out the form on the homepage.
2. The frontend sends the data to the backend API.
3. The backend saves the feedback in MongoDB.
4. The feedback page fetches and displays all saved entries.

## Notes

- The frontend is served from the `frontend` directory through Express static hosting.
- The app uses `cors` to allow frontend requests from the browser.
- The project is best suited for learning how to connect a frontend, backend, and database in a simple application.

## Future Improvements

- Add delete/edit feedback options
- Add admin login
- Add pagination and search
- Add validation and error handling improvements
- Add charts for average ratings

## License

This project is for educational purposes.
