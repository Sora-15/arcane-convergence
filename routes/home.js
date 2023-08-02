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

router.post("/registration", async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;
    const confirmPassword = req.body.confirmPassword;

    const existingUser = await model.users.findOne({ username });

    if (!existingUser) {
        const user = { username: username, password: password, rank: 0};

        if (password === confirmPassword) { 

            model.users
                .insertOne(user).then(() => {
                    res.render("login", {errorMessage: ""});
                });

        } else {
            res.render("register", { errorMessage: "Passwords do not match"});
        }
    } else {
        res.render("register", { errorMessage: "Username already taken"})
    }

});

router.post("/login", async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    const existingUser = await model.users.findOne({ username });

    if (existingUser) {
        if (existingUser.password === password) {
            res.render("cards-game", {existingUser});
        } else {
            res.render("login", {errorMessage: "The password is wrong"});
        }
    } else {
        res.render("login", {errorMessage: "User doesn't exist"});
    }

})