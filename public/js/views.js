//EJS Compiled Views - This file was automatically generated on Thu Aug 31 2023 17:25:09 GMT+0200 (Central European Summer Time)
 ejs.views_include = function(locals) {
     console.log("views_include_setup",locals);
     return function(path, d) {
         console.log("ejs.views_include",path,d);
         return ejs["views_"+path.replace(/\//g,"_")]({...d,...locals}, null, ejs.views_include(locals));
     }
 };
 ejs.views_cards_game = function(locals, escapeFn, include = ejs.views_include(locals), rethrow
) {
rethrow = rethrow || function rethrow(err, str, flnm, lineno, esc) {
  var lines = str.split('\n');
  var start = Math.max(lineno - 3, 0);
  var end = Math.min(lines.length, lineno + 3);
  var filename = esc(flnm);
  // Error context
  var context = lines.slice(start, end).map(function (line, i){
    var curr = i + start + 1;
    return (curr == lineno ? ' >> ' : '    ')
      + curr
      + '| '
      + line;
  }).join('\n');

  // Alter exception message
  err.path = filename;
  err.message = (filename || 'ejs') + ':'
    + lineno + '\n'
    + context + '\n\n'
    + err.message;

  throw err;
};
escapeFn = escapeFn || function (markup) {
  return markup == undefined
    ? ''
    : String(markup)
      .replace(_MATCH_HTML, encode_char);
};
var _ENCODE_HTML_RULES = {
      "&": "&amp;"
    , "<": "&lt;"
    , ">": "&gt;"
    , '"': "&#34;"
    , "'": "&#39;"
    }
  , _MATCH_HTML = /[&<>'"]/g;
function encode_char(c) {
  return _ENCODE_HTML_RULES[c] || c;
};
;
var __line = 1
  , __lines = "<!--\n    Web Atelier 2023\n    Re-take Project\n    Arcane Convergence\n\n    Game Play View\n\n    Author: Massimo Abderhalden\n\n-->\n\n<html>\n  <head>\n    <title> Arcane Convergence </title>\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n    <link rel=\"stylesheet\" href=\"/css/cards-game.css\">\n    <link rel=\"stylesheet\" href=\"/css/styles.css\">\n  </head>\n\n  <body>\n    <div class=\"background\"></div>\n    \n\n    <div id=\"game\">\n\n      <!-- Profile Section -->\n      <div class=\"profile-section\" id=\"user-section\">\n        <img alt=\"Profile Picture\" class=\"profile-picture\" src=<%- user.propic %>>\n\n        <div class=\"profile-info\">\n          <p class=\"username\"><%- user.username %></p>\n          <p class=\"rank\"> Rank: <%- user.rank %></p>\n        </div>\n\n      </div>\n\n      <!-- Profile Section -->\n      <div class=\"profile-section\" id=\"opponent-section\">\n        <img alt=\"Profile Picture\" class=\"profile-picture\" src=<%- opponent.propic %>>\n\n        <div class=\"profile-info\">\n          <p class=\"username\"><%- opponent.username %></p>\n          <p class=\"rank\"> Rank: <%- opponent.rank %></p>\n        </div>\n\n      </div>\n\n      <div id=\"other-player\" class=\"players-area\"></div>\n\n      <div id=\"other-player-board\" class=\"board\"></div>\n  \n      <div id=\"player-board\" class=\"board\"></div>\n\n      <div id=\"player\" class=\"players-area\"></div>\n\n      <button data-action=\"fight\" id=\"fight-button\">Fight</button>\n\n      <div id=\"damage\" class=\"damage\"></div>\n\n      <form id=\"winnerForm\" method=\"post\" action=\"/game/over\">\n        <input type=\"hidden\" id=\"winner\" name=\"winner\" value=\"player1\" />\n        <input class=\"user\" type=\"hidden\" name=\"user\" value= <%- JSON.stringify(user) %> />\n        <button id=\"win-submit\" type=\"submit\">\n      </form>\n    </div>\n\n    <%- include (\"includes/scripts\") %>\n  </body>\n</html>"
  , __filename = undefined;
try {
  var __output = "";
  function __append(s) { if (s !== undefined && s !== null) __output += s }
  with (locals || {}) {
    ; __append("<!--\n    Web Atelier 2023\n    Re-take Project\n    Arcane Convergence\n\n    Game Play View\n\n    Author: Massimo Abderhalden\n\n-->\n\n<html>\n  <head>\n    <title> Arcane Convergence </title>\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n    <link rel=\"stylesheet\" href=\"/css/cards-game.css\">\n    <link rel=\"stylesheet\" href=\"/css/styles.css\">\n  </head>\n\n  <body>\n    <div class=\"background\"></div>\n    \n\n    <div id=\"game\">\n\n      <!-- Profile Section -->\n      <div class=\"profile-section\" id=\"user-section\">\n        <img alt=\"Profile Picture\" class=\"profile-picture\" src=")
    ; __line = 28
    ; __append( user.propic )
    ; __append(">\n\n        <div class=\"profile-info\">\n          <p class=\"username\">")
    ; __line = 31
    ; __append( user.username )
    ; __append("</p>\n          <p class=\"rank\"> Rank: ")
    ; __line = 32
    ; __append( user.rank )
    ; __append("</p>\n        </div>\n\n      </div>\n\n      <!-- Profile Section -->\n      <div class=\"profile-section\" id=\"opponent-section\">\n        <img alt=\"Profile Picture\" class=\"profile-picture\" src=")
    ; __line = 39
    ; __append( opponent.propic )
    ; __append(">\n\n        <div class=\"profile-info\">\n          <p class=\"username\">")
    ; __line = 42
    ; __append( opponent.username )
    ; __append("</p>\n          <p class=\"rank\"> Rank: ")
    ; __line = 43
    ; __append( opponent.rank )
    ; __append("</p>\n        </div>\n\n      </div>\n\n      <div id=\"other-player\" class=\"players-area\"></div>\n\n      <div id=\"other-player-board\" class=\"board\"></div>\n  \n      <div id=\"player-board\" class=\"board\"></div>\n\n      <div id=\"player\" class=\"players-area\"></div>\n\n      <button data-action=\"fight\" id=\"fight-button\">Fight</button>\n\n      <div id=\"damage\" class=\"damage\"></div>\n\n      <form id=\"winnerForm\" method=\"post\" action=\"/game/over\">\n        <input type=\"hidden\" id=\"winner\" name=\"winner\" value=\"player1\" />\n        <input class=\"user\" type=\"hidden\" name=\"user\" value= ")
    ; __line = 62
    ; __append( JSON.stringify(user) )
    ; __append(" />\n        <button id=\"win-submit\" type=\"submit\">\n      </form>\n    </div>\n\n    ")
    ; __line = 67
    ; __append( include ("includes/scripts") )
    ; __append("\n  </body>\n</html>")
    ; __line = 69
  }
  return __output;
} catch (e) {
  rethrow(e, __lines, __filename, __line, escapeFn);
}

}

ejs.views_game_over = function(locals, escapeFn, include = ejs.views_include(locals), rethrow
) {
rethrow = rethrow || function rethrow(err, str, flnm, lineno, esc) {
  var lines = str.split('\n');
  var start = Math.max(lineno - 3, 0);
  var end = Math.min(lines.length, lineno + 3);
  var filename = esc(flnm);
  // Error context
  var context = lines.slice(start, end).map(function (line, i){
    var curr = i + start + 1;
    return (curr == lineno ? ' >> ' : '    ')
      + curr
      + '| '
      + line;
  }).join('\n');

  // Alter exception message
  err.path = filename;
  err.message = (filename || 'ejs') + ':'
    + lineno + '\n'
    + context + '\n\n'
    + err.message;

  throw err;
};
escapeFn = escapeFn || function (markup) {
  return markup == undefined
    ? ''
    : String(markup)
      .replace(_MATCH_HTML, encode_char);
};
var _ENCODE_HTML_RULES = {
      "&": "&amp;"
    , "<": "&lt;"
    , ">": "&gt;"
    , '"': "&#34;"
    , "'": "&#39;"
    }
  , _MATCH_HTML = /[&<>'"]/g;
function encode_char(c) {
  return _ENCODE_HTML_RULES[c] || c;
};
;
var __line = 1
  , __lines = "<!--\n    Web Atelier 2023\n    Re-take Project\n    Arcane Convergence\n\n    Game Over View\n\n    Author: Massimo Abderhalden\n\n-->\n<html>\n    <head>\n        <title> Game Over </title>\n        <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n        <link rel=\"stylesheet\" href=\"/css/game-over.css\">\n        <link rel=\"stylesheet\" href=\"/css/styles.css\">\n    </head>\n\n    <body>\n        <div class=\"background\"></div>\n\n        <div class=\"game-over\">\n\n            <h1 class=\"result\"><%- result %></h1>\n            <p> <%- user.username %></p>\n            <img class=\"propic\" src=<%- user.propic %> alt=\"User Profile Picture\">\n            <p class=\"rank\">New Rank: <%- user.rank %> </p>\n\n            <div class=\"buttons\">\n                <form method=\"post\" action=\"/game/back_to_options\" id=\"back\">\n                    <input class=\"user\" type=\"hidden\" name=\"user\" value= <%- JSON.stringify(user) %> />\n                    <input class=\"options\" type=\"submit\" id=\"back-to-main\" value=\"Back to Main\" />\n                </form>\n            </div>\n        </div>\n    </body>\n</html>"
  , __filename = undefined;
try {
  var __output = "";
  function __append(s) { if (s !== undefined && s !== null) __output += s }
  with (locals || {}) {
    ; __append("<!--\n    Web Atelier 2023\n    Re-take Project\n    Arcane Convergence\n\n    Game Over View\n\n    Author: Massimo Abderhalden\n\n-->\n<html>\n    <head>\n        <title> Game Over </title>\n        <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n        <link rel=\"stylesheet\" href=\"/css/game-over.css\">\n        <link rel=\"stylesheet\" href=\"/css/styles.css\">\n    </head>\n\n    <body>\n        <div class=\"background\"></div>\n\n        <div class=\"game-over\">\n\n            <h1 class=\"result\">")
    ; __line = 24
    ; __append( result )
    ; __append("</h1>\n            <p> ")
    ; __line = 25
    ; __append( user.username )
    ; __append("</p>\n            <img class=\"propic\" src=")
    ; __line = 26
    ; __append( user.propic )
    ; __append(" alt=\"User Profile Picture\">\n            <p class=\"rank\">New Rank: ")
    ; __line = 27
    ; __append( user.rank )
    ; __append(" </p>\n\n            <div class=\"buttons\">\n                <form method=\"post\" action=\"/game/back_to_options\" id=\"back\">\n                    <input class=\"user\" type=\"hidden\" name=\"user\" value= ")
    ; __line = 31
    ; __append( JSON.stringify(user) )
    ; __append(" />\n                    <input class=\"options\" type=\"submit\" id=\"back-to-main\" value=\"Back to Main\" />\n                </form>\n            </div>\n        </div>\n    </body>\n</html>")
    ; __line = 37
  }
  return __output;
} catch (e) {
  rethrow(e, __lines, __filename, __line, escapeFn);
}

}

ejs.views_includes_error_message = function(locals, escapeFn, include = ejs.views_include(locals), rethrow
) {
rethrow = rethrow || function rethrow(err, str, flnm, lineno, esc) {
  var lines = str.split('\n');
  var start = Math.max(lineno - 3, 0);
  var end = Math.min(lines.length, lineno + 3);
  var filename = esc(flnm);
  // Error context
  var context = lines.slice(start, end).map(function (line, i){
    var curr = i + start + 1;
    return (curr == lineno ? ' >> ' : '    ')
      + curr
      + '| '
      + line;
  }).join('\n');

  // Alter exception message
  err.path = filename;
  err.message = (filename || 'ejs') + ':'
    + lineno + '\n'
    + context + '\n\n'
    + err.message;

  throw err;
};
escapeFn = escapeFn || function (markup) {
  return markup == undefined
    ? ''
    : String(markup)
      .replace(_MATCH_HTML, encode_char);
};
var _ENCODE_HTML_RULES = {
      "&": "&amp;"
    , "<": "&lt;"
    , ">": "&gt;"
    , '"': "&#34;"
    , "'": "&#39;"
    }
  , _MATCH_HTML = /[&<>'"]/g;
function encode_char(c) {
  return _ENCODE_HTML_RULES[c] || c;
};
;
var __line = 1
  , __lines = "<p class=\"errorMessage\">\n    <%= errorMessage || '' %>\n</p>"
  , __filename = undefined;
try {
  var __output = "";
  function __append(s) { if (s !== undefined && s !== null) __output += s }
  with (locals || {}) {
    ; __append("<p class=\"errorMessage\">\n    ")
    ; __line = 2
    ; __append(escapeFn( errorMessage || '' ))
    ; __append("\n</p>")
    ; __line = 3
  }
  return __output;
} catch (e) {
  rethrow(e, __lines, __filename, __line, escapeFn);
}

}

ejs.views_includes_footer = function(locals, escapeFn, include = ejs.views_include(locals), rethrow
) {
rethrow = rethrow || function rethrow(err, str, flnm, lineno, esc) {
  var lines = str.split('\n');
  var start = Math.max(lineno - 3, 0);
  var end = Math.min(lines.length, lineno + 3);
  var filename = esc(flnm);
  // Error context
  var context = lines.slice(start, end).map(function (line, i){
    var curr = i + start + 1;
    return (curr == lineno ? ' >> ' : '    ')
      + curr
      + '| '
      + line;
  }).join('\n');

  // Alter exception message
  err.path = filename;
  err.message = (filename || 'ejs') + ':'
    + lineno + '\n'
    + context + '\n\n'
    + err.message;

  throw err;
};
escapeFn = escapeFn || function (markup) {
  return markup == undefined
    ? ''
    : String(markup)
      .replace(_MATCH_HTML, encode_char);
};
var _ENCODE_HTML_RULES = {
      "&": "&amp;"
    , "<": "&lt;"
    , ">": "&gt;"
    , '"': "&#34;"
    , "'": "&#39;"
    }
  , _MATCH_HTML = /[&<>'"]/g;
function encode_char(c) {
  return _ENCODE_HTML_RULES[c] || c;
};
;
var __line = 1
  , __lines = "<!--\n    Web Atelier 2023\n    Re-take Project\n    Arcane Convergence\n\n    Footer View Fragment\n\n    Author: Massimo Abderhalden\n\n-->\n<footer class=\"description\" id=\"long-description\">\n    <p>Welcome to Arcane Convergence! Join the magical world of strategy and battles. Summon powerful creatures, cast spells, and conquer your opponents in epic card duels. Are you ready to become the ultimate card master?</p>\n</footer>\n\n<footer class=\"description\" id=\"short-description\">\n    <p>Welcome to Arcane Convergence!</p>\n</footer>"
  , __filename = undefined;
try {
  var __output = "";
  function __append(s) { if (s !== undefined && s !== null) __output += s }
  with (locals || {}) {
    ; __append("<!--\n    Web Atelier 2023\n    Re-take Project\n    Arcane Convergence\n\n    Footer View Fragment\n\n    Author: Massimo Abderhalden\n\n-->\n<footer class=\"description\" id=\"long-description\">\n    <p>Welcome to Arcane Convergence! Join the magical world of strategy and battles. Summon powerful creatures, cast spells, and conquer your opponents in epic card duels. Are you ready to become the ultimate card master?</p>\n</footer>\n\n<footer class=\"description\" id=\"short-description\">\n    <p>Welcome to Arcane Convergence!</p>\n</footer>")
    ; __line = 17
  }
  return __output;
} catch (e) {
  rethrow(e, __lines, __filename, __line, escapeFn);
}

}

ejs.views_includes_scripts = function(locals, escapeFn, include = ejs.views_include(locals), rethrow
) {
rethrow = rethrow || function rethrow(err, str, flnm, lineno, esc) {
  var lines = str.split('\n');
  var start = Math.max(lineno - 3, 0);
  var end = Math.min(lines.length, lineno + 3);
  var filename = esc(flnm);
  // Error context
  var context = lines.slice(start, end).map(function (line, i){
    var curr = i + start + 1;
    return (curr == lineno ? ' >> ' : '    ')
      + curr
      + '| '
      + line;
  }).join('\n');

  // Alter exception message
  err.path = filename;
  err.message = (filename || 'ejs') + ':'
    + lineno + '\n'
    + context + '\n\n'
    + err.message;

  throw err;
};
escapeFn = escapeFn || function (markup) {
  return markup == undefined
    ? ''
    : String(markup)
      .replace(_MATCH_HTML, encode_char);
};
var _ENCODE_HTML_RULES = {
      "&": "&amp;"
    , "<": "&lt;"
    , ">": "&gt;"
    , '"': "&#34;"
    , "'": "&#39;"
    }
  , _MATCH_HTML = /[&<>'"]/g;
function encode_char(c) {
  return _ENCODE_HTML_RULES[c] || c;
};
;
var __line = 1
  , __lines = "<script src=\"/js/api-client.js\"></script>\n<script src=\"/js/ejs.min.js\"></script>\n<script src=\"/js/views.js\"></script>\n<script src=\"/socket.io/socket.io.js\"></script>\n<script src=\"/js/routes.js\"></script>\n<script src=\"/js/svg.min.js\"></script>\n<script src=\"/js/cards_game.js\"></script>\n<script src=\"/js/game_logic.js\"></script>"
  , __filename = undefined;
try {
  var __output = "";
  function __append(s) { if (s !== undefined && s !== null) __output += s }
  with (locals || {}) {
    ; __append("<script src=\"/js/api-client.js\"></script>\n<script src=\"/js/ejs.min.js\"></script>\n<script src=\"/js/views.js\"></script>\n<script src=\"/socket.io/socket.io.js\"></script>\n<script src=\"/js/routes.js\"></script>\n<script src=\"/js/svg.min.js\"></script>\n<script src=\"/js/cards_game.js\"></script>\n<script src=\"/js/game_logic.js\"></script>")
    ; __line = 8
  }
  return __output;
} catch (e) {
  rethrow(e, __lines, __filename, __line, escapeFn);
}

}

ejs.views_login = function(locals, escapeFn, include = ejs.views_include(locals), rethrow
) {
rethrow = rethrow || function rethrow(err, str, flnm, lineno, esc) {
  var lines = str.split('\n');
  var start = Math.max(lineno - 3, 0);
  var end = Math.min(lines.length, lineno + 3);
  var filename = esc(flnm);
  // Error context
  var context = lines.slice(start, end).map(function (line, i){
    var curr = i + start + 1;
    return (curr == lineno ? ' >> ' : '    ')
      + curr
      + '| '
      + line;
  }).join('\n');

  // Alter exception message
  err.path = filename;
  err.message = (filename || 'ejs') + ':'
    + lineno + '\n'
    + context + '\n\n'
    + err.message;

  throw err;
};
escapeFn = escapeFn || function (markup) {
  return markup == undefined
    ? ''
    : String(markup)
      .replace(_MATCH_HTML, encode_char);
};
var _ENCODE_HTML_RULES = {
      "&": "&amp;"
    , "<": "&lt;"
    , ">": "&gt;"
    , '"': "&#34;"
    , "'": "&#39;"
    }
  , _MATCH_HTML = /[&<>'"]/g;
function encode_char(c) {
  return _ENCODE_HTML_RULES[c] || c;
};
;
var __line = 1
  , __lines = "<!--\n    Web Atelier 2023\n    Re-take Project\n    Arcane Convergence\n\n    Login View\n\n    Author: Massimo Abderhalden\n\n-->\n<html>\n<head>\n  <title>Login Page</title>\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <link rel=\"stylesheet\" href=\"/css/login.css\">\n  <link rel=\"stylesheet\" href=\"/css/styles.css\">\n</head>\n<body>\n\n    <div class=\"login-background\"></div>\n    <div class=\"page-title\">Arcane Convergence</div>\n\n  <div id=\"login-container\" class=\"container\">\n    <div class=\"login-box\">\n      <h2>Welcome Back!</h2>\n\n      <form id=\"loginForm\" method=\"post\" action=\"/game/options\">\n        <label for=\"username\">Username</label>\n        <input type=\"text\" id=\"username\" name=\"username\" placeholder=\"Enter your username\" required>\n        \n        <label for=\"password\">Password</label>\n        <input type=\"password\" id=\"password\" name=\"password\" placeholder=\"Enter your password\" required>\n\n        <%- include(\"includes/error_message\") %>\n        \n        <input type=\"submit\" id=\"login\" value=\"Login\" class=\"submit\" />\n      </form>\n      \n      <p class=\"switch-box\">Don't have an account? <a href=\"register.html\">Sign up</a></p>\n    </div>\n  </div>\n\n  <%- include(\"includes/footer\") %>\n\n  <%- include (\"includes/scripts\") %>\n\n</body>\n</html>"
  , __filename = undefined;
try {
  var __output = "";
  function __append(s) { if (s !== undefined && s !== null) __output += s }
  with (locals || {}) {
    ; __append("<!--\n    Web Atelier 2023\n    Re-take Project\n    Arcane Convergence\n\n    Login View\n\n    Author: Massimo Abderhalden\n\n-->\n<html>\n<head>\n  <title>Login Page</title>\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <link rel=\"stylesheet\" href=\"/css/login.css\">\n  <link rel=\"stylesheet\" href=\"/css/styles.css\">\n</head>\n<body>\n\n    <div class=\"login-background\"></div>\n    <div class=\"page-title\">Arcane Convergence</div>\n\n  <div id=\"login-container\" class=\"container\">\n    <div class=\"login-box\">\n      <h2>Welcome Back!</h2>\n\n      <form id=\"loginForm\" method=\"post\" action=\"/game/options\">\n        <label for=\"username\">Username</label>\n        <input type=\"text\" id=\"username\" name=\"username\" placeholder=\"Enter your username\" required>\n        \n        <label for=\"password\">Password</label>\n        <input type=\"password\" id=\"password\" name=\"password\" placeholder=\"Enter your password\" required>\n\n        ")
    ; __line = 34
    ; __append( include("includes/error_message") )
    ; __append("\n        \n        <input type=\"submit\" id=\"login\" value=\"Login\" class=\"submit\" />\n      </form>\n      \n      <p class=\"switch-box\">Don't have an account? <a href=\"register.html\">Sign up</a></p>\n    </div>\n  </div>\n\n  ")
    ; __line = 43
    ; __append( include("includes/footer") )
    ; __append("\n\n  ")
    ; __line = 45
    ; __append( include ("includes/scripts") )
    ; __append("\n\n</body>\n</html>")
    ; __line = 48
  }
  return __output;
} catch (e) {
  rethrow(e, __lines, __filename, __line, escapeFn);
}

}

ejs.views_options = function(locals, escapeFn, include = ejs.views_include(locals), rethrow
) {
rethrow = rethrow || function rethrow(err, str, flnm, lineno, esc) {
  var lines = str.split('\n');
  var start = Math.max(lineno - 3, 0);
  var end = Math.min(lines.length, lineno + 3);
  var filename = esc(flnm);
  // Error context
  var context = lines.slice(start, end).map(function (line, i){
    var curr = i + start + 1;
    return (curr == lineno ? ' >> ' : '    ')
      + curr
      + '| '
      + line;
  }).join('\n');

  // Alter exception message
  err.path = filename;
  err.message = (filename || 'ejs') + ':'
    + lineno + '\n'
    + context + '\n\n'
    + err.message;

  throw err;
};
escapeFn = escapeFn || function (markup) {
  return markup == undefined
    ? ''
    : String(markup)
      .replace(_MATCH_HTML, encode_char);
};
var _ENCODE_HTML_RULES = {
      "&": "&amp;"
    , "<": "&lt;"
    , ">": "&gt;"
    , '"': "&#34;"
    , "'": "&#39;"
    }
  , _MATCH_HTML = /[&<>'"]/g;
function encode_char(c) {
  return _ENCODE_HTML_RULES[c] || c;
};
;
var __line = 1
  , __lines = "<!--\n    Web Atelier 2023\n    Re-take Project\n    Arcane Convergence\n\n    Options View\n\n    Author: Massimo Abderhalden\n\n-->\n\n<html>\n\n<head>\n  <title>Arcane Convergence - Options</title>\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <link rel=\"stylesheet\" href=\"/css/options.css\">\n  <link rel=\"stylesheet\" href=\"/css/styles.css\">\n</head>\n\n<body>\n  <div class=\"background\"></div>\n  <h1 class=\"page-title\">Arcane Convergence</h1>\n\n  <div id=\"option-buttons\">\n    <form action=\"/game/cards_game\" method=\"post\">\n      <input class=\"user\" type=\"hidden\" name=\"user\" value=<%- JSON.stringify(user) %> />\n      <input class=\"options\" id=\"start-game\" type=\"submit\" value=\"Start Game\" />\n    </form>\n\n    <form action=\"/game/profile\" method=\"post\">\n      <input class=\"user\" type=\"hidden\" name=\"user\" value=<%- JSON.stringify(user) %> />\n      <input class=\"options\" id=\"profile-settings\" type=\"submit\" value=\"Profile Settings\" />\n    </form>\n  </div>\n\n  <div class=\"ranking\">\n    <h2>Ranking List</h2>\n\n    <ul>\n      <% rankList.forEach(user=> { %>\n        <li>\n          <%= user.username %> - Rank: <%= user.rank %>\n        </li>\n        <% }) %>\n    </ul>\n\n  </div>\n\n  <%- include (\"includes/scripts\") %>\n\n</body>\n\n</html>"
  , __filename = undefined;
try {
  var __output = "";
  function __append(s) { if (s !== undefined && s !== null) __output += s }
  with (locals || {}) {
    ; __append("<!--\n    Web Atelier 2023\n    Re-take Project\n    Arcane Convergence\n\n    Options View\n\n    Author: Massimo Abderhalden\n\n-->\n\n<html>\n\n<head>\n  <title>Arcane Convergence - Options</title>\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <link rel=\"stylesheet\" href=\"/css/options.css\">\n  <link rel=\"stylesheet\" href=\"/css/styles.css\">\n</head>\n\n<body>\n  <div class=\"background\"></div>\n  <h1 class=\"page-title\">Arcane Convergence</h1>\n\n  <div id=\"option-buttons\">\n    <form action=\"/game/cards_game\" method=\"post\">\n      <input class=\"user\" type=\"hidden\" name=\"user\" value=")
    ; __line = 27
    ; __append( JSON.stringify(user) )
    ; __append(" />\n      <input class=\"options\" id=\"start-game\" type=\"submit\" value=\"Start Game\" />\n    </form>\n\n    <form action=\"/game/profile\" method=\"post\">\n      <input class=\"user\" type=\"hidden\" name=\"user\" value=")
    ; __line = 32
    ; __append( JSON.stringify(user) )
    ; __append(" />\n      <input class=\"options\" id=\"profile-settings\" type=\"submit\" value=\"Profile Settings\" />\n    </form>\n  </div>\n\n  <div class=\"ranking\">\n    <h2>Ranking List</h2>\n\n    <ul>\n      ")
    ; __line = 41
    ;  rankList.forEach(user=> { 
    ; __append("\n        <li>\n          ")
    ; __line = 43
    ; __append(escapeFn( user.username ))
    ; __append(" - Rank: ")
    ; __append(escapeFn( user.rank ))
    ; __append("\n        </li>\n        ")
    ; __line = 45
    ;  }) 
    ; __append("\n    </ul>\n\n  </div>\n\n  ")
    ; __line = 50
    ; __append( include ("includes/scripts") )
    ; __append("\n\n</body>\n\n</html>")
    ; __line = 54
  }
  return __output;
} catch (e) {
  rethrow(e, __lines, __filename, __line, escapeFn);
}

}

ejs.views_profile_settings = function(locals, escapeFn, include = ejs.views_include(locals), rethrow
) {
rethrow = rethrow || function rethrow(err, str, flnm, lineno, esc) {
  var lines = str.split('\n');
  var start = Math.max(lineno - 3, 0);
  var end = Math.min(lines.length, lineno + 3);
  var filename = esc(flnm);
  // Error context
  var context = lines.slice(start, end).map(function (line, i){
    var curr = i + start + 1;
    return (curr == lineno ? ' >> ' : '    ')
      + curr
      + '| '
      + line;
  }).join('\n');

  // Alter exception message
  err.path = filename;
  err.message = (filename || 'ejs') + ':'
    + lineno + '\n'
    + context + '\n\n'
    + err.message;

  throw err;
};
escapeFn = escapeFn || function (markup) {
  return markup == undefined
    ? ''
    : String(markup)
      .replace(_MATCH_HTML, encode_char);
};
var _ENCODE_HTML_RULES = {
      "&": "&amp;"
    , "<": "&lt;"
    , ">": "&gt;"
    , '"': "&#34;"
    , "'": "&#39;"
    }
  , _MATCH_HTML = /[&<>'"]/g;
function encode_char(c) {
  return _ENCODE_HTML_RULES[c] || c;
};
;
var __line = 1
  , __lines = "<!--\n    Web Atelier 2023\n    Re-take Project\n    Arcane Convergence\n\n    Profile Settings View\n\n    Author: Massimo Abderhalden\n\n-->\n<html>\n<head>\n  <title>Profile Settings</title>\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <link rel=\"stylesheet\" href=\"/css/profile-settings.css\">\n  <link rel=\"stylesheet\" href=\"/css/styles.css\">\n</head>\n\n<body>\n  <div class=\"background\"></div>\n  <h1>Profile Settings</h1>\n\n  <div id=\"profile-image-container\">\n    <img id=\"profile-image\" src=<%- user.propic %> alt=\"Profile Picture\">\n  </div>\n\n  <form id=\"profile-form\" method=\"post\" <%- `action=\"/game/options?_method=PUT\"` %>>\n\n    <label for=\"username\">New username:</label>\n    <input type=\"text\" id=\"username\" class=\"field\" placeholder=\"<%- user.username %>\" name=\"username\" />\n\n    <label for=\"profile-picture\">Profile Picture:</label>\n    <input type=\"file\" id=\"profile-picture\" class=\"field\" name=\"propic\" />\n\n    <label for=\"newPassword\">New password:</label>\n    <input type=\"password\" id=\"newPassword\" class=\"field\" name=\"newPassword\" />\n\n    <label for=\"confirmPassword\">Confirm Password:</label>\n    <input type=\"password\" id=\"confirmPassword\" class=\"field\" name=\"confirmPassword\" />\n\n    <input class=\"user\" type=\"hidden\" name=\"user\" value= <%- JSON.stringify(user) %> />\n\n    <%- include(\"includes/error_message\") %>\n\n    <input type=\"submit\" id=\"save-changes\" class=\"options\" value=\"Save Changes\" />\n  </form>\n\n  <form method=\"post\" action=\"/game/back_to_options\">\n    <input class=\"user\" type=\"hidden\" name=\"user\" value= <%- JSON.stringify(user) %> />\n    <input type=\"submit\" id=\"go-back\" class=\"options\" value=\"Go back\" />\n  </form>\n\n  <%- include (\"includes/scripts\") %>\n\n</body>\n</html>"
  , __filename = undefined;
try {
  var __output = "";
  function __append(s) { if (s !== undefined && s !== null) __output += s }
  with (locals || {}) {
    ; __append("<!--\n    Web Atelier 2023\n    Re-take Project\n    Arcane Convergence\n\n    Profile Settings View\n\n    Author: Massimo Abderhalden\n\n-->\n<html>\n<head>\n  <title>Profile Settings</title>\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <link rel=\"stylesheet\" href=\"/css/profile-settings.css\">\n  <link rel=\"stylesheet\" href=\"/css/styles.css\">\n</head>\n\n<body>\n  <div class=\"background\"></div>\n  <h1>Profile Settings</h1>\n\n  <div id=\"profile-image-container\">\n    <img id=\"profile-image\" src=")
    ; __line = 24
    ; __append( user.propic )
    ; __append(" alt=\"Profile Picture\">\n  </div>\n\n  <form id=\"profile-form\" method=\"post\" ")
    ; __line = 27
    ; __append( `action="/game/options?_method=PUT"` )
    ; __append(">\n\n    <label for=\"username\">New username:</label>\n    <input type=\"text\" id=\"username\" class=\"field\" placeholder=\"")
    ; __line = 30
    ; __append( user.username )
    ; __append("\" name=\"username\" />\n\n    <label for=\"profile-picture\">Profile Picture:</label>\n    <input type=\"file\" id=\"profile-picture\" class=\"field\" name=\"propic\" />\n\n    <label for=\"newPassword\">New password:</label>\n    <input type=\"password\" id=\"newPassword\" class=\"field\" name=\"newPassword\" />\n\n    <label for=\"confirmPassword\">Confirm Password:</label>\n    <input type=\"password\" id=\"confirmPassword\" class=\"field\" name=\"confirmPassword\" />\n\n    <input class=\"user\" type=\"hidden\" name=\"user\" value= ")
    ; __line = 41
    ; __append( JSON.stringify(user) )
    ; __append(" />\n\n    ")
    ; __line = 43
    ; __append( include("includes/error_message") )
    ; __append("\n\n    <input type=\"submit\" id=\"save-changes\" class=\"options\" value=\"Save Changes\" />\n  </form>\n\n  <form method=\"post\" action=\"/game/back_to_options\">\n    <input class=\"user\" type=\"hidden\" name=\"user\" value= ")
    ; __line = 49
    ; __append( JSON.stringify(user) )
    ; __append(" />\n    <input type=\"submit\" id=\"go-back\" class=\"options\" value=\"Go back\" />\n  </form>\n\n  ")
    ; __line = 53
    ; __append( include ("includes/scripts") )
    ; __append("\n\n</body>\n</html>")
    ; __line = 56
  }
  return __output;
} catch (e) {
  rethrow(e, __lines, __filename, __line, escapeFn);
}

}

ejs.views_register = function(locals, escapeFn, include = ejs.views_include(locals), rethrow
) {
rethrow = rethrow || function rethrow(err, str, flnm, lineno, esc) {
  var lines = str.split('\n');
  var start = Math.max(lineno - 3, 0);
  var end = Math.min(lines.length, lineno + 3);
  var filename = esc(flnm);
  // Error context
  var context = lines.slice(start, end).map(function (line, i){
    var curr = i + start + 1;
    return (curr == lineno ? ' >> ' : '    ')
      + curr
      + '| '
      + line;
  }).join('\n');

  // Alter exception message
  err.path = filename;
  err.message = (filename || 'ejs') + ':'
    + lineno + '\n'
    + context + '\n\n'
    + err.message;

  throw err;
};
escapeFn = escapeFn || function (markup) {
  return markup == undefined
    ? ''
    : String(markup)
      .replace(_MATCH_HTML, encode_char);
};
var _ENCODE_HTML_RULES = {
      "&": "&amp;"
    , "<": "&lt;"
    , ">": "&gt;"
    , '"': "&#34;"
    , "'": "&#39;"
    }
  , _MATCH_HTML = /[&<>'"]/g;
function encode_char(c) {
  return _ENCODE_HTML_RULES[c] || c;
};
;
var __line = 1
  , __lines = "<!--\n    Web Atelier 2023\n    Re-take Project\n    Arcane Convergence\n\n    Registration View\n\n    Author: Massimo Abderhalden\n\n-->\n<html>\n<head>\n  <title>Registration Page</title>\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <link rel=\"stylesheet\" href=\"/css/login.css\">\n  <link rel=\"stylesheet\" href=\"/css/styles.css\">\n</head>\n<body>\n\n  <div class=\"login-background\"></div>\n  <div class=\"page-title\">Arcane Convergence</div>\n\n  <div id=\"register-container\" class=\"container\">\n    <div class=\"login-box\">\n      <h2>Welcome!</h2>\n\n      <form id=\"registrationForm\" method=\"post\" action=\"/registration\">\n        <label for=\"username\">Username</label>\n        <input type=\"text\" id=\"username\" name=\"username\" placeholder=\"Enter your username\" required>\n        \n        <label for=\"password\">Password</label>\n        <input type=\"password\" id=\"password\" name=\"password\" placeholder=\"Choose your password\" required>\n\n        <label for=\"confirmPassword\">Confirm Password</label>\n        <input type=\"password\" id=\"confirmPassword\" name=\"confirmPassword\" placeholder=\"Confirm your password\" required>\n\n        <%- include(\"includes/error_message\") %>\n        \n        <input type=\"submit\" id=\"register\" value=\"Register\" class=\"submit\" />\n      </form>\n\n      <p class=\"switch-box\">Already have an account? <a href=\"login.html\">Sign in</a></p>\n    </div>\n  </div>\n\n  <%- include(\"includes/footer\") %>\n\n</body>\n</html>"
  , __filename = undefined;
try {
  var __output = "";
  function __append(s) { if (s !== undefined && s !== null) __output += s }
  with (locals || {}) {
    ; __append("<!--\n    Web Atelier 2023\n    Re-take Project\n    Arcane Convergence\n\n    Registration View\n\n    Author: Massimo Abderhalden\n\n-->\n<html>\n<head>\n  <title>Registration Page</title>\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <link rel=\"stylesheet\" href=\"/css/login.css\">\n  <link rel=\"stylesheet\" href=\"/css/styles.css\">\n</head>\n<body>\n\n  <div class=\"login-background\"></div>\n  <div class=\"page-title\">Arcane Convergence</div>\n\n  <div id=\"register-container\" class=\"container\">\n    <div class=\"login-box\">\n      <h2>Welcome!</h2>\n\n      <form id=\"registrationForm\" method=\"post\" action=\"/registration\">\n        <label for=\"username\">Username</label>\n        <input type=\"text\" id=\"username\" name=\"username\" placeholder=\"Enter your username\" required>\n        \n        <label for=\"password\">Password</label>\n        <input type=\"password\" id=\"password\" name=\"password\" placeholder=\"Choose your password\" required>\n\n        <label for=\"confirmPassword\">Confirm Password</label>\n        <input type=\"password\" id=\"confirmPassword\" name=\"confirmPassword\" placeholder=\"Confirm your password\" required>\n\n        ")
    ; __line = 37
    ; __append( include("includes/error_message") )
    ; __append("\n        \n        <input type=\"submit\" id=\"register\" value=\"Register\" class=\"submit\" />\n      </form>\n\n      <p class=\"switch-box\">Already have an account? <a href=\"login.html\">Sign in</a></p>\n    </div>\n  </div>\n\n  ")
    ; __line = 46
    ; __append( include("includes/footer") )
    ; __append("\n\n</body>\n</html>")
    ; __line = 49
  }
  return __output;
} catch (e) {
  rethrow(e, __lines, __filename, __line, escapeFn);
}

}

ejs.views_waiting_room = function(locals, escapeFn, include = ejs.views_include(locals), rethrow
) {
rethrow = rethrow || function rethrow(err, str, flnm, lineno, esc) {
  var lines = str.split('\n');
  var start = Math.max(lineno - 3, 0);
  var end = Math.min(lines.length, lineno + 3);
  var filename = esc(flnm);
  // Error context
  var context = lines.slice(start, end).map(function (line, i){
    var curr = i + start + 1;
    return (curr == lineno ? ' >> ' : '    ')
      + curr
      + '| '
      + line;
  }).join('\n');

  // Alter exception message
  err.path = filename;
  err.message = (filename || 'ejs') + ':'
    + lineno + '\n'
    + context + '\n\n'
    + err.message;

  throw err;
};
escapeFn = escapeFn || function (markup) {
  return markup == undefined
    ? ''
    : String(markup)
      .replace(_MATCH_HTML, encode_char);
};
var _ENCODE_HTML_RULES = {
      "&": "&amp;"
    , "<": "&lt;"
    , ">": "&gt;"
    , '"': "&#34;"
    , "'": "&#39;"
    }
  , _MATCH_HTML = /[&<>'"]/g;
function encode_char(c) {
  return _ENCODE_HTML_RULES[c] || c;
};
;
var __line = 1
  , __lines = "<h1> <%= msg %> </h1>"
  , __filename = undefined;
try {
  var __output = "";
  function __append(s) { if (s !== undefined && s !== null) __output += s }
  with (locals || {}) {
    ; __append("<h1> ")
    ; __append(escapeFn( msg ))
    ; __append(" </h1>")
  }
  return __output;
} catch (e) {
  rethrow(e, __lines, __filename, __line, escapeFn);
}

}