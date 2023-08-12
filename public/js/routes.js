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

async function render_pre_game(user) {
    const rankList = await api.get_ranking_list();
    document.querySelector("html").innerHTML = ejs.views_pre_game({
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

//TODO
async function a_listener(e) {}

//TODO
async function form_listener(e) {}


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