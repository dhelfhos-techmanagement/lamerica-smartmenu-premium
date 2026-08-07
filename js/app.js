(function () {
  "use strict";

  // Fade each section image in once it finishes loading, avoids a hard pop-in
  var imgs = document.querySelectorAll(".block-img");
  imgs.forEach(function (img) {
    if (img.complete) {
      img.classList.add("is-loaded");
    } else {
      img.addEventListener("load", function () {
        img.classList.add("is-loaded");
      }, { once: true });
    }
  });

  // Icon nav: smooth-scroll to the target section, offset by the sticky
  // nav bar's own height so the section title isn't hidden underneath it.
  var iconButtons = document.querySelectorAll(".icon-btn");
  var nav = document.querySelector(".icon-nav");
  var sections = Array.prototype.map.call(iconButtons, function (btn) {
    return document.getElementById(btn.getAttribute("data-target"));
  });

  iconButtons.forEach(function (btn, i) {
    btn.addEventListener("click", function () {
      var target = sections[i];
      if (!target) return;
      var navHeight = nav ? nav.offsetHeight : 0;
      var y = window.scrollY + target.getBoundingClientRect().top - navHeight;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    });
  });

  // Highlight the icon for the section currently under the sticky nav
  function updateActiveIcon() {
    var navHeight = nav ? nav.offsetHeight : 0;
    var current = null;
    for (var i = 0; i < sections.length; i++) {
      if (!sections[i]) continue;
      var top = sections[i].getBoundingClientRect().top;
      if (top - navHeight <= 1) {
        current = i;
      }
    }
    iconButtons.forEach(function (btn, i) {
      btn.classList.toggle("is-active", i === current);
    });
  }

  var ticking = false;
  window.addEventListener("scroll", function () {
    if (!ticking) {
      requestAnimationFrame(function () {
        updateActiveIcon();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  updateActiveIcon();
})();
