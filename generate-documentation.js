// PDF Documentation Generator for Todos App
const fs = require('fs');
const path = require('path');

// This script will create a comprehensive documentation file
// that can be converted to PDF using various tools

const documentation = `
# 📋 Todos App - Complete Code Documentation
## A Friendly Guide to Understanding Your Todo Application

---

## 🎯 What This App Does
Your todos app is a full-stack web application that lets users:
- ✅ Add new todo items
- ✅ Mark todos as complete/incomplete
- ✅ Delete todos
- ✅ View all todos in a beautiful interface
- 💾 Save everything to a MongoDB database

---

## 🏗️ Project Structure Overview

\`\`\`
todos-app/
├── 📁 models/          # Database models
│   └── todo.js         # Todo data structure
├── 📁 public/          # Static files
│   └── index.html      # Main HTML template
├── 📁 src/             # React frontend code
│   ├── App.js          # Main React component
│   ├── App.css         # Styling for the app
│   ├── index.js        # React app entry point
│   └── index.css       # Global styles
├── server.js           # Express backend server
├── package.json        # Project dependencies
└── README.md           # Project information
\`\`\`

---

## 🔧 Backend Files Explained

### 📄 server.js - The Brain of Your App
**What it does:** This is your Express server that handles all the backend logic.

**Key Sections:**

#### 1. 📦 Imports and Setup
\`\`\`javascript
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const Todo = require('./models/todo');
\`\`\`
**Friendly Explanation:** 
- \`express\` - Creates your web server
- \`mongoose\` - Connects to MongoDB database
- \`cors\` - Allows your frontend to talk to backend
- \`path\` - Helps with file paths
- \`Todo\` - Your database model (we'll see this later)

#### 2. 🌐 Middleware Setup
\`\`\`javascript
app.use(cors());
app.use(express.json());
\`\`\`
**Friendly Explanation:**
- \`cors()\` - "Hey browser, it's okay for the frontend to request data from the backend"
- \`express.json()\` - "Convert incoming JSON data into JavaScript objects"

#### 3. 🗄️ Database Connection
\`\`\`javascript
const dbURI = 'mongodb+srv://lms_user:J%40G%40deesh111@cluster0.d3rvb.mongodb.net/todosDB?retryWrites=true&w=majority&appName=Cluster0';
mongoose.connect(dbURI)
    .then(() => console.log('>>> MongoDB connection established successfully <<<'))
    .catch(err => console.error('!!! MongoDB connection error:', err));
\`\`\`
**Friendly Explanation:**
- This connects your app to MongoDB Atlas (cloud database)
- The password has \`%40\` instead of \`@\` because URLs need special encoding
- If connection works: shows success message
- If connection fails: shows error message

#### 4. 🛣️ API Routes (The Magic Happens Here!)

**GET /api/todos - Fetch All Todos**
\`\`\`javascript
app.get('/api/todos', async (req, res) => {
    const todos = await Todo.find().sort({ timestamp: -1 });
    res.json(todos);
});
\`\`\`
**Friendly Explanation:**
- When frontend asks "show me all todos"
- \`Todo.find()\` - Gets all todos from database
- \`.sort({ timestamp: -1 })\` - Shows newest todos first
- \`res.json(todos)\` - Sends todos back to frontend

**POST /api/todos/new - Create New Todo**
\`\`\`javascript
app.post('/api/todos/new', async (req, res) => {
    const newTodo = new Todo({
        title: req.body.title
    });
    await newTodo.save();
    res.status(201).json(newTodo);
});
\`\`\`
**Friendly Explanation:**
- When user clicks "Add Task" button
- \`req.body.title\` - Gets the text user typed
- \`new Todo({...})\` - Creates new todo object
- \`newTodo.save()\` - Saves to database
- \`res.status(201)\` - "Success! I created it!"

**DELETE /api/todos/delete/:id - Delete Todo**
\`\`\`javascript
app.delete('/api/todos/delete/:id', async (req, res) => {
    const result = await Todo.findByIdAndDelete(req.params.id);
    res.json(result);
});
\`\`\`
**Friendly Explanation:**
- When user clicks "x" button to delete
- \`req.params.id\` - Gets the ID of todo to delete
- \`findByIdAndDelete()\` - Finds and removes from database
- Sends back confirmation

**GET /api/todos/toggle/:id - Toggle Complete Status**
\`\`\`javascript
app.get('/api/todos/toggle/:id', async (req, res) => {
    const todo = await Todo.findById(req.params.id);
    if (!todo) {
        return res.status(404).json({ msg: 'Todo not found' });
    }
    todo.completed = !todo.completed;
    await todo.save();
    res.json(todo);
});
\`\`\`
**Friendly Explanation:**
- When user clicks on a todo to mark complete/incomplete
- \`findById()\` - Finds the specific todo
- \`!todo.completed\` - Flips true to false or false to true
- \`todo.save()\` - Updates the database
- If todo doesn't exist: shows "not found" error

---

## 🎨 Frontend Files Explained

### 📄 src/App.js - The User Interface
**What it does:** This is your React component that creates the user interface.

#### 1. 📦 Imports and Setup
\`\`\`javascript
import { useState, useEffect } from 'react';
import './App.css';

const API_BASE = "/api";
\`\`\`
**Friendly Explanation:**
- \`useState\` - Manages data that can change (like todo list)
- \`useEffect\` - Runs code when component loads
- \`API_BASE\` - Base URL for backend requests

#### 2. 📊 State Management
\`\`\`javascript
const [todos, setTodos] = useState([]);
const [newTodo, setNewTodo] = useState("");
\`\`\`
**Friendly Explanation:**
- \`todos\` - Array of all todo items
- \`setTodos\` - Function to update the todos array
- \`newTodo\` - Text user is typing in input field
- \`setNewTodo\` - Function to update the input text

#### 3. 🔄 Loading Todos on App Start
\`\`\`javascript
useEffect(() => {
    GetTodos();
}, []);
\`\`\`
**Friendly Explanation:**
- Runs when app first loads
- Calls \`GetTodos()\` to fetch todos from database
- Empty array \`[]\` means "run only once"

#### 4. 📥 GetTodos Function
\`\`\`javascript
const GetTodos = () => {
    fetch(API_BASE + '/todos')
      .then(res => res.json())
      .then(data => setTodos(data))
      .catch(err => console.error("Error: ", err));
}
\`\`\`
**Friendly Explanation:**
- \`fetch()\` - Makes HTTP request to backend
- \`.then(res => res.json())\` - Converts response to JavaScript
- \`.then(data => setTodos(data))\` - Updates todos state
- \`.catch()\` - Handles any errors

#### 5. ➕ Add Todo Function
\`\`\`javascript
const addTodo = async () => {
    if (!newTodo.trim()) return;

    const data = await fetch(API_BASE + "/todos/new", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTodo })
    }).then(res => res.json());

    setTodos([...todos, data]);
    setNewTodo("");
}
\`\`\`
**Friendly Explanation:**
- \`if (!newTodo.trim()) return;\` - Don't add empty todos
- \`method: "POST"\` - Tells backend "I want to create something"
- \`JSON.stringify({ title: newTodo })\` - Sends todo text to backend
- \`setTodos([...todos, data])\` - Adds new todo to existing list
- \`setNewTodo("")\` - Clears the input field

#### 6. 🗑️ Delete Todo Function
\`\`\`javascript
const deleteTodo = async id => {
    await fetch(API_BASE + '/todos/delete/' + id, { method: "DELETE" });
    setTodos(todos.filter(todo => todo._id !== id));
}
\`\`\`
**Friendly Explanation:**
- \`method: "DELETE"\` - Tells backend "remove this todo"
- \`todos.filter()\` - Creates new array without the deleted todo
- \`todo._id !== id\` - Keeps todos that don't match the deleted ID

#### 7. ✅ Toggle Complete Function
\`\`\`javascript
const toggleComplete = async id => {
    const data = await fetch(API_BASE + '/todos/toggle/' + id).then(res => res.json());
    setTodos(todos.map(todo => {
      if (todo._id === data._id) {
        todo.completed = data.completed;
      }
      return todo;
    }));
}
\`\`\`
**Friendly Explanation:**
- Calls backend to toggle complete status
- \`todos.map()\` - Updates the specific todo in the list
- Finds todo by ID and updates its completed status

#### 8. 🎨 User Interface (JSX)
\`\`\`javascript
return (
    <div className="App">
      <h1>Hello from Anantapur!</h1>
      <h4>Your To-Do List ({new Date().toLocaleDateString()})</h4>
      <div className="add-todo-form">
        <input 
          type="text" 
          className="todo-input"
          onChange={e => setNewTodo(e.target.value)} 
          value={newTodo} 
          placeholder="Enter a new task..."
        />
        <button className="add-btn" onClick={addTodo}>Add Task</button>
      </div>
      <div className="todos">
        {todos.map(todo => (
          <div className={"todo" + (todo.completed ? " is-complete" : "")} key={todo._id}>
            <div className="text" onClick={() => toggleComplete(todo._id)}>{todo.title}</div>
            <button className="delete-todo" onClick={() => deleteTodo(todo._id)}>x</button>
          </div>
        ))}
      </div>
    </div>
);
\`\`\`
**Friendly Explanation:**
- \`<h1>Hello from Anantapur!</h1>\` - Welcome message
- \`<input>\` - Text field for typing new todos
- \`onChange={e => setNewTodo(e.target.value)}\` - Updates state as user types
- \`onClick={addTodo}\` - Calls add function when button clicked
- \`{todos.map()}\` - Creates a div for each todo
- \`onClick={() => toggleComplete(todo._id)}\` - Toggles complete when clicked
- \`onClick={() => deleteTodo(todo._id)}\` - Deletes when X clicked

---

## 🗄️ Database Model Explained

### 📄 models/todo.js - Data Structure
\`\`\`javascript
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const TodoSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    completed: {
        type: Boolean,
        default: false
    },
    timestamp: {
        type: Date,
        default: Date.now
    }
});

const Todo = mongoose.model("Todo", TodoSchema);
module.exports = Todo;
\`\`\`
**Friendly Explanation:**
- \`title\` - The text of the todo (required field)
- \`completed\` - Whether todo is done (starts as false)
- \`timestamp\` - When todo was created (automatic)
- \`mongoose.model()\` - Creates the database model
- \`module.exports\` - Makes it available to other files

---

## 🎨 Styling Files Explained

### 📄 src/App.css - Beautiful Styling
**What it does:** Makes your app look professional and user-friendly.

**Key Styles:**
- \`.App\` - Main container with white background and shadow
- \`.add-todo-form\` - Flexbox layout for input and button
- \`.todo-input\` - Styled text input field
- \`.add-btn\` - Blue button with hover effects
- \`.todo\` - Individual todo item styling
- \`.is-complete\` - Strikethrough for completed todos
- \`.delete-todo\` - Red delete button

### 📄 src/index.css - Global Styles
**What it does:** Sets up basic styling for the entire app.
- Font family setup
- Code font for any code elements
- Smooth font rendering

---

## 📦 Configuration Files

### 📄 package.json - Project Dependencies
**What it does:** Lists all the packages your app needs to run.

**Key Dependencies:**
- \`react\` & \`react-dom\` - Frontend framework
- \`express\` - Backend server
- \`mongoose\` - Database connection
- \`cors\` - Cross-origin requests
- \`nodemon\` - Auto-restart server during development
- \`concurrently\` - Run frontend and backend together

**Scripts:**
- \`npm start\` - Start React frontend
- \`npm run server\` - Start Express backend
- \`npm run dev\` - Start both frontend and backend

### 📄 public/index.html - HTML Template
**What it does:** The main HTML file that loads your React app.
- Basic HTML structure
- Meta tags for mobile compatibility
- \`<div id="root"></div>\` - Where React app gets mounted

---

## 🚀 How Everything Works Together

1. **User opens browser** → React app loads from \`public/index.html\`
2. **App starts** → \`useEffect\` calls \`GetTodos()\`
3. **GetTodos()** → Makes request to \`/api/todos\`
4. **Backend receives request** → \`server.js\` handles it
5. **Database query** → \`Todo.find()\` gets all todos
6. **Response sent back** → Frontend receives todos
7. **UI updates** → Todos appear on screen
8. **User adds todo** → \`addTodo()\` function called
9. **POST request** → Backend creates new todo in database
10. **UI updates** → New todo appears in list

---

## 🛠️ How to Run Your App

1. **Install dependencies:**
   \`\`\`bash
   npm install
   \`\`\`

2. **Start the backend server:**
   \`\`\`bash
   npm run server
   \`\`\`

3. **Start the frontend (in new terminal):**
   \`\`\`bash
   npm start
   \`\`\`

4. **Or run both together:**
   \`\`\`bash
   npm run dev
   \`\`\`

---

## 🎯 Key Concepts You've Learned

- **Full-Stack Development** - Frontend (React) + Backend (Express) + Database (MongoDB)
- **REST API** - Standard way to communicate between frontend and backend
- **State Management** - How React keeps track of changing data
- **Database Models** - How to structure data in MongoDB
- **HTTP Methods** - GET (read), POST (create), DELETE (remove)
- **Async/Await** - Handling operations that take time (like database calls)

---

## 🎉 Congratulations!

You now have a complete understanding of your todos app! This is a real, working web application that demonstrates many important programming concepts. You can use this knowledge to build even more amazing applications!

---

*Generated with ❤️ for learning and understanding*
`;

// Write the documentation to a file
fs.writeFileSync('todos-app/TODOS_APP_DOCUMENTATION.md', documentation);

console.log('📋 Documentation generated successfully!');
console.log('📄 File created: TODOS_APP_DOCUMENTATION.md');
console.log('🔄 You can now convert this to PDF using any markdown-to-PDF converter');
