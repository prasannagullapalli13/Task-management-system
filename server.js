const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/ds');
const authRoutes = require('./routes/authrRoutes');
const taskRoutes = require('./routes/taskRoutes');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Database Connect
connectDB();

// API Endpoints Mapping
app.use('/api/users', authRoutes);
app.use('/api/tasks', taskRoutes);

app.get('/', (req, res) => {
    res.send('Task Manager API is running...');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));