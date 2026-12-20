const express = require('express');
const path = require('node:path');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public'), {
    index: false
}));

app.get('/', (req, res) => {
    res.send('Student Clubs and Attendance');
});

module.exports = app;