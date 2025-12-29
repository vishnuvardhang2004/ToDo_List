#Todo List Web Application  
A simple Full Stack CRUD application built using **FastAPI**, **MongoDB**, and **Vanilla HTML/CSS/JS**.

---

## Features

- Add new todo items
- View all todos from database
- Mark todo as done/undone (toggle)
- Delete todos
- Fully dynamic and persistent (MongoDB backend)

---

## Tech Stack

| Layer    | Technology            |
| -------- | --------------------- |
| Frontend | HTML, CSS, JavaScript |
| Backend  | FastAPI (Python)      |
| Database | MongoDB (local)       |

---

## Folder Structure

todolist/
├── backend/
│ ├── main.py
│ └── requirements.txt
└── frontend/
├── index.html
├── style.css
└── app.js

### Start MongoDB

Ensure MongoDB server is running locally on default port:
mongodb://localhost:27017

### Run Backend

```bash
cd backend
venv\Scripts\activate   # If using Windows virtual environment
pip install -r requirements.txt
uvicorn main:app --reload --port 8000

Backend will be available at:
➡ http://127.0.0.1:8000

API docs available at:
➡ http://127.0.0.1:8000/docs

## Run Frontend

Open frontend/index.html in browser
(optional) using VS Code Live Server for auto reload support.

🔌 API Endpoints
Method	Endpoint	Description
GET	/todos	Get all todos
POST	/todos	Add a new todo
PUT	/todos/{id}	Toggle todo done state
DELETE	/todos/{id}	Delete todo

Demo & Output

Adding tasks dynamically

Tasks stored in MongoDB and retrieved on refresh

Simple UI with checkbox-like toggle interface

✨ About

A minimal full-stack submission demonstrating CRUD operations with proper API integration and database interaction.

This project is created for academic/learning purposes

```
