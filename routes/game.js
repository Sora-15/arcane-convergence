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

    res.format({
        'text/html': async () => {
            res.render("pre_game", {user: existingUser, rankList: rankList});
        },
        'application/json': async () => {
            res.status(200).json(existingUser);
        }
    });

});

router.post("/pre_game", (req, res) => {

    const user = JSON.parse(req.body.user);
    model.users.find({}).sort({rank: -1}).limit(5).toArray().then(rankList => {
        res.render("pre_game", {user: user, rankList: rankList});
    })

});

router.put("/pre_game", async (req, res) => {

    let newUsername = req.body.username;
    let newPassword = req.body.newPassword;
    const confirmPassword = req.body.confirmPassword;
    const user = JSON.parse(req.body.user);

    if (!newUsername || newUsername === user.username) {
        newUsername = user.username;
    } else {

        const existingUser = await model.users.findOne({username: newUsername});

        if (existingUser) {
            res.render("profile_settings", { user: user, errorMessage: "Username already taken"});
            return;
        }

        if (newUsername.length > 6) {
            res.render("profile_settings", { user: user, errorMessage: "Username max length is 6 characters"});
            return;
        }
    }

    if (newPassword != confirmPassword) {
        res.render("profile_settings", { user: user, errorMessage: "Passwords do not match"});
        return;
    }

    if (!newPassword || newPassword === user.password) {
        newPassword = user.password;
    } else {

        if (newPassword.length < 8) {
            res.render("profile_settings", { user: user, errorMessage: "Password must have at least 8 characters"});
            return;
        }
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

    model.users.updateOne({username: user.username}, 
        { $set: {username: newUsername, password: newPassword, propic: newPropic}})
        .then(async () => {
            const rankList = await model.users.find({}).sort({rank: -1}).limit(5).toArray();
            res.format({
                'text/html': async () => {
                    res.render("pre_game", {user: updatedUser, rankList: rankList});
                },
                'application/json': () => {
                    res.status(200).json(updatedUser);
                }
            });
        });
});


router.post("/game_over", (req, res) => {
    const winner = req.body.winner;
    const user = JSON.parse(req.body.user);
    let rankingChange;
    let newRank;

    if (winner === "player1") {
        rankingChange = 10;

    } else if (winner == "player2") {
        rankingChange = -10;
    } else {
        res.status(500).send("winner undefined");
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
        .then(res.render("cards_game", {user: updatedUser}));
});

router.get("/ranking_list", (req, res) => {
    model.users.find({}).sort({rank: -1}).limit(5).toArray().then(rankList => {
        res.status(200).json(rankList);
    });
});