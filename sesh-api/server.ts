// src/server.ts
import express from 'express';
import mysql from 'mysql2/promise';
import bcrypt from 'bcrypt';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const dbPool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

const app = express();
const port = 3001; // Your API will run on a different port than React

// --- Middleware ---
// Enable CORS (Cross-Origin Resource Sharing) so your React app can call the API
app.use(cors());
// Parse incoming JSON request bodies
app.use(express.json());

// --- MySQL Database Connection ---
// NEVER hardcode credentials. Use environment variables (.env file) in a real app.
const dbPool = mysql.createPool({
    host: 'your_db_host', // e.g., 'localhost' or an IP
    user: 'your_db_user',
    password: 'your_db_password',
    database: 'sesh_db', // The database you created
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// --- API Endpoint for Login ---
app.post('/api/auth/login', async (req: Request, res: Response) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required.' });
    }

    try {
        // 1. Find the user in the database
        const [rows]: any = await dbPool.query(
            'SELECT UserID, Username, Password FROM User WHERE Email = ?',
            [email]
        );

        if (rows.length === 0) {
            // User not found. Send a generic error for security.
            return res.status(401).json({ message: 'Invalid email or password.' });
        }

        const user = rows[0];

        // 2. Compare the provided password with the hashed password in the DB
        const isPasswordValid = await bcrypt.compare(password, user.Password);

        if (!isPasswordValid) {
            // Password incorrect. Send a generic error.
            return res.status(401).json({ message: 'Invalid email or password.' });
        }

        // 3. Login is successful!
        // In a real app, you would create a JWT (JSON Web Token) here.
        // For this example, we'll just send a success message.
        console.log(`User ${user.Username} (ID: ${user.UserID}) logged in successfully.`);

        res.status(200).json({
            message: 'Login successful!',
            // token: 'your-generated-jwt-token', // You would send a token back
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

// (You would also add a '/api/auth/register' endpoint for your Create Account screen)

// Start the server
app.listen(port, () => {
    console.log(`Sesh API server running at http://localhost:${port}`);
});