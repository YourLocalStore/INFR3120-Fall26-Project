var express = require('express');
var router = express.Router();

const passport = require('passport');
let User = require('../models/user');

router.post("/users/register", async(req, res, next) => {
  try {
    let newUser = new User({
      username: req.body.username,
      email: req.body.email,
      displayName: req.body.displayName
    });

      User.register(newUser, req.body.password, (err) => {
        if (err) {
          return res.status(400).json({
            message: "Error registering user!",
            error: err
          });
        }
          return res.status(200).json({
            message: "User registered successfully!"
          });
      });
    }

    catch(err) {
      return res.status(500).json({
        message: "Error registering user!",
        error: err
      });
    }
});

router.post('/users/login', (req, res, next) => {
  passport.authenticate('local', (err, user, info) => {
    if(err) {
      return res.status(500).json(err);
    }

    if(!user) {
      return res.status(401).json(info);
    }

    req.login(user, (err) => {
      if(err) {
        return res.status(500).json(err);
      }

      return res.status(200).json({
        message: "Login successful!",
        user: {
          username: user.username,
          email: user.email,
          displayName: user.displayName
        }
      });
    });
  })(req, res, next);
});

router.post('/users/logout', (req, res, next) => {
  req.logout(err => {
    if (err) {
      return res.status(500).json({
        message: 'Error logging out!'
      })
    }

    return res.status(200).json({
      message: "Logout successful!",
    })

  })
})

router.get('/users/checkAuth', (req, res, next) => {

  res.set('Cache-Control', 'no-store');
  if (req.isAuthenticated()) {
    return res.status(200).json({
      isAuthenticated: true,
        user: {
          _id: req.user._id,
          username: req.user.username,
          email: req.user.email,
          displayName: req.user.displayName
        }
    });
  }

  return res.status(401).json({
      isAuthenticated: false,
      message: 'User is not authenticated!'
  });
});

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('pages/index', { title: 'Campus Event System' });
});

module.exports = router;
