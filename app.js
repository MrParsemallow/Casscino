const express = require('express');
const app = express();
const port= 3000;

const path = require('path');
const ejs = require('ejs');

// database connection
const db = require('./services/database.js');

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

const cookieParser = require('cookie-parser');
app.use(cookieParser());
// req.body fix
// must be above the router imports

app.use(express.static('public'));

app.use(express.static( 'public' ));

const bodyParser = require('body-parser');
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// router imports
const indexRouter = require('./routes/index');
const usersRouter = require('./routes/users');

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/user', usersRouter);


app.get('/', (req, res) => {
    res.send('Hello Planet!');
});
app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
})

