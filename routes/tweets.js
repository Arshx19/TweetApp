const express = require('express');
const router = express.Router();
const Tweet = require('../models/Tweet');

function isLoggedIn(req,res,next){
    if (req.isAuthenticated && req.isAuthenticated()) {
    return next();
    }
    return res.redirect("/login");
}

router.get('/' , isLoggedIn, async(req,res)=>{
    try{
        const tweets = await Tweet.find().sort({createdAt:-1});
        res.render('tweets' , {tweets});
    }catch(err){
        console.log(err);
        res.send('error in loading tweets');
    }
});

router.post("/", isLoggedIn, async (req, res) => {
    try {
        await Tweet.create({
        tweetContent: req.body.tweetContent,
        username: req.user.username, 
        });

        res.redirect("/tweets");
    } catch (err) {
        console.log(err);
        res.send("Error creating tweet");
    }
});

router.post("/:id/delete", isLoggedIn, async (req, res) => {
    try {
        await Tweet.findByIdAndDelete(req.params.id);
        res.redirect("/tweets");
    } catch (err) {
        console.log(err);
        res.send("Error deleting tweet");
    }
});


module.exports = router;