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

    res.render("login", {});
});

router.get(["/register.html", "/register"], (req, res) => {

    res.render("register", {});
});

router.get(["/cards-game.html", "/cards-game"], (req, res) => {

    res.render("cards-game", {});
});

router.post("/registration", async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    const existingUser = await model.users.findOne({ username });

    if (!existingUser) {
        const user = { username: username, password: password, rank: 0};

        model.users
            .insertOne(user).then(() => {
                res.render("login", {});
            });
    } else {
        res.render("register", {});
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
            res.send("The password is wrong");
        }
    } else {
        res.send("User doesn't exist");
    }

})