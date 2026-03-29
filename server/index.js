const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config({ path: __dirname + '/.env' });

const User = require('./models/User');
const Harvest = require('./models/Harvest');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: '*', credentials: true }));
app.use(express.json());

// Request logging & Manual CORS headers
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
    if (req.method === 'OPTIONS') return res.sendStatus(200); // Quick preflight success
    next();
});

// Database Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ MongoDB Connected: Sea Farming DB'))
    .catch(err => console.error('❌ MongoDB Connection Error:', err));

// --- API Routes ---

// --- OTP Store (In-memory for demo) ---
const otps = {}; 

// 1. Check/Heartbeat
app.get('/api/status', (req, res) => {
    res.json({ message: "Aqua Hub API is live!" });
});

app.get('/api/test', (req, res) => {
    res.json({ success: true, message: "Backend Connected!" });
});

// 2. Auth: Sign In
app.post('/api/auth/signin', async (req, res) => {
    try {
        const { mobile, password } = req.body;
        const user = await User.findOne({ mobile });
        if (!user) return res.status(404).json({ success: false, message: "User not found!" });
        if (user.password !== password) return res.status(401).json({ success: false, message: "Invalid credentials!" });
        res.json({ success: true, user });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// 3. Auth: Sign Up
app.post('/api/auth/signup', async (req, res) => {
    try {
        const { mobile, password, name, role, org, loc } = req.body;
        const existingUser = await User.findOne({ mobile });
        if (existingUser) return res.status(400).json({ success: false, message: "Mobile already registered!" });
        const newUser = new User({ mobile, password, name, role, organization: org, location: loc });
        await newUser.save();
        res.json({ success: true, user: newUser });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// 4. Send OTP
app.post('/api/auth/send-otp', async (req, res) => {
    try {
        const { mobile } = req.body;
        const otp = Math.floor(1000 + Math.random() * 9000).toString();
        otps[mobile] = otp;

        console.log(`[OTP] Mobile: ${mobile}, Code: ${otp}`);

        // If SMS_KEY is provided in .env, send real SMS via Fast2SMS
        if (process.env.SMS_KEY) {
            try {
                // Real Fast2SMS URL
                const url = `https://www.fast2sms.com/dev/bulkV2?authorization=${process.env.SMS_KEY}&route=otp&variables_values=${otp}&numbers=${mobile}`;
                await fetch(url);
                return res.json({ success: true, message: "OTP Sent successfully!" });
            } catch (smsErr) {
                console.error("SMS Gateway Error:", smsErr);
            }
        }

        // Fallback for Demo
        res.json({ 
            success: true, 
            message: "Demo Mode: OTP Generated!", 
            otp: otp // Return OTP so frontend can display it for testing
        });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// 5. Verify OTP
app.post('/api/auth/verify-otp', (req, res) => {
    const { mobile, otp } = req.body;
    if (otps[mobile] === otp) {
        delete otps[mobile]; // Use once
        res.json({ success: true });
    } else {
        res.status(400).json({ success: false, message: "Invalid OTP!" });
    }
});

// 6. Reset Password
app.post('/api/auth/reset-password', async (req, res) => {
    try {
        const { mobile, newPassword } = req.body;
        const user = await User.findOne({ mobile });
        if (!user) return res.status(404).json({ success: false, message: "User not found!" });
        
        user.password = newPassword;
        await user.save();
        res.json({ success: true, message: "Password updated successfully!", user: { _id: user._id, name: user.name, mobile: user.mobile, role: user.role, organization: user.organization, location: user.location } });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// 7. Harvest: Get History
app.get('/api/harvest/:userId', async (req, res) => {
    try {
        const logs = await Harvest.find({ userId: req.params.userId }).sort({ createdAt: -1 });
        res.json({ success: true, history: logs });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// 8. Harvest: Add entry
app.post('/api/harvest', async (req, res) => {
    try {
        const log = new Harvest(req.body);
        await log.save();
        res.json({ success: true, log });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

app.listen(PORT, '0.0.0.0', () => console.log(`🚀 Server running on http://127.0.0.1:${PORT}`));
