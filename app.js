var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const mongoose = require('mongoose');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
const laptopRouter = require('./routes/laptop');
var app = express();
const cors= require('cors');

require('dotenv').config();
var app = express();


// mongoose.connect('mongodb://localhost:27017/laptopdb')
mongoose.connect('mongodb+srv://boyhuytran_db_user:9beOJEC6tzL8Kxno@chipheo.fgdtbf5.mongodb.net/?appName=ChiPheo')
.then(() => console.log('Connected to MongoDB'))
.catch((err) => console.error(`Error: ${err}`));

app.use(cors());
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/api/users', usersRouter);
app.use('/api/laptops', laptopRouter);



module.exports = app;
