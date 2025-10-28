import express from 'express';
import { fileURLToPath } from 'url';
import path, { dirname } from 'path';
import dotenv from 'dotenv';
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
app.use(express.static(__dirname + '/public/'));

app.get('/', (_, res) => {
    res.sendFile(path.join(__dirname, 'view', 'index.html'));
});

app.get('/login', (_, res) => {
    res.sendFile(path.join(__dirname, 'view', 'login.html'));
});

app.get('/register', (_, res) => {
    res.sendFile(path.join(__dirname, 'view', 'register.html'));
});

app.get('/404', (_, res) => {
    res.status(404).sendFile(path.join(__dirname, 'view', '404.html'));
});

// 404 Fallback
app.use((_, res) => res.redirect('/404'));

const PORT = process.env.SITE_PORT || 5500;
const HOST = process.env.SITE_HOST || 'localhost';

app.listen(PORT, HOST, () => {
    console.warn(`Site server is running in port ${PORT}...`);
});
