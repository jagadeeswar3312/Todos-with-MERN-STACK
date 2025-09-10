// =================================================================
//                 THE COMPLETE server.js FILE
// =================================================================

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

// Import the Todo model
const Todo = require('./models/todo');

const app = express();
const PORT = process.env.PORT || 5000;

// --- MIDDLEWARE ---
// This allows your frontend and backend to communicate
app.use(cors());
// This allows the server to understand JSON data sent in requests
app.use(express.json());


// --- DATABASE CONNECTION ---
// This is the most important section.
// Replace the placeholder text with your actual, full connection string from the MongoDB Atlas website.

// An example of a real connection string looks like this:
// 'mongodb+srv://Ims_user:YourNewPassword@cluster0.abcde.mongodb.net/todosDB?retryWrites=true&w=majority'
const dbURI = process.env.MONGODB_URI || 'mongodb+srv://lms_user:J%40G%40deesh111@cluster0.d3rvb.mongodb.net/todosDB?retryWrites=true&w=majority&appName=Cluster0';
mongoose.connect(dbURI)
    .then(() => console.log('>>> MongoDB connection established successfully <<<'))
    .catch(err => console.error('!!! MongoDB connection error:', err));


// --- API ROUTES ---
// This is the "brain" of your backend. It defines what happens when the frontend makes a request.

// GET: Fetches all to-do items from the database
app.get('/api/todos', async (req, res) => {
    const todos = await Todo.find().sort({ timestamp: -1 });
    res.json(todos);
});

// POST: Creates a new to-do item
app.post('/api/todos/new', async (req, res) => {
    const newTodo = new Todo({
        title: req.body.title
    });
    await newTodo.save();
    res.status(201).json(newTodo);
});

// DELETE: Deletes a to-do item by its ID
app.delete('/api/todos/delete/:id', async (req, res) => {
    const result = await Todo.findByIdAndDelete(req.params.id);
    res.json(result);
});

// GET (for toggling): Finds a to-do by ID and flips its 'completed' status
app.get('/api/todos/toggle/:id', async (req, res) => {
    const todo = await Todo.findById(req.params.id);
    if (!todo) {
        return res.status(404).json({ msg: 'Todo not found' });
    }
    todo.completed = !todo.completed;
    await todo.save();
    res.json(todo);
});


// --- PRODUCTION SETUP ---
// This part is for when you deploy your app to the internet.
// It tells the Node server to also serve the React frontend files.
if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, 'build')));

    app.get('*', function (req, res) {
        res.sendFile(path.join(__dirname, 'build', 'index.html'));
    });
}

// --- START THE SERVER ---
app.listen(PORT, () => console.log(`Server is listening on port ${PORT}`));
