const io = require('socket.io')();
connected_players = {};
let playersCount = 0;
let readyCount = 0;
let firstChosen;

function init(server) {

    io.attach(server);

    io.on('connection', function (socket) {
        console.log('client connected');

        socket.on('disconnect', function () {
            console.log('client disconnected');
            if (socket.id === connected_players['Player1']) {
                playersCount--;
                connected_players['Player1'] = undefined;
            } else if (socket.id === connected_players['Player2']) {
                playersCount--;
                connected_players['Player2'] = undefined;
            }
        });

        socket.on('try.match', () => {

            console.log("tried match");

            if (!playersCount) {
                connected_players['Player1'] = socket.id;
                console.log("player1: " + socket.id);
                playersCount++;
                socket.emit('wait.opponent');

            } else if (playersCount === 1) {
                connected_players['Player2'] = socket.id;
                console.log("player2: " + socket.id);
                playersCount++;
                socket.emit('join.game');
                let player1 = connected_players['Player1'];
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
    });
}


module.exports.init = init;