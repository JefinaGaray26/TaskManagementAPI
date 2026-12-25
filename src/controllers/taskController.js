
const { db } = require('../config/db');

// CREATE TASK
exports.createTask = async (req, res) => {
    try {
        const {
            title,
            description,
            status,
            priority,
            due_date
        } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Task title is required.'
            });
        }

        const validStatuses = ['Pending', 'In Progress', 'Completed'];
        const validPriorities = ['Low', 'Medium', 'High'];

        if (status && !validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid task status.'
            });
        }

        if (priority && !validPriorities.includes(priority)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid task priority.'
            });
        }

        const [result] = await db.execute(
            `INSERT INTO tasks
            (title, description, status, priority, due_date)
            VALUES (?, ?, ?, ?, ?)`,
            [
                title.trim(),
                description || null,
                status || 'Pending',
                priority || 'Medium',
                due_date || null
            ]
        );

        res.status(201).json({
            success: true,
            message: 'Task created successfully!',
            taskId: result.insertId
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to create task.',
            error: error.message
        });
    }
};


// READ ALL TASKS
exports.getAllTasks = async (req, res) => {
    try {
        const [tasks] = await db.execute(
            'SELECT * FROM tasks ORDER BY id DESC'
        );

        res.status(200).json({
            success: true,
            count: tasks.length,
            data: tasks
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to retrieve tasks.',
            error: error.message
        });
    }
};


// READ ONE TASK
exports.getTaskById = async (req, res) => {
    try {
        const [tasks] = await db.execute(
            'SELECT * FROM tasks WHERE id = ?',
            [req.params.id]
        );

        if (tasks.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Task not found.'
            });
        }

        res.status(200).json({
            success: true,
            data: tasks[0]
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to retrieve task.',
            error: error.message
        });
    }
};


// UPDATE TASK
exports.updateTask = async (req, res) => {
    try {
        const { title, description, status, priority, due_date } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Task title is required.'
            });
        }

        const validStatuses = ['Pending', 'In Progress', 'Completed'];
        const validPriorities = ['Low', 'Medium', 'High'];

        if (status && !validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid task status.'
            });
        }

        if (priority && !validPriorities.includes(priority)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid task priority.'
            });
        }

        const [result] = await db.execute(
            `UPDATE tasks
             SET title = ?, description = ?, status = ?,
                 priority = ?, due_date = ?
             WHERE id = ?`,
            [
                title.trim(),
                description || null,
                status || 'Pending',
                priority || 'Medium',
                due_date || null,
                req.params.id
            ]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Task not found.'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Task updated successfully!'
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to update task.',
            error: error.message
        });
    }
};


// DELETE TASK
exports.deleteTask = async (req, res) => {
    try {
        const [result] = await db.execute(
            'DELETE FROM tasks WHERE id = ?',
            [req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Task not found.'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Task deleted successfully!'
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to delete task.',
            error: error.message
        });
    }
};
