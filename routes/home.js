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