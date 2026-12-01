let express = require('express');
let router = express.Router();
let mongoose = require('mongoose');
const passport = require('passport');
let DB = require('../config/db');
let userModel = require('../models/user');
let User = userModel.User

/* Login user*/
router.get('/login',(req,res,next) => { 
    if (!req.user)
    {
        res.render('Auth/login', {
            title: 'Login',
            message: req.flash('loginMessage'),
            displayName: req.user ? req.user.displayName:''
        } )
    }

    else
    {
        return res.redirect('/');
    }
    
})

router.post('/login', (req, res,next)=>{
  passport.authenticate('local',(err,user,info) =>{
  if(err){
    return next(err);
  }

  if(!user)
  {
    req.flash('loginMessage', 'AuthenticationError');
    return res.redirect('/login')
  }
  req.login(user, (err) =>{
    if(err){
      return next(err);
    }

    return res.redirect('/cars')
  });
  })(req,res,next)
})

/* Google OAuth*/
router.get('/auth/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

router.get('/auth/google/callback',
  passport.authenticate('google', { failureRedirect: '/login', failureFlash: true }),
  (req, res) => {
    return res.redirect('/cars');
  }
);

/* GitHub OAuth*/
router.get('/auth/github', passport.authenticate('github', { scope: ['user:email'] }));

router.get('/auth/github/callback',
  passport.authenticate('github', { failureRedirect: '/login', failureFlash: true }),
  (req, res) => {
    return res.redirect('/cars');
  }
);

/* Logout user*/
router.get('/logout', (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    return res.redirect('/cars');
  });
});

/* Register user*/
router.get('/register',(req,res,next) => { 
    if (!req.user)
    {
        res.render('Auth/register', {
            title: 'Register',
            message: req.flash('registerMessage'),
            displayName: req.user ? req.user.displayName:''
        } )
    }

    else
    {
        return res.redirect('/');
    }
    
})

/*Register post operation*/
router.post('/register',(req,res,next) => {
  let newUser = new User({
    username: req.body.username,
    email: req.body.email,
    displayName: req.body.displayName
  })
User.register(newUser, req.body.password, (err) =>{
  if (err){
    console.log("Error Inserting the new user")
    if(err.name =="UserExistsError")
    {
      req.flash('registerMessage', 'Registration Error: User Already Exist');
    }

    return res.render('Auth/register', 
      {
        title:'Register',
        message: req.flash('registerMessage'),
        displayName: req.user ? req.user.displayName : ''
      }
    )
  }

  else 
    {
    return passport.authenticate('local')(req,res,() => {
      res.redirect('/cars')
    })
  }
})

})

/* GET home page and render the landing page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'HOME' , displayName: req.user ? req.user.displayName : '' });
});


module.exports = router;