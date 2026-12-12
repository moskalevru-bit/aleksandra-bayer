/* Сайт «Байер из Китая»: меню, галочка согласия, демо-отправка, появление блоков. */

(function () {
  "use strict";

  // Меню на телефоне
  var burger = document.querySelector("[data-burger]");
  var nav = document.getElementById("nav");

  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        nav.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Галочка согласия: без неё кнопка не работает
  var form = document.getElementById("lead-form");
  var consent = document.getElementById("consent");
  var submit = document.getElementById("lead-submit");
  var msg = document.getElementById("form-msg");

  if (form && consent && submit) {
    consent.addEventListener("change", function () {
      submit.disabled = !consent.checked;
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!consent.checked) {
        submit.disabled = true;
        return;
      }

      // Демо-режим: данные никуда не отправляются.
      if (msg) {
        msg.textContent = "Демо-режим: заявка не отправлена. На живом сайте здесь будет подтверждение и связь с менеджером.";
        msg.classList.remove("is-hidden");
      }
      form.reset();
      submit.disabled = true;
      if (msg) msg.scrollIntoView({ block: "nearest" });
    });
  }

  // Год в подвале
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Появление блоков при прокрутке
  var items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  var revealOff = new URLSearchParams(location.search).get("reveal") === "off";

  if (revealOff || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    items.forEach(function (el) { el.classList.add("is-visible"); });
    return;
  }

  // Страховка: если наблюдатель не сработал, показываем всё через 2,5 секунды.
  setTimeout(function () {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  }, 2500);

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

  items.forEach(function (el) { observer.observe(el); });
})();

