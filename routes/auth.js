const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const passport = require('passport');
const User = require('../models/User');

router.get('/register' , (req,res)=>{
    res.render('register');
});

router.post('/register' , async(req,res)=>{
    try{
        const {username , password,age,location} = req.body;
        const hashedPassword = await bcrypt.hash(password,10);
        await User.create({
            username,
            password:hashedPassword,
            age,
            address:{location},
        });

        res.redirect('/login');
    }catch(err){
        console.log(err);
        res.semd("Error in registration");
    }
});

router.get('/login', (req,res)=>{
    res.render('login');
});

router.post("/login", (req, res, next) => {
    try {
        passport.authenticate("local", {
        successRedirect: "/tweets",
        failureRedirect: "/login",
        })(req, res, next);
    } catch (err) {
        console.log(err);
        res.send("Login error");
    }
});

router.get("/logout", (req, res) => {
    req.logout(function (err) {
    if (err) {
        console.log(err);
        return res.send("Logout error");
    }
    res.redirect("/login");
    });
});

module.exports = router;