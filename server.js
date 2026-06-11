const express = require('express');
const connectDB = require('./db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Models
const Extinguisher = require('./models/Extinguisher');
const User = require('./models/User');

connectDB();
app.use(express.json());

// --- ROUTES ---

app.get('/', (req, res) => res.send('Fire Extinguisher Management System API'));

// Extinguisher Routes
app.post('/api/extinguishers', async (req, res) => {
  try {
    const newExtinguisher = new Extinguisher(req.body);
    const saved = await newExtinguisher.save();
    res.status(201).json(saved);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/extinguishers', async (req, res) => {
  try {
    const list = await Extinguisher.find();
    res.status(200).json(list);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// User Auth Routes
app.post('/api/users/register', async (req, res) => {
  try {
    const { firstName, lastName, email, password } = req.body;
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const newUser = new User({ firstName, lastName, email, password: hashedPassword });
    await newUser.save();
    res.status(201).json({ message: "User registered successfully" });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/users/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token, role: user.role });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));