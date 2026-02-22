require('dotenv').config();

const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <title>My Node Server</title>
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }

                body {
                    height: 100vh;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    font-family: Arial, sans-serif;
                    background: url('https://images.unsplash.com/photo-1504208434309-cb69f4fe52b0') no-repeat center center/cover;
                }

                .card {
                    background: rgba(255, 255, 255, 0.9);
                    padding: 60px;
                    border-radius: 20px;
                    box-shadow: 0 15px 35px rgba(0,0,0,0.3);
                    text-align: center;
                    max-width: 400px;
                    margin: 40px;
                }

                h1 {
                    color: #333;
                    margin-bottom: 15px;
                    font-size: 32px;
                }

                p {
                    color: #555;
                    font-size: 18px;
                    margin-bottom: 20px;
                }

                .icon {
                    font-size: 60px;
                }
            </style>
        </head>
        <body>
            <div class="card">
                <h1>Hello👋</h1>
                <p>This is my Node.js server</p>
                <div class="icon">🦋</div>
            </div>
        </body>
        </html>
    `);
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));