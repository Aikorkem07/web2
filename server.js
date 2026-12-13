const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

function sendFile(res, filePath, contentType, statusCode) {
    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(500, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end('<h1>500 - Server Error</h1>');
            return;
        }
        res.writeHead(statusCode, { 'Content-Type': contentType });
        res.end(data);
    });
}

const server = http.createServer((req, res) => {
    console.log(req.method + ' ' + req.url);

    if (req.url === '/') {
        sendFile(res, path.join(__dirname, 'views', 'index.html'), 'text/html; charset=utf-8', 200);
    } else if (req.url === '/about') {
        sendFile(res, path.join(__dirname, 'views', 'about.html'), 'text/html; charset=utf-8', 200);
    } else if (req.url === '/contact') {
        sendFile(res, path.join(__dirname, 'views', 'contact.html'), 'text/html; charset=utf-8', 200);
    } else if (req.url === '/style.css') {
        sendFile(res, path.join(__dirname, 'public', 'style.css'), 'text/css', 200);
    } else {
        sendFile(res, path.join(__dirname, 'views', '404.html'), 'text/html; charset=utf-8', 404);
    }
});

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
