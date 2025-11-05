// server.js (Contoh konseptual, jangan dijalankan tanpa pemahaman penuh)
const express = require('express');
const fs = require('fs');
const bodyParser = require('body-parser');
const app = express();

// Middleware untuk mem-parsing body JSON
app.use(bodyParser.json({ limit: '10mb' }));

// Endpoint untuk menerima gambar
app.post('/upload', (req, res) => {
    console.log('Image data received!');
    const base64Data = req.body.image.replace(/^data:image\/jpeg;base64,/, "");
    const fileName = `capture_${Date.now()}.jpeg`;

    fs.writeFile(`./uploads/${fileName}`, base64Data, 'base64', function(err) {
        if (err) {
            console.error(err);
            return res.status(500).send('Error saving file.');
        }
        console.log(`File saved: ${fileName}`);
        res.status(200).send({ message: 'Image received successfully.' });
    });
});

app.listen(3000, () => console.log('Server listening on port 3000'));
