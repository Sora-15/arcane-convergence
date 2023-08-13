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

    if (username.length > 6) {
        res.render("register", { errorMessage: "Username max length is 6 characters"});
        return;
    }

    if (password.length < 8) {
        res.render("register", { errorMessage: "Password must have at least 8 characters"});
        return;
    }

    const user = { username: username, password: password, rank: 0, propic: "/illustrations/background-placeholder.jpg"};

    model.users
        .insertOne(user).then(() => {

            res.format({
                'text/html': async () => {
                    res.redirect("/login");
                },
                'application/json': async () => {
                    res.status(201).json(user);
                }
            });
        });

});

router.post("/game/options", async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    const existingUser = await model.users.findOne({username});

    if (!existingUser) {
        res.render("login", {errorMessage: "User doesn't exist"});
        return;
    }

    if (existingUser.password != password) {
        res.render("login", {errorMessage: "The password is wrong"});
        return;
    }

    const rankList = await model.users.find({}).sort({rank: -1}).limit(5).toArray();

    res.format({
        'text/html': async () => {
            res.render("options", {user: existingUser, rankList: rankList});
        },
        'application/json': async () => {
            res.status(200).json(existingUser);
        }
    });

});