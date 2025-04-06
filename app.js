const express = require('express');
const app = express();
const port = 3000;
const cors = require('cors');
require('dotenv').config();
// const fileUpload = require('express-fileupload');
//
// // For File upload
app.use(cors());
// app.use(fileUpload({
//     createParentPath: true
// }));

const db = require('./services/database.js');

const path = require('path');
const ejs = require('ejs');

const adminRouter = require('./routes/admin');

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

const cookieParser = require('cookie-parser');
app.use(cookieParser());

// req.body fix
// must be above the router imports
const bodyParser = require('body-parser');
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use(express.static('public'));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// router imports
const indexRouter = require('./routes/index');
const usersRouter = require('./routes/users');

app.use('/', indexRouter);
app.use('/login', indexRouter);
app.use('/register', usersRouter);
app.use('/user', usersRouter);
app.use('/admin', adminRouter);
//app.use('/edit-profile', usersRouter);

app.get('/', (req, res) => {
    res.send('Hello Planet!');
});

app.listen(port, () => {
    console.log(`Server läuft auf http://localhost:${port}`);
});


