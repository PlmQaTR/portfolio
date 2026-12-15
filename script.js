// Builds the whole page from the PORTFOLIO data in data.js.
// You normally don't need to edit this file.
(function () {
  var d = PORTFOLIO;
  var $ = function (id) { return document.getElementById(id); };

  // Escape text so symbols like < and & show correctly and can't break the page
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function tags(list) {
    return '<ul class="tags">' + list.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>";
  }
  function points(list) {
    return '<ul class="points">' + list.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>";
  }

  // ----- Header and hero -----
  document.title = d.name + " | Portfolio";
  $("logo").textContent = d.name;
  $("heroIntro").textContent = d.intro;
  $("heroHeadline").textContent = d.headline;
  $("heroTagline").textContent = d.tagline;
  $("footName").textContent = d.name;
  $("year").textContent = new Date().getFullYear();
  if (d.resumeUrl) {
    $("heroCta").insertAdjacentHTML("beforeend",
      '<a class="btn" href="' + esc(d.resumeUrl) + '" target="_blank" rel="noopener">Resume (PDF)</a>');
  }
  if (d.now) {
    $("nowCard").innerHTML =
      '<p class="label"><span class="pulse" aria-hidden="true"></span>Building right now</p>' +
      '<p class="title">' + esc(d.now.title) + "</p><p>" + esc(d.now.text) + "</p>";
  } else {
    $("nowCard").hidden = true;
  }

  // ----- About -----
  $("aboutText").innerHTML = d.about.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
  $("facts").innerHTML = d.facts.map(function (f) {
    return "<div><dt>" + esc(f.label) + "</dt><dd>" + esc(f.value) + "</dd></div>";
  }).join("") + (d.resumeUrl
    ? '<div class="resume-row"><a class="btn solid" href="' + esc(d.resumeUrl) + '" target="_blank" rel="noopener">Download resume</a></div>'
    : "");

  // ----- Skills -----
  $("skillsGrid").innerHTML = d.skills.map(function (g) {
    return '<div class="skill-group"><h3>' + esc(g.group) + "</h3>" + tags(g.items) + "</div>";
  }).join("");

  // ----- Projects -----
  function howPanel(h) {
    if (!h) return "";
    var inner = "";
    if (h.type === "bars") {
      var max = Math.max.apply(null, h.bars.map(function (b) { return b.value; }));
      var min = Math.min.apply(null, h.bars.map(function (b) { return b.value; }));
      inner = '<div class="bars">' + h.bars.map(function (b) {
        var w = (b.value / max * 100).toFixed(1) + "%";
        return '<div><div class="bar-label"><span>' + esc(b.label) + "</span><b>" + esc(b.value) + "</b></div>" +
          '<div class="track"><div class="fill' + (b.value === min ? " best" : "") + '" style="--w:' + w + '"></div></div></div>';
      }).join("") + "</div>";
      if (h.result) inner += '<p class="result">' + esc(h.result) + " <small>" + esc(h.resultLabel || "") + "</small></p>";
      if (h.note) inner += '<p class="note">' + esc(h.note) + "</p>";
    } else {
      inner = '<ol class="flow">' + h.steps.map(function (s) {
        return "<li" + (s.gate ? ' class="gate"' : "") + "><b>" + esc(s.title) + "</b><span>" + esc(s.text) + "</span></li>";
      }).join("") + "</ol>";
    }
    return '<div class="how"><h4>' + esc(h.title) + "</h4>" + inner + "</div>";
  }

  function gallery(p) {
    var imgs = p.images || [];
    var thumbs = imgs.length > 1
      ? '<div class="thumbs">' + imgs.map(function (src, i) {
          return '<button class="thumb' + (i ? "" : " active") + '" data-src="' + esc(src) + '" aria-label="Show screenshot ' + (i + 1) + ' of ' + esc(p.title) + '">' +
            '<img src="' + esc(src) + '" alt="" loading="lazy"></button>';
        }).join("") + "</div>"
      : "";
    return '<div class="gallery"><button class="shot-main" data-src="' + esc(imgs[0]) + '" aria-label="View larger screenshot of ' + esc(p.title) + '">' +
      '<img src="' + esc(imgs[0]) + '" alt="Screenshot of ' + esc(p.title) + '" loading="lazy"></button>' + thumbs + "</div>";
  }

  $("projectsList").innerHTML = d.projects.filter(function (p) { return !p.hidden; }).map(function (p) {
    var hasImages = p.images && p.images.length;
    var links = "";
    if (p.repo) links += '<a href="' + esc(p.repo) + '" target="_blank" rel="noopener">View code</a>';
    if (p.live) links += '<a href="' + esc(p.live) + '" target="_blank" rel="noopener">Try it live</a>';
    var body =
      '<div class="project-body">' +
        '<p class="context">' + esc(p.context) + (p.status ? '<span class="wip">' + esc(p.status) + "</span>" : "") + "</p>" +
        "<h3>" + esc(p.title) + "</h3>" +
        p.description.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") +
        tags(p.tags) +
        (links ? '<div class="links">' + links + "</div>" : "") +
        (hasImages && p.how ? '<details class="how-toggle"><summary>How it works</summary>' + howPanel(p.how) + "</details>" : "") +
      "</div>";
    var media = '<div class="project-media">' + (hasImages ? gallery(p) : howPanel(p.how)) + "</div>";
    return '<article class="project">' + body + media + "</article>";
  }).join("");

  // Switch screenshots and open them larger
  var lightbox = $("lightbox"), lbImg = $("lightboxImg"), lastFocus = null;
  function openLightbox(src, alt) {
    lastFocus = document.activeElement;
    lbImg.src = src; lbImg.alt = alt || "";
    lightbox.hidden = false;
    $("lightboxClose").focus();
  }
  function closeLightbox() {
    lightbox.hidden = true;
    if (lastFocus) lastFocus.focus();
  }
  lightbox.addEventListener("click", closeLightbox);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !lightbox.hidden) closeLightbox(); });
  $("projectsList").addEventListener("click", function (e) {
    var thumb = e.target.closest(".thumb");
    if (thumb) {
      var g = thumb.closest(".gallery"), main = g.querySelector(".shot-main");
      main.dataset.src = thumb.dataset.src;
      main.querySelector("img").src = thumb.dataset.src;
      g.querySelectorAll(".thumb").forEach(function (t) { t.classList.toggle("active", t === thumb); });
      return;
    }
    var shot = e.target.closest(".shot-main");
    if (shot) openLightbox(shot.dataset.src, shot.querySelector("img").alt);
  });

  // ----- Education, experience, activities -----
  function timeline(items) {
    return items.map(function (e) {
      return '<li><div class="entry-head"><h3>' + esc(e.title) + '</h3><span class="period">' + esc(e.period) + "</span></div>" +
        '<p class="org">' + esc(e.org) + "</p>" + points(e.points) + "</li>";
    }).join("");
  }
  $("educationList").innerHTML = timeline(d.education);
  $("experienceList").innerHTML = timeline(d.experience);
  $("activitiesGrid").innerHTML = d.activities.map(function (a) {
    return '<div class="activity"><h3>' + esc(a.title) + "</h3>" +
      '<p class="meta">' + esc(a.role) + ", " + esc(a.period) + "</p>" + points(a.points) + "</div>";
  }).join("");

  // ----- Contact -----
  var c = d.contact, s = [];
  $("contactIntro").textContent = c.intro;
  if (c.email) s.push('<a class="btn solid" href="mailto:' + esc(c.email) + '">Email me</a>');
  if (c.linkedin) s.push('<a class="btn" href="' + esc(c.linkedin) + '" target="_blank" rel="noopener">LinkedIn</a>');
  if (c.github) s.push('<a class="btn" href="' + esc(c.github) + '" target="_blank" rel="noopener">GitHub</a>');
  if (d.resumeUrl) s.push('<a class="btn" href="' + esc(d.resumeUrl) + '" target="_blank" rel="noopener">Resume (PDF)</a>');
  $("socials").innerHTML = s.join("");

  // ----- Light / dark mode -----
  $("themeBtn").addEventListener("click", function () {
    var root = document.documentElement;
    var isDark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = isDark ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  });

  // ----- Phone menu -----
  var links = $("navLinks"), menuBtn = $("menuBtn");
  menuBtn.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  links.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { links.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
  });

  // ----- Highlight the menu link for the section on screen, and start the bar chart -----
  if ("IntersectionObserver" in window) {
    var navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.querySelectorAll("a").forEach(function (a) {
            a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id);
          });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id], footer[id]").forEach(function (sec) { navIO.observe(sec); });

    var barIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("go"); barIO.unobserve(en.target); }
      });
    }, { threshold: 0.5 });
    document.querySelectorAll(".bars").forEach(function (b) { barIO.observe(b); });
  } else {
    document.querySelectorAll(".bars").forEach(function (b) { b.classList.add("go"); });
  }
})();
