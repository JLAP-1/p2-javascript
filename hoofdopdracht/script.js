function donker() {
let title = document.getElementById("title");

title.innerHTML = "ochtend"
title.style.color = "#0b0a0a"
document.body.style.backgroundColor = "#eaeaea"
document.getElementById("emoji").innerHTML = "☀️"
}
function licht() {
let title = document.getElementById("title");

title.innerHTML = "donker"
title.style.color = "#eaeaea"
document.getElementById("emoji").innerHTML = "🌙"
document.body.style.backgroundColor = "#0b0a0a"
}