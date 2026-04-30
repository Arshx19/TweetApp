const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const passport = require("passport");

const app = express();


mongoose
    .connect("mongodb://127.0.0.1:27017/tweetApp")
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.log(err));


app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));


app.use(
    session({
        secret: "secret",
        resave: false,
    saveUninitialized: false,
    })
);


require("./config/passport")(passport);
app.use(passport.initialize());
app.use(passport.session());


app.use((req, res, next) => {
    res.locals.user = req.user;
    next();
});


app.use("/", require("./routes/auth"));
app.use("/tweets", require("./routes/tweets"));


app.listen(8080, () => {
    console.log("Server running on port 8080");
});