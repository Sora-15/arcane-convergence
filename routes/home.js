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
    const user = { username: username, password: password, rank: 0, propic: "/illustrations/background-placeholder.jpg"};

    if (existingUser) {
        res.status(200).json("Username already taken");
        return;
    }

    if (password != confirmPassword) {
        res.status(200).json("Passwords don't match");
        return;
    }

    if (password.length < 8) {
        res.status(200).json("Password should have\nat least 8 characters");
        return;
    }

    if (username.length > 6) {
        res.status(200).json("Username can't be longer\nthan 6 characters");
        return;
    }

    model.users
        .insertOne(user).then(() => {

            res.format({
                'text/html': async () => {
                    res.redirect("/login");
                },
                'application/json': async () => {
                    res.status(201).json(existingUser);
                }
            });
        });

});

router.post("/game/options", async (req, res) => {
    const username = req.body.username;
    const existingUser = await model.users.findOne({username});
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


router.get("/ranking_list", (req, res) => {
    model.users.find({}).sort({rank: -1}).limit(5).toArray().then(rankList => {
        res.status(200).json(rankList);
    });
});