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

router.get(["/pre-game.html", "/pre-game"], (req, res) => {

    res.render("pre-game", {});
})

router.post("/profile", (req, res) => {

    const user = JSON.parse(req.body.user);
    res.render("profile-settings", {user: user, errorMessage: ""});
});

router.post(["/cards-game.html", "/cards-game"], (req, res) => {

    const user = JSON.parse(req.body.user);
    res.render("cards-game", {user: user});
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

    const user = { username: username, password: password, rank: 0, propic: "illustrations/background-placeholder.jpg"};

    model.users
        .insertOne(user).then(() => {
            res.render("login", {errorMessage: ""});
        });

});

router.post("/login", async (req, res) => {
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

    res.render("pre-game", {user: existingUser, rankList: rankList});

});

router.post("/pre-game", (req, res) => {

    const user = JSON.parse(req.body.user);
    model.users.find({}).sort({rank: -1}).limit(5).toArray().then(rankList => {
        res.render("pre-game", {user: user, rankList: rankList});
    })

});

router.put("/pre-game", async (req, res) => {

    let newUsername = req.body.username;
    const newPassword = req.body.newPassword;
    const confirmPassword = req.body.confirmPassword;
    const user = JSON.parse(req.body.user);

    if (!newUsername || newUsername === user.username) {
        newUsername = user.username;
    } else {

        const existingUser = await model.users.findOne({username: newUsername});

        if (existingUser) {
        res.render("profile-settings", { user: user, errorMessage: "Username already taken"});
        return;
    }
    }


    if (newPassword != confirmPassword) {
        res.render("profile-settings", { user: user, errorMessage: "Passwords do not match"});
        return;
    }

    if (newPassword.length < 8) {
        res.render("profile-settings", { user: user, errorMessage: "Password must have at least 8 characters"});
        return;
    }

    const rank = user.rank;
    const propic = req.body.propic;
    let newPropic;
    if (!propic) {
        newPropic = user.propic;
    } else {
        newPropic = "illustrations/" + propic;
    }

    const updatedUser = {username: newUsername, password: newPassword, rank: rank, propic: newPropic};

    const rankList = await model.users.find({}).sort({rank: -1}).limit(5).toArray();



    model.users.updateOne({username: user.username}, 
        { $set: {username: newUsername, password: newPassword, propic: newPropic}})
        .then(res.render("pre-game", {user: updatedUser, rankList: rankList}));

});


router.post("/game-over", (req, res) => {
    const winner = req.body.winner;
    const user = JSON.parse(req.body.user);
    let rankingChange;
    let newRank;

    if (winner === "player1") {
        rankingChange = 10;

    } else if (winner == "player2") {
        rankingChange = -10;
    } else {
        res.status(500).json("winner undefined");
    }

    newRank = user.rank + rankingChange;

    if (newRank < 0) {
        newRank = 0;
    }

    const username = user.username;
    const password = user.password;
    const propic = user.propic;
    const updatedUser = {username: username, password: password, rank: newRank, propic: propic};

    model.users.updateOne({username: username}, 
        { $set: {rank: newRank}})
        .then(res.render("cards-game", {user: updatedUser}));
});