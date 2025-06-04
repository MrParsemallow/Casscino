const express = require('express');
const app = express();
const port = 3000;

const path = require('path');
const ejs = require('ejs');
// const db = require('./services/database')
const ws = require('./services/websockets')

app.listen(port, () => {
    console.log(`Server runs on http://localhost:${port}`);
});

// It tells Express to serve static files from the 'public' directory.
// When a request comes in for a static file (like /style/general.css),
// Express will look inside the 'public' folder.
app.use(express.static(path.join(__dirname, 'public')));
//dirname is a global nodeJS variable that returns the absolute path, dirname is the path of the whole file

//allows usage of cookies, creation, editing, etc.,...
const cookieParser = require('cookie-parser');
app.use(cookieParser());

//enables to understand JSON and url encoded data
const bodyParser = require('body-parser');
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended: true}));

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

const indexRouter = require('./routes/index');
const usersRouter = require('./routes/users');

//tell the server what router to use
app.use('/', indexRouter);
app.use('/user', usersRouter);

//proper Error handling with error page,
function errorHandler(err, req, res, next) {
    res.render('error', {error: err});
}

app.use(errorHandler);

