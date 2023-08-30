const io = require('socket.io')();
connectedPlayers = {};
let playersCount = 0;
let readyCount = 0;
let firstChosen;

function init(server) {

    io.attach(server);

    io.on('connection', function (socket) {
        console.log('client connected');

        socket.on('disconnect', function () {
            console.log('client disconnected');
            if (socket.id === connectedPlayers['Player1']) {
                playersCount--;
                connectedPlayers['Player1'] = undefined;
            } else if (socket.id === connectedPlayers['Player2']) {
                playersCount--;
                connectedPlayers['Player2'] = undefined;
            }
        });

        socket.on('try.match', () => {

            console.log("tried match");

            if (!playersCount) {
                connectedPlayers['Player1'] = socket.id;
                console.log("player1: " + socket.id);
                playersCount++;
                socket.emit('wait.opponent');

            } else if (playersCount === 1) {
                connectedPlayers['Player2'] = socket.id;
                console.log("player2: " + socket.id);
                playersCount++;
                socket.emit('join.game');
                let player1 = connectedPlayers['Player1'];
                io.to(player1).emit('join.game');

            } else {
                socket.emit('watch.game');
            }
            console.log("playersCount: " + playersCount);
        });

        socket.on('start.game', user => {
            //Send opponent data to both players
            socket.broadcast.emit('play.game', user);
            
            setTimeout(function () {
                socket.emit('request.cards');
            }, 2000);
        });

        socket.on('send.cards', cardsId => {
            //Send opponent data to the players
            socket.broadcast.emit('receive.cards', cardsId);
        });


        socket.on('card.chosen', cardId => {
            if (!readyCount) {
                socket.broadcast.emit('opponent.ready');
                firstChosen = cardId;
                readyCount++;

            } else {
                socket.broadcast.emit('opponent.ready');
                socket.emit('showdown', firstChosen);
                socket.broadcast.emit('showdown', cardId);
                readyCount = 0;
            }
        });

        socket.on('match.over', () => {
            const player1 = connectedPlayers['Player1'];
            const player2 = connectedPlayers['Player2'];
            console.log("connectedP1: " + player1);
            console.log("connectedP2: " + player2);
            console.log("this player: " + socket.id);

            // Send result to winner
            if (socket.id === player1) {
                io.to(player2).emit('winner');

            } else if (socket.id === player2) {
                io.to(player1).emit('winner');

            } else {
                throw new Error("Socket id not recognized");
            }

            //Reset the client cards
            io.emit('reset.cards');

            // Reset the server variables
            connectedPlayers = {};
            playersCount = 0;

        })
    });
}


module.exports.init = init;