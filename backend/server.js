const express = require('express');
const app = express();
const cors = require('cors');

app.use(cors());
app.use(express.json());

// Test endpoints
app.get('/health', (req, res) => {
    res.json({ status: 'OK', message: 'Server is running' });
});

app.post('/api/auth/register', (req, res) => {
    console.log('Register request:', req.body);
    res.json({ 
        success: true, 
        message: 'User registered successfully',
        user: req.body
    });
});

app.post('/api/auth/login', (req, res) => {
    console.log('Login request:', req.body);
    res.json({ 
        success: true, 
        message: 'Login successful',
        token: 'test-jwt-token-123',
        user: { id: '1', email: req.body.email, role: 'admin' }
    });
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Minimal server running on port ${PORT}`);
    console.log(`Test endpoints:`);
    console.log(`  GET  http://localhost:${PORT}/health`);
    console.log(`  POST http://localhost:${PORT}/api/auth/register`);
    console.log(`  POST http://localhost:${PORT}/api/auth/login`);
});