# Task Manager API

A simple RESTful API built with Node.js, Express, and MongoDB for managing a task list.

---

## 🚀 Features

- **Full CRUD Operations:** Create, Read, Update, and Delete tasks.
- **Data Validation:** Enforced schemas using Mongoose (e.g., trimmed and required titles).
- **Error Handling:** Global middleware to catch and return clean validation errors.
- **Environment Support:** Dynamic port handling for local and cloud deployment.

---

## 🛠️ Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB (via Mongoose ODM)
- **Tools:** Postman (for testing), Git

---

## 📋 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Retrieve all tasks from the database |
| POST | `/api/task` | Create a new task (requires `title` in body) |
| PUT | `/api/task/:id` | Update an existing task's title or status |
| DELETE | `/api/task/:id` | Remove a specific task by its ID |

---

## ⚙️ Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone `https://github.com/AbdulkarimMziya/taskmaster-backend`
   cd ttaskmaster-backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Database Setup:**
   Ensure you have MongoDB running locally on `mongodb://127.0.0.1:27017/` or update the connection string in your code to use MongoDB Atlas.

4. **Start the server:**
   ```bash
   node index.js
   ```
   The server will start on port `4000` (or your defined `PORT` environment variable).

---

## 🧪 Usage Examples

**Creating a Task (POST):**
```json
{
  "title": "Learn Express and MongoDB",
  "isCompleted": false
}
```

**Updating a Task (PUT):**

Pass the task ID in the URL and the updated fields in the body.
```json
{
  "isCompleted": true
}
```
