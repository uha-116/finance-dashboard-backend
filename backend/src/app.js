const express = require('express');
require('dotenv').config();
require('./config/db');

const app = express();
app.use(express.json());

const authRoutes = require('./routes/authRoutes');
app.use('/auth', authRoutes);

const userRoutes = require('./routes/userRoutes');
app.use('/users', userRoutes);


app.get('/', (req, res) => {
  res.send('API is running...');
});

const initDB = require('./models/initDB');
initDB();

const recordRoutes = require('./routes/recordRoutes');
app.use('/records', recordRoutes);

const dashboardRoutes = require('./routes/dashboardRoutes');
app.use('/dashboard', dashboardRoutes);

// Global error handler
const errorHandler = require('./middleware/errorHandler');
app.use(errorHandler);


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


