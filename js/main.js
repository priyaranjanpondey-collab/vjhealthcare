// VJ Healthcare — site scripts
(function () {
  var WA_NUMBER = "919625699108";

  // Mobile menu
  var toggle = document.querySelector(".menu-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { links.classList.remove("open"); });
    });
  }

  // FAQ accordion
  document.querySelectorAll(".faq-item").forEach(function (item) {
    var btn = item.querySelector(".faq-q");
    var ans = item.querySelector(".faq-a");
    btn.addEventListener("click", function () {
      var isOpen = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      ans.style.maxHeight = isOpen ? ans.scrollHeight + "px" : 0;
    });
  });

  // Reveal on scroll
  var els = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add("in"); });
  }

  // Pre-select treatment from ?treatment= in URL
  var params = new URLSearchParams(window.location.search);
  var pre = params.get("treatment");
  var sel = document.getElementById("treatment");
  if (pre && sel) {
    Array.prototype.forEach.call(sel.options, function (o) {
      if (o.value.toLowerCase() === pre.toLowerCase()) sel.value = o.value;
    });
  }

  // Enquiry form -> opens WhatsApp with a pre-filled message (no server needed)
  var form = document.getElementById("enquiry-form");
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var d = new FormData(form);
      var msg =
        "Hello VJ Healthcare, I would like a free consultation.\n\n" +
        "Name: " + (d.get("name") || "") + "\n" +
        "Phone: " + (d.get("phone") || "") + "\n" +
        (d.get("email") ? "Email: " + d.get("email") + "\n" : "") +
        "Country/City: " + (d.get("country") || "") + "\n" +
        "Treatment: " + (d.get("treatment") || "") + "\n" +
        "Preferred city: " + (d.get("city") || "") + "\n" +
        (d.get("message") ? "Details: " + d.get("message") : "");
      window.open("https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
      var ok = document.getElementById("form-success");
      if (ok) ok.hidden = false;
      form.reset();
    });
  }

  // Email option for the enquiry form
  var emailBtn = document.getElementById("email-submit");
  if (form && emailBtn) {
    emailBtn.addEventListener("click", function () {
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var d = new FormData(form);
      var body =
        "Name: " + (d.get("name") || "") + "\n" +
        "Phone: " + (d.get("phone") || "") + "\n" +
        "Email: " + (d.get("email") || "") + "\n" +
        "Country/City: " + (d.get("country") || "") + "\n" +
        "Treatment: " + (d.get("treatment") || "") + "\n" +
        "Preferred city: " + (d.get("city") || "") + "\n\n" +
        (d.get("message") || "");
      window.location.href = "mailto:drvsyadav84@gmail.com?subject=" +
        encodeURIComponent("Free consultation enquiry - " + (d.get("name") || "")) +
        "&body=" + encodeURIComponent(body);
    });
  }

  // Play one testimonial video at a time
  var vids = document.querySelectorAll("video");
  vids.forEach(function (v) {
    v.addEventListener("play", function () {
      vids.forEach(function (o) { if (o !== v) o.pause(); });
    });
  });

  // Footer year
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
