
require('dotenv').config();
const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;
app.use(express.json());

// TODOS 
let todos = [
    { id: 1, task: 'Learn Node.js', completed: false },
    { id: 2, task: 'Build CRUD API', completed: false }
];

// GET ALL TODOS - READ
app.get('/todos', (req, res) => {
    res.status(200).json(todos);
});

// GET ACTIVE TODOS
app.get('/todos/active', (req, res) => {
    const active = todos.filter((t) => !t.completed);

    res.status(200).json(active);
});


// GET SINGLE TODO - READ
app.get('/todos/:id', (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            error: 'Invalid Todo ID'
        });
    }

    const todo = todos.find((t) => t.id === id);

    if (!todo) {
        return res.status(404).json({
            error: 'Todo not found'
        });
    }

    res.status(200).json(todo);
});


// POST NEW TODO - CREATE
app.post('/todos', (req, res) => {

    if (
        typeof req.body.task !== 'string' ||
        !req.body.task.trim()
    ) {
        return res.status(400).json({
            error: 'Task field is required'
        });
    }

    if (
        req.body.completed !== undefined &&
        typeof req.body.completed !== 'boolean'
    ) {
        return res.status(400).json({
            error: 'Completed must be true or false'
        });
    }

    const newId = todos.length > 0
        ? Math.max(...todos.map((t) => t.id)) + 1
        : 1;

    const newTodo = {
        id: newId,
        task: req.body.task.trim(),
        completed: req.body.completed ?? false
    };

    todos.push(newTodo);

    res.status(201).json(newTodo);
});


app.patch('/todos/:id', (req, res) => {

    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            error: 'Invalid Todo ID'
        });
    }

    const todo = todos.find((t) => t.id === id);

    if (!todo) {
        return res.status(404).json({
            message: 'Todo not found'
        });
    }

    const hasTask = Object.hasOwn(req.body, 'task');
    const hasCompleted = Object.hasOwn(req.body, 'completed');

    if (!hasTask && !hasCompleted) {
        return res.status(400).json({
            error: 'Provide a field to update'
        });
    }

    if (
        hasTask &&
        (typeof req.body.task !== 'string' ||
        !req.body.task.trim())
    ) {
        return res.status(400).json({
            error: 'Task must be a non-empty string'
        });
    }

    if (
        hasCompleted &&
        typeof req.body.completed !== 'boolean'
    ) {
        return res.status(400).json({
            error: 'Completed must be true or false'
        });
    }

    if (hasTask) {
        todo.task = req.body.task.trim();
    }

    if (hasCompleted) {
        todo.completed = req.body.completed;
    }

    res.status(200).json(todo);
});


// DELETE TODO - REMOVE
app.delete('/todos/:id', (req, res) => {

    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            error: 'Invalid Todo ID'
        });
    }

    const initialLength = todos.length;

    todos = todos.filter((t) => t.id !== id);

    if (todos.length === initialLength) {
        return res.status(404).json({
            message: 'Todo not found'
        });
    }

    res.status(200).json({
        message: 'Todo deleted successfully'
    });
});


app.use((err, req, res, next) => {
    console.error(err);

    res.status(500).json({
        error: 'Server error'
    });
});


app.listen(PORT, () => {
    console.log(`APP is listening on Port ${PORT}`);
});









