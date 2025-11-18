// src/server.ts
import express, { Request, Response } from 'express';
import mysql from 'mysql2/promise';
import bcrypt from 'bcrypt';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

// --- Middleware ---
app.use(cors());
app.use(express.json());

// --- MySQL Database Connection ---
const dbPool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// --- API Endpoint for Registration ---
app.post('/api/auth/register', async (req: Request, res: Response) => {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json({ message: 'Username, email, and password are required.' });
    }

    try {
        // 1. Check if user already exists
        const [existingUsers]: any = await dbPool.query(
            'SELECT UserID FROM User WHERE Email = ? OR Username = ?',
            [email, username]
        );

        if (existingUsers.length > 0) {
            return res.status(409).json({ message: 'User with this email or username already exists.' });
        }

        // 2. Hash the password
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        // 3. Insert the new user into the database
        const [result]: any = await dbPool.query(
            'INSERT INTO User (Username, Email, Password) VALUES (?, ?, ?)',
            [username, email, hashedPassword]
        );

        console.log(`New user ${username} (ID: ${result.insertId}) registered successfully.`);

        res.status(201).json({
            message: 'Registration successful!',
            user: {
                userId: result.insertId,
                username: username,
            }
        });

    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ message: 'An internal server error occurred.' });
    }
});

// --- API Endpoint for Login ---
app.post('/api/auth/login', async (req: Request, res: Response) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required.' });
    }

    try {
        const [rows]: any = await dbPool.query(
            'SELECT UserID, Username, Password FROM User WHERE Email = ?',
            [email]
        );

        if (rows.length === 0) {
            return res.status(401).json({ message: 'Invalid email or password.' });
        }

        const user = rows[0];
        const isPasswordValid = await bcrypt.compare(password, user.Password);

        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Invalid email or password.' });
        }

        console.log(`User ${user.Username} (ID: ${user.UserID}) logged in successfully.`);

        res.status(200).json({
            message: 'Login successful!',
            user: {
                userId: user.UserID,
                username: user.Username,
            }
        });

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'An internal server error occurred.' });
    }
});

// Start the server
app.listen(port, () => {
    console.log(`Sesh API server running at http://localhost:${port}`);
});