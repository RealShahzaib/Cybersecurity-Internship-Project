const express = require('express');
const validator = require('validator'); 
const bcrypt = require('bcrypt');       
const jwt = require('jsonwebtoken');    
const helmet = require('helmet');       
const winston = require('winston');     

const app = express();
app.use(express.json()); 
app.use(express.urlencoded({ extended: true })); 


app.use(helmet()); 

const logger = winston.createLogger({
    transports: [
        new winston.transports.Console(),
        new winston.transports.File({ filename: 'security.log' })
    ]
});

// --- WEEK 1: THE VULNERABLE PAGES ---

// Home page with a "Vulnerable" login form
app.get('/', (req, res) => {
    res.send(`
        <h1>User Management System</h1>
        <h3>1. Test XSS:</h3>
        <form action="/profile" method="POST">
            <input name="username" placeholder="Type <script>alert(1)</script>">
            <button>Submit</button>
        </form>
        <h3>2. Test Week 2 (Secure Signup):</h3>
        <p>Use Postman or a script to send Email & Password to /secure-signup</p>
    `);
});

// This route is "broken" on purpose to show XSS
app.post('/profile', (req, res) => {
    const { username } = req.body;
    if (username.includes('<script>')) {
        logger.warn(`ALERT: XSS attempt detected: ${username}`);
    }
    res.send(`<h1>User Profile: ${username}</h1>`); 
});

// --- WEEK 2: THE SECURITY FIXES ---

app.post('/secure-signup', async (req, res) => {
    try {
        let { email, password } = req.body;

        if (!validator.isEmail(email)) {
            logger.error(`Invalid email attempt: ${email}`);
            return res.status(400).json({ error: "That is not a real email!" });
        }

        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        const token = jwt.sign({ email: email }, 'secret-key-123', { expiresIn: '1h' });

        logger.info(`SUCCESS: Secure user created for ${email}`);
        
        res.json({
            message: "User Registered Safely!",
            email: email,
            passwordSavedAs: hashedPassword, 
            yourToken: token
        });

    } catch (error) {
        res.status(500).send("Server Error");
    }
});

app.listen(3000, () => logger.info('Security Lab running on http://localhost:3000'));