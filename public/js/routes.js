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
}

function render_profile_settings(user) {
    document.querySelector("html").innerHTML = ejs.views_profile_settings({
        user: user,
        errorMessage: ""
    });
}

function render_cards_game(user) {
    document.querySelector("html").innerHTML = ejs.views_cards_game({
        user: user
    });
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
    const submit_id = e.submitter.id;
    console.log("submit_id: " + submit_id);

    //perform actions based on the form submitted
    if (submit_id === 'login') {
        const password = data.get('password');
        const user = await api.authenticate_user(data);

        if (!user) {
            render_error("User doesn't exist");
            ini
        } else if (user.password != password) {
            render_error("Wrong password");
        } else {
            render_options(user);
        }
        
    } else if (submit_id === 'register') {
        const username = data.get('username');
        const password = data.get('password');
        const confirmPassword = data.get('confirmPassword');
        const json = await api.create_user(data);

        if (typeof json === String) {
            render_error(json);
        
        } else {
            render_login();
        }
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