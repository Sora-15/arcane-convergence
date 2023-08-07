/**
 * Web Atelier 2022  Retake Project
 *
 * Student: Massimo Abderhalden
 *
 *  website router
 *
 */

const express = require('express');
const router = express.Router();
module.exports = router;

const { model } = require("./../model");


router.get(["/", "/login.html", "/login"], (req, res) => {

    res.render("login", {errorMessage: ""});
});

router.get(["/register.html", "/register"], (req, res) => {

    res.render("register", {errorMessage: ""});
});

router.get(["/cards-game.html", "/cards-game"], (req, res) => {

    res.render("cards-game", {});
});

router.get(["/pre-game.html", "/pre-game"], (req, res) => {

    res.render("pre-game", {});
})

router.post("/profile", (req, res) => {

    const user = JSON.parse(req.body.user);
    res.render("profile-settings", {user: user});
});

router.post("/registration", async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;
    const confirmPassword = req.body.confirmPassword;

    const existingUser = await model.users.findOne({ username });

    if (existingUser) {
        res.render("register", { errorMessage: "Username already taken"});
        return;
    }

    if (password != confirmPassword) {
        res.render("register", { errorMessage: "Passwords do not match"});
        return;
    }

    if (password.length < 8) {
        res.render("register", { errorMessage: "Password must have at least 8 characters"});
        return;
    }

    const user = { username: username, password: password, rank: 0, propic: "illustrations/background-placeholder.jpg"};

    model.users
        .insertOne(user).then(() => {
            res.render("login", {errorMessage: ""});
        });

});

router.post("/login", async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    const existingUser = await model.users.findOne({ username });

    if (!existingUser) {
        res.render("login", {errorMessage: "User doesn't exist"});
        return;
    }

    if (existingUser.password != password) {
        res.render("login", {errorMessage: "The password is wrong"});
        return;
    }

    res.render("pre-game", {user: existingUser});

});

router.post("/pre-game", (req, res) => {

    const user = JSON.parse(req.body.user);
    res.render("pre-game", {user: user});
});

router.put("/pre-game", (req, res) => {
    
})