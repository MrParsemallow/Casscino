const express = require('express');
const app = express();
const port = 3000;
const cors = require('cors');
require('dotenv').config();
const ws = require('./services/websocket')

app.use(cors());


const db = require('./services/database.js');

const path = require('path');
const ejs = require('ejs');



app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

const cookieParser = require('cookie-parser');
app.use(cookieParser());


const bodyParser = require('body-parser');
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use(express.static('public'));


// router imports
const indexRouter = require('./routes/index');
const adminRouter = require('./routes/admin');
const usersRouter = require('./routes/users');
const gamesRouter = require('./routes/games');

app.use('/', indexRouter);
app.use('/login', indexRouter);
app.use('/register', usersRouter);
app.use('/user', usersRouter);
app.use('/admin', adminRouter);
app.use('/games',gamesRouter)
app.use('/chat', indexRouter)

app.use((req, res) => {
    res.status(404).render('shared/errorpage', { error: '404' });
});

app.listen(port, () => {
    console.log(`Server runs on http://localhost:${port}`);
});

function errorHandler(err, req, res, next) {
    res.render('shared/errorpage', { error: err });
}
app.use(errorHandler)
