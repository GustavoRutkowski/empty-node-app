import app from './app.js';
import dotenv from 'dotenv';
dotenv.config();

// Routes...

app.get('/', (_, res) => {3
    res.status(200).json({ message: 'Hello, world!' });
});

// 404 Fallback
app.use((_, res) => {
    res.status(404).json({
        status: 404,
        success: false,
        message: 'not found'
    });
});

const PORT = process.env.API_PORT || 3333;
const HOST = process.env.API_HOST || 'localhost';

app.listen(PORT, HOST, () => {
    console.warn(`API Server running in port ${PORT}...`)
});
