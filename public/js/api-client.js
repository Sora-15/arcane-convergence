/**
 * Web Atelier 2023
 * Retake project
 *
 * Author: Massimo Abderhalden
 *
 * API Client
 *
 * Original code from my SA3 exercises
 *
 */

api = function() {

    
    function validateResponse(res) {

        if (res.status == 200 || res.status == 201) {
            return res.json(); 
        } if (res.status == 204) {
            return;
        } else {
            throw res.status;
        }
    }

   
    async function _fetchJSON(method, url, body, headers) {

        function addHeaders(headers) {
        
            let newHeaders = {...headers};
         
            newHeaders['Accept'] = 'application/json';
         
            if (method == 'POST' || method == 'PUT' || method == 'PATCH')
              newHeaders['Content-Type'] = 'application/json';
            return newHeaders;
          }

        if (method === 'POST' || method == 'PUT' || method == 'PATCH') {
            body = JSON.stringify(body);
        }

        const res = await fetch(url, { method, headers: addHeaders(headers), body });
        return validateResponse(res);

    }

    async function _fetchFORM(method, url, body, headers) {

        function addHeaders(headers) {
            let newHeaders = {...headers};
            newHeaders['Accept'] = 'application/json';
            return newHeaders;
          }

        const res = await fetch(url, { method, headers: addHeaders(headers), body });
        return validateResponse(res);

    }

    function get_ranking_list() {
        return _fetchJSON("GET", "/ranking_list/");
    }

    function authenticate_user(form_data) {
        return _fetchFORM("POST", "/game/options/", form_data);
    }
    
    function create_user(form_data) {
        return _fetchFORM("POST", "/registration/", form_data);
    }

    function update_user(form_data) {
        // Take the name of the image from the file
        const propic_name = form_data.get('propic').name;
        // Replace the file with his name in the form
        form_data.set('propic', propic_name);

        return _fetchFORM("PUT", "game/options/", form_data);
    }

    function update_rank(form_data) {
        return _fetchFORM("POST", "game/over/", form_data);
    }

    return {
        get_ranking_list,
        authenticate_user,
        create_user,
        update_user,
        update_rank
    }

}();