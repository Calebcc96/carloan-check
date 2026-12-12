// One place to change site settings. Leave support empty to hide the tip button.
window.SITE = {
  support: "https://ko-fi.com/carloancheck", // e.g. "https://ko-fi.com/yourname" or "https://buymeacoffee.com/yourname"
  supportLabel: "Buy me a coffee"
};
document.addEventListener("DOMContentLoaded", function () {
  var s = window.SITE.support;
  document.querySelectorAll(".support").forEach(function (el) {
    if (!s) return;
    var a = el.querySelector("a");
    a.href = s; a.textContent = window.SITE.supportLabel;
    el.style.display = "block";
  });
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
});
