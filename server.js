const express = require('express');
const connectDB = require('./db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// --- CORRECTED CORS CONFIGURATION ---
// Replace the URL below with your actual deployed Vercel URL
const allowedOrigins = ['https://your-project-name.vercel.app']; 

app.use(cors({
  origin: function (origin, callback) {
    // allow requests with no origin (like mobile apps or curl requests)
    if (!origin || allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));

// Middleware
app.use(express.json());

connectDB();

// Models
const Extinguisher = require('./models/Extinguisher');
const User = require('./models/User');
const Inspection = require('./models/Inspection');
const Maintenance = require('./models/Maintenance');

// --- ROUTES ---

// 1. Extinguisher Management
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

app.get('/api/extinguishers/:id', async (req, res) => {
  try {
    const item = await Extinguisher.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Not found" });
    res.json(item);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/api/extinguishers/:id', async (req, res) => {
  try {
    const updated = await Extinguisher.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/api/extinguishers/:id', async (req, res) => {
  try {
    await Extinguisher.findByIdAndDelete(req.params.id);
    res.json({ message: "Extinguisher removed" });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// 2. User Auth
app.post('/api/users/register', async (req, res) => {
  try {
    const { firstName, lastName, email, password, role } = req.body;
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    
    const newUser = new User({ 
        firstName, lastName, email, 
        password: hashedPassword, 
        role: role || 'User' 
    });
    
    await newUser.save();
    res.status(201).json({ message: "User registered successfully" });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/users/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) 
      return res.status(400).json({ message: "Invalid credentials" });
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token, role: user.role });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// 3. Maintenance & Reporting
app.post('/api/inspections', async (req, res) => {
  try {
    const newInspection = new Inspection(req.body);
    await newInspection.save();
    res.status(201).json({ message: "Inspection scheduled" });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/maintenance', async (req, res) => {
  try {
    const newLog = new Maintenance(req.body);
    await newLog.save();
    res.status(201).json({ message: "Maintenance logged" });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/reports/count', async (req, res) => {
  try {
    const count = await Extinguisher.countDocuments();
    res.json({ totalExtinguishers: count });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));