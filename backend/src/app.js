const express = require('express');
require('dotenv').config();
require('./config/db');

const app = express();
app.use(express.json());

const authRoutes = require('./routes/authRoutes');
app.use('/auth', authRoutes);


const authMiddleware = require('./middleware/authMiddleware');
app.get('/protected', authMiddleware, (req, res) => {
  res.json({ message: 'Access granted', user: req.user });
});

app.get('/', (req, res) => {
  res.send('API is running...');
});


// Temporary Check
const requireRoles = require('./middleware/roleGuard');

app.get(
  '/admin-only',
  authMiddleware,
  requireRoles(['hello']),
  (req, res) => {
    res.json({ message: 'Access granted' });
  }
);





const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

const initDB = require('./models/initDB');
initDB();