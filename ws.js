const io = require('socket.io')();
connected_players = {};
let playersCount = 0;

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

        socket.on('try.match', data => {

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

            } else {
                socket.emit('watch.game', {});
            }
            console.log("playersCount: " + playersCount);
        });

        socket.on('start.game', data => {
            socket.emit('play.game');
            let player1 = connected_players['Player1'];
            io.to(player1).emit('play.game');

        });


    });
}


module.exports.init = init;