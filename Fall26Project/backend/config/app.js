

let createError = require('http-errors');
let express = require('express');
let path = require('path');

require('dotenv').config({
  path: path.join(__dirname, '../../.env')
})

let cookieParser = require('cookie-parser');
let logger = require('morgan');

let session = require("express-session")
let passport = require("passport")
let passportLocal = require("passport-local")
let flash = require("connect-flash")
const cors = require('cors');

let indexRouter = require('../routes/index');
let usersRouter = require('../routes/users');
let eventsRouter = require('../routes/events');

let app = express();
app.use(cors({
  origin: 'https://infr3120-campus-events.onrender.com', 
  credentials: true
}));

require('dotenv').config({
  path: path.join(__dirname, '../../.env')
})

const mongoose = require("mongoose")
let managementDB = require("./db")
mongoose.connect(managementDB.URI)

let mongodb = mongoose.connection;
mongodb.on("error", console.error.bind(console, "Connection Error"));
mongodb.once("open", () =>{
  console.log("Connected to MongoDB")
})

// Creates an express session 
app.use(session({
  secret:"SecretKey", // Secret to be used for signing into the express session 
  saveUninitialized: false, // Should be false, since we need the user to log in first before being stored in the session
  resave: false // Typically false is used for this parameter. https://expressjs.com/en/resources/middleware/session/ 
}))
let userModel = require("../models/user")

passport.serializeUser(userModel.serializeUser())     // Determines how/what data should be stored during the session where the user has logged in. I.e., let it persist during the session
passport.deserializeUser(userModel.deserializeUser()) // Determines how to retrieve that data from the session
passport.use(userModel.createStrategy()) // Authentication method provided by PassportLocalMongoose to authenticate the model

app.use(passport.initialize()) // Initialize Passport middleware
app.use(passport.session())    // Initialize Passport session

app.use(flash()) // Allow the project to apply middleware to the Flash dependency when needed 

// view engine setup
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

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
