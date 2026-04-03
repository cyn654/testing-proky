const express = require('express');
const axios = require('axios');
const app = express();

// Use Render's assigned port or 3000 locally
const PORT = process.env.PORT || 3000; 

// SET A PASSWORD HERE
const MY_PASSWORD = "TESTINGpassword";

app.get('/', (req, res) => {
    res.send(`
        <h1>Secure Proxy</h1>
        <form action="/proxy" method="get">
            <input type="text" name="url" placeholder="https://example.com" required>
            <input type="password" name="pw" placeholder="Enter Password" required>
            <button type="submit">Go</button>
        </form>
    `);
});

app.get('/proxy', async (req, res) => {
    const { url, pw } = req.query;

    if (pw !== MY_PASSWORD) {
        return res.status(403).send("Unauthorized: Incorrect Password");
    }

    try {
        const response = await axios.get(url, { 
            responseType: 'arraybuffer',
            headers: { 'User-Agent': 'Mozilla/5.0' } 
        });
        res.set('Content-Type', response.headers['content-type']);
        res.send(response.data);
    } catch (error) {
        res.status(500).send("Proxy Error: " + error.message);
    }
});

app.listen(PORT, () => console.log(`Proxy active on port ${PORT}`));