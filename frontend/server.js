const express = require('express');
const path = require('path');
const fs = require('fs');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Resolve static directories
const buildDir = path.join(__dirname, 'build');
const publicDir = path.join(__dirname, 'public');
const hasBuild = fs.existsSync(path.join(buildDir, 'index.html'));

// Serve static files (prefer build/, fallback to public/ in dev)
app.use(express.static(hasBuild ? buildDir : publicDir));

// Serve static assets
app.use('/static', express.static(path.join(__dirname, 'static')));

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
});

// SPA route handler - serve React app for all routes
app.get('*', (req, res) => {
    const indexPath = hasBuild
        ? path.join(buildDir, 'index.html')
        : path.join(publicDir, 'index.html');
    res.sendFile(indexPath);
});

// Error handler
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).json({ error: 'Internal Server Error' });
});

// Start server
const server = app.listen(PORT, () => {
    console.log('========================================');
    console.log('🎨 Frontend Server Started (React)');
    console.log('========================================');
    console.log(`📍 Server running on: http://localhost:${PORT}`);
    console.log(`📦 Serving from: ${hasBuild ? 'build/' : 'public/ (dev fallback)'}`);
    console.log(`� Static files: http://localhost:${PORT}/static/`);
    console.log('');
    console.log('Available routes:');
    console.log('  - http://localhost:' + PORT + '/ (Home)');
    console.log('  - http://localhost:' + PORT + '/learn (Learn)');
    console.log('  - http://localhost:' + PORT + '/classroom (Classroom)');
    console.log('  - http://localhost:' + PORT + '/teacher (Teacher)');
    console.log('  - http://localhost:' + PORT + '/student (Student)');
    console.log('');
    console.log('Press CTRL+C to stop');
    console.log('========================================');
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('SIGTERM received, shutting down gracefully...');
    server.close(() => {
        console.log('Server closed');
        process.exit(0);
    });
});
