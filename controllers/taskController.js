const Task = require('../models/task');

exports.createTask = async (req, res) => {
    try {
        const { title, description, priority, dueDate } = req.body;
        if (!title || !description || !dueDate) return res.status(400).json({ message: 'Missing fields' });
        const task = await Task.create({ user: req.user._id, title, description, priority, dueDate });
        res.status(201).json(task);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getTasks = async (req, res) => {
    try {
        const tasks = await Task.find({ user: req.user._id });
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getTaskById = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task || task.user.toString() !== req.user._id.toString()) return res.status(404).json({ message: 'Task not found' });
        res.json(task);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateTask = async (req, res) => {
    try {
        let task = await Task.findById(req.params.id);
        if (!task || task.user.toString() !== req.user._id.toString()) return res.status(404).json({ message: 'Unauthorized' });
        task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(task);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.deleteTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task || task.user.toString() !== req.user._id.toString()) return res.status(404).json({ message: 'Unauthorized' });
        await task.deleteOne();
        res.json({ message: 'Task removed successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};