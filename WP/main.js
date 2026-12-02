var about = document.getElementsByClassName("about")[0];
if (about) {
  about.style.cursor = "pointer";
  about.onclick = function() {
    window.location.href = "about.html";
  };
}

var about = document.getElementsByClassName("members")[0];
if (members) {
  members.style.cursor = "pointer";
  members.onclick = function() {
    window.location.href = "members.html";
  };
}

var login = document.getElementsByClassName("login")[0];
if (login) {
  login.style.cursor = "pointer";
  login.onclick = function() {
    window.location.href = "login.html";
  };
}
