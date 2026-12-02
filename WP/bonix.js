window.onload = function() {
  var backBtn = document.getElementById("backbtn");

  if (backBtn) {
    backBtn.onclick = function() {
      location.href = "members.html";
    };
  }
};
