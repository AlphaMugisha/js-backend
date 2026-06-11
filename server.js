const express = require('express');
const connectDB = require('./db');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Fire Extinguisher Management System API');
});
const Extinguisher = require('./models/Extinguisher'); // Import your model

// This route allows you to add a new extinguisher
app.post('/api/extinguishers', async (req, res) => {
  try {
    const newExtinguisher = new Extinguisher(req.body);
    const savedExtinguisher = await newExtinguisher.save();
    res.status(201).json(savedExtinguisher);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// This route retrieves all extinguishers from the database
app.get('/api/extinguishers', async (req, res) => {
  try {
    const extinguishers = await Extinguisher.find(); // .find() gets everything
    res.status(200).json(extinguishers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
const User = require('./models/User');
const bcrypt = require('bcryptjs');

app.post('/api/users/register', async (req, res) => {
  try {
    const { firstName, lastName, email, password } = req.body;
    
    // Hash the password before saving
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({ firstName, lastName, email, password: hashedPassword });
    await newUser.save();
    
    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});