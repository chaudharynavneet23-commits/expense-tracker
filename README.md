# Expense Tracker

A simple and responsive **Expense Tracker Web Application** that helps users manage their income and expenses and analyze their spending through charts.

## Features

* Add income
* Delete income
* Add expenses
* Edit expenses
* Delete expenses
* View total income
* View total expenses
* View remaining balance
* Category-wise expense analysis
* Category comparison chart
* Income vs Expense analysis
* Responsive design for desktop and mobile screens
* MongoDB database integration
* REST API using Node.js and Express.js

## Technologies Used

### Frontend

* HTML5
* CSS3
* JavaScript
* Chart.js

### Backend

* Node.js
* Express.js
* MongoDB
* MongoDB Node.js Driver
* CORS

## Project Structure

```text
expense-tracker/
│
├── backend/
│   ├── routes/
│   │   ├── expenseRoutes.js
│   │   └── incomeRoutes.js
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── index.html
├── script.js
├── style.css
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/chaudharynavneet23-commits/expense-tracker.git
```

### 2. Open the project

```bash
cd expense-tracker
```

### 3. Install backend dependencies

```bash
cd backend
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `backend` folder.

Add your MongoDB connection string:

```env
MONGODB_URI=your_mongodb_connection_string
```

**Do not upload the `.env` file to GitHub.**

### 5. Start the server

```bash
node server.js
```

The backend server runs on:

```text
http://localhost:5000
```

## Expense Analysis

The application provides visual analysis of expenses using charts, including:

* Category-wise expenses
* Category comparison
* Income vs Expense

## Responsive Design

The application is designed to work on:

* Desktop
* Laptop
* Tablet
* Mobile screens

## Internship Project

**Project:** Expense Tracker
**Student:** Navneet
**University:** Jaypee University Anoopshahr
**Organization:** Naviotech Solution

## Security

Sensitive configuration such as MongoDB credentials is stored in `.env` and excluded from GitHub using `.gitignore`.

## Author

**Navneet**

GitHub:https://github.com/chaudharynavneet23-commits/expense-tracker.git

