/* Small progressive enhancements shared across every page. */
(function ($) {
  "use strict";

  function setCurrentYear() {
    var year = new Date().getFullYear();
    document.querySelectorAll(".current-year").forEach(function (item) {
      item.textContent = year;
    });
  }

  setCurrentYear();

  // The menu works with jQuery when available and remains usable without it.
  function setupNavigation() {
    var $toggle = $(".menu-toggle");
    var $menu = $(".nav-links");

    $toggle.on("click", function () {
      var isOpen = $(this).attr("aria-expanded") === "true";
      $(this).attr("aria-expanded", String(!isOpen));
      $(this).attr("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
      $menu.toggleClass("is-open", !isOpen);
    });

    $menu.find("a").on("click", function () {
      $menu.removeClass("is-open");
      $toggle.attr("aria-expanded", "false").attr("aria-label", "Open navigation menu");
    });

    $(document).on("keydown", function (event) {
      if (event.key === "Escape" && $menu.hasClass("is-open")) {
        $menu.removeClass("is-open");
        $toggle.attr("aria-expanded", "false").attr("aria-label", "Open navigation menu").trigger("focus");
      }
    });

    // Give cards a small pointer response while preserving the CSS hover state.
    $(".interest-card").on("mouseenter", function () {
      $(this).addClass("is-hovered");
    }).on("mouseleave", function () {
      $(this).removeClass("is-hovered");
    });
  }

  if (window.jQuery) {
    $(setupNavigation);
  } else {
    // CDN outage fallback: mobile navigation still works without jQuery.
    document.addEventListener("DOMContentLoaded", function () {
      var toggle = document.querySelector(".menu-toggle");
      var menu = document.querySelector(".nav-links");
      if (!toggle || !menu) return;
      toggle.addEventListener("click", function () {
        var open = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!open));
        toggle.setAttribute("aria-label", open ? "Open navigation menu" : "Close navigation menu");
        menu.classList.toggle("is-open", !open);
      });
      menu.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          menu.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
          toggle.setAttribute("aria-label", "Open navigation menu");
        });
      });
    });
  }
})(window.jQuery);
