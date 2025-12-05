const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static('public'));

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

app.post('/book', (req, res) => {
    const booking = req.body;
    const filePath = __dirname + '/database/bookings.json';
    let bookings = [];

    if (fs.existsSync(filePath)) {
        bookings = JSON.parse(fs.readFileSync(filePath));
    }

    bookings.push(booking);
    fs.writeFileSync(filePath, JSON.stringify(bookings, null, 2));
    res.json({ msg: 'Boeking succesvol ontvangen!' });

    console.log(`Nieuwe boeking: ${booking.name}, ${booking.email}, ${booking.flight}`);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
