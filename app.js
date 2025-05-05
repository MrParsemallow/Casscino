const express = require('express');
const app = express();
const port = 3000;

const path = require('path');
const ejs = require('ejs');
const db = require('./services/database')
const ws = require('./services/websockets')

//make the files in /public accessible to the public user
app.use(express.static('public'))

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
app.use('/users', usersRouter);

//proper Error handling with error page,
function errorHandler(err, req, res, next) {
    res.render('error', {error: err});
}
app.use(errorHandler);

app.get('/', (req, res) => {
    res.send('Hello World from the index.js router!');
});

app.listen(port, () => {
    console.log(`Example app listening at
http://localhost:${port}`);
});

app.get('/', function (req, res) {
    res.send('Hello World!')
})
app.post('/', function (req, res) {
    res.send('Got a POST request')
})
app.put('/user', function (req, res) {
    res.send('Got a PUT request at /user')
})
app.delete('/user', function (req, res) {
    res.send('Got a DELETE request at /user')
})
