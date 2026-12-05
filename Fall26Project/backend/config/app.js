
let createError = require('http-errors');
let express = require('express');
let path = require('path');

require('dotenv').config({
  path: path.join(__dirname, '../../.env')
});

let cookieParser = require('cookie-parser');
let logger = require('morgan');

let session = require('express-session');
let passport = require('passport');
let flash = require('connect-flash');
const cors = require('cors');

let indexRouter = require('../routes/index');
let usersRouter = require('../routes/users');
let eventsRouter = require('../routes/events');

let app = express();

app.use(cors({
  origin: 'https://infr3120-campus-frontend.onrender.com',
  credentials: true
}));

const mongoose = require('mongoose');
let managementDB = require('./db');
mongoose.connect(managementDB.URI);

let mongodb = mongoose.connection;
mongodb.on('error', console.error.bind(console, 'Connection Error'));
mongodb.once('open', () => {
  console.log('Connected to MongoDB');
});

// Allow secure cookies behind Render's proxy
app.set('trust proxy', 1);

// Create an Express session
app.use(session({
  secret: process.env.SESSION_SECRET,
  saveUninitialized: false,
  resave: false,
  cookie: {
    secure: true,
    httpOnly: true,
    sameSite: 'none'
  }
}));

let userModel = require('../models/user');

passport.serializeUser(userModel.serializeUser());
passport.deserializeUser(userModel.deserializeUser());
passport.use(userModel.createStrategy());

app.use(passport.initialize());
app.use(passport.session());

app.use(flash());

// View engine setup
app.set('views', path.join(__dirname, '../views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

app.use(express.static(path.join(__dirname, '../public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/', eventsRouter);

// Catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// Error handler
app.use(function(err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
