require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(`${process.env.MONGO}/mydb`)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

const userRoutes = require('./routes/users');
app.use('/api/users', userRoutes);

app.listen(8008, () => {
  console.log(`Server running on port 8008`);
});
