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

router.get(["/pre-game.html", "/pre_game"], (req, res) => {

    res.render("pre-game", {});
})

router.post("/profile", (req, res) => {

    const user = JSON.parse(req.body.user);
    res.render("profile_settings", {user: user, errorMessage: ""});
});

router.post(["/cards_game.html", "/cards_game"], (req, res) => {

    const user = JSON.parse(req.body.user);
    res.render("cards_game", {user: user});
});