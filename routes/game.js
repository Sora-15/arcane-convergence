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

router.get("/options", (req, res) => {

    res.render("options", {});
});


router.post("/profile", (req, res) => {

    const user = JSON.parse(req.body.user);
    res.format({
        'text/html': () => {
            res.render("profile_settings", {user: user, errorMessage: ""});
        },
        'application/json': () => {
            res.status(200).json(user);
        }
    })
});


router.post(["/cards_game.html", "/cards_game"], (req, res) => {

    const user = JSON.parse(req.body.user);
    res.render("cards_game", {user: user});
});


router.post("/back_to_options", (req, res) => {

    const user = JSON.parse(req.body.user);
    model.users.find({}).sort({rank: -1}).limit(5).toArray().then(rankList => {
        res.render("options", {user: user, rankList: rankList});
    })

});


router.put("/options", async (req, res) => {
    let newUsername = req.body.username;
    let newPassword = req.body.newPassword;
    const confirmPassword = req.body.confirmPassword;
    const user = JSON.parse(req.body.user);

    if (!newUsername || newUsername === user.username) {
        newUsername = user.username;
    } else {

        const existingUser = await model.users.findOne({username: newUsername});

        if (existingUser) {
            res.status(200).json("Username already taken");
            return;
        }

        if (newUsername.length > 6) {
            res.status(200).json("Username max. length: 6 characters");
            return;
        }
    }


    if (newPassword != confirmPassword) {
        res.status(200).json("Passwords do not match");
        return;
    }

    if (!newPassword || newPassword === user.password) {
        newPassword = user.password;
    } else {

        if (newPassword.length < 8) {
            res.status(200).json("Password min. length: 8 characters");
            return;
        }
    }

    const rank = user.rank;
    const propic = req.body.propic;
    let newPropic;
    if (!propic) {
        newPropic = user.propic;
    } else {
        newPropic = "/illustrations/" + propic;
    }

    const updatedUser = {username: newUsername, password: newPassword, rank: rank, propic: newPropic};

    model.users.updateOne({username: user.username}, 
        { $set: {username: newUsername, password: newPassword, propic: newPropic}})
        .then(async () => {
            const rankList = await model.users.find({}).sort({rank: -1}).limit(5).toArray();
            res.format({
                'text/html': async () => {
                    res.render("options", {user: updatedUser, rankList: rankList});
                },
                'application/json': () => {
                    res.status(200).json(updatedUser);
                }
            });
        });
});


router.post("/over", (req, res) => {
    const winner = req.body.winner;
    const user = JSON.parse(req.body.user);
    let rankingChange;
    let newRank;
    let matchWon;

    if (winner === "player1") {
        rankingChange = 10;
        matchWon = true;

    } else if (winner == "player2") {
        rankingChange = -10;
        matchWon = false;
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
    let result;
        if (matchWon) {
            result = "You Win!";
        } else {
            result = "You Lose...";
        }

    const jsonRes = {user: updatedUser, result: result};

    model.users.updateOne({username: username}, 
        { $set: {rank: newRank}})
        .then(() => {
            res.format({
                'text/html': () => {
                    res.render("game_over", {user: updatedUser, result: result});
                },
                'application/json': () => {
                    res.status(200).json(jsonRes);
                }    
            });
    });
});