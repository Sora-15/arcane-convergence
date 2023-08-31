/**
 * Web Atelier 2023
 * Retake Project
 *
 * Author: Massimo Abderhalden
 *
 * Client-side routes
 *
 *
 */

let player1 = false;
let activeListeners = false;

//Render error messages during login or registration
function render_error(errorMessage) {
    document.getElementsByClassName("errorMessage")[0].innerHTML = errorMessage;
}

function render_login() {
    document.querySelector("html").innerHTML = ejs.views_login({
        errorMessage: ""
    });
}

function render_registration() {
    document.querySelector("html").innerHTML = ejs.views_register({
        errorMessage: ""
    });
}

async function render_options(user) {
    const rankList = await api.get_ranking_list();
    document.querySelector("html").innerHTML = ejs.views_options({
        user: user,
        rankList: rankList
    });
    init();
}

function render_profile_settings(user) {
    document.querySelector("html").innerHTML = ejs.views_profile_settings({
        user: user,
        errorMessage: ""
    });
}

function render_game_over(user, result) {
    document.querySelector("html").innerHTML = ejs.views_game_over({
        user: user,
        result: result
    });
}

function addSocketListeners(user) {
    socket.on('wait.opponent', () => {
        console.log("waiting opponent");
        document.querySelector("#option-buttons").innerHTML = ejs.views_waiting_room({
            msg: "Waiting opponent..."
        });
        player1 = true;
    });

    socket.on('join.game', () => {
        console.log("joining game");
        socket.emit('start.game', user);
    });

    //TODO fix
    socket.on('watch.game', () => {
        console.log("watching game");
        document.querySelector("html").innerHTML = ejs.views_cards_game({
            user: user
        });
    });

    socket.on('play.game', opponent => {
        document.querySelector("html").innerHTML = ejs.views_cards_game({
            user: user,
            opponent: opponent
        });
        // set/reset everything to start a new game
        draw = SVG().addTo('#game').size(0, 0);
        for (const card of player1Cards) {
            console.log("player1Cards HP in play.game: " + card.HP);
          }
        populatePlayerArea(player1Cards);
        populateOpponentArea(8);
        addFightButtonListener();
        init();
    });

    socket.on('winner', () => {
        const form = document.getElementById("winnerForm");
        form.dispatchEvent(new Event("submit"));
    });
}


function removeSocketListeners() {
    socket.off('wait.opponent');
    socket.off('join.game');
    socket.off('watch.game');
    socket.off('play.game');
    socket.off('winner');
}



async function a_listener(e) {
    e.preventDefault();
    const url = new URL(e.currentTarget.href);

    //call the client-side router based on the link target href
    if (url.pathname === "/register.html") {
        render_registration();
    } else if (url.pathname === "/login.html") {
        render_login();
    }
    init();
}


async function form_listener(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    let submit_id;
    if (e.submitter) {
        submit_id = e.submitter.id;
    } else {
        // The only automatic submit
        submit_id = 'win-submit';
    }

    console.log("submit_id: " + submit_id);
    

    //perform actions based on the form submitted
    if (submit_id === 'login') {
        const password = data.get('password');
        const user = await api.authenticate_user(data);

        if (!user) {
            render_error("User doesn't exist");
        } else if (user.password != password) {
            render_error("Wrong password");
        } else {
            render_options(user);
        }
        
    } else if (submit_id === 'register') {
        const json = await api.create_user(data);

        // Form constraints violated
        if (typeof json === 'string') {
            render_error(json);

        // Form constraints respected 
        } else {
            render_login();
        }
    } else if (submit_id === 'profile-settings') {
        const user = JSON.parse(data.get('user'));
        render_profile_settings(user);

    } else if (submit_id === "go-back" || submit_id === "back-to-main") {
        const user = JSON.parse(data.get('user'));
        render_options(user);

    } else if (submit_id === 'save-changes') {
        const json = await api.update_user(data);

        // Form constraints violated
        if (typeof json === 'string') {
            render_error(json);

        // Form constraints respected    
        } else {
            render_options(json);
        }
    } else if (submit_id === 'start-game') {
        removeSocketListeners();
        
        const user = JSON.parse(data.get('user'));
        addSocketListeners(user);

        socket.emit('try.match');

    } else if (submit_id === 'win-submit') {
        const json = await api.update_rank(data);
        const updatedUser = json.user;
        const result = json.result;
        
        render_game_over(updatedUser, result);
    }
    init();

}


function init() {

    console.log("INIT");

    document.querySelectorAll("a").forEach(link=> {
        link.removeEventListener("click", a_listener);
        link.addEventListener("click", a_listener);
    });

    document.querySelectorAll("form").forEach(form => {
        form.removeEventListener("submit", form_listener);
        form.addEventListener("submit", form_listener);
    });

}

init();

const socket = io();

socket.on('connect', () => {
    console.log("CONNECTION", socket.id);
});