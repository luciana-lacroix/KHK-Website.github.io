(function () {
  var S = {}, data = CONTENT, page = document.body.dataset.page;
  var $ = function (id) { return document.getElementById(id); };
  var NAV = [["index", "Home"], ["about", "About Us"], ["rush", "Rush"], ["committees", "Committees"], ["members", "Members"]];
  var ARROW = '<svg class="arr" viewBox="0 0 17 17" aria-hidden="true"><path d="M3.5 8.5h10M9 4l4.5 4.5L9 13"/></svg>';
  // The Figma design's industry tags, shown until real companies are in the sheet
  var INDUSTRIES = [["Product", "Robotics", "Aerospace", "Mobility", "Research", "Energy"], ["Software", "Consulting", "Biotech", "Manufacturing", "Design", "Startups"]];

  // Sheet text is always escaped; [bracketed] text is highlighted as unfinished.
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function t(s) { return esc(s).split("{chapter}").join(esc(chapter())).replace(/\[[^\]]+\]/g, '<mark class="todo">$&</mark>'); }
  function chapter() { return S.chapter || "Kappa"; }
  function link(u) { u = String(u || "").trim(); return /^https?:\/\//i.test(u) ? esc(u) : ""; }
  function img(u) { u = String(u || "").trim(); return /^https:\/\//i.test(u) || /^images\/[\w .\/-]+$/i.test(u) ? esc(u) : ""; }
  function photo(u, label, cls) {
    var src = img(u);
    return '<div class="photo ' + (cls || "") + '">' + (src ? '<img src="' + src + '" alt="' + esc(label) + '" loading="lazy">' : "<span>Photo: " + esc(label) + "</span>") + "</div>";
  }
  // Company logos: try each source in turn; if none works, show the name.
  function logoSources(c) {
    var out = [], name = c.name.trim(), slug = name.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]/g, "");
    var own = String(c.logo || "").trim(), domain = String(c.domain || "").trim().toLowerCase();
    if (!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(domain)) domain = "";
    if (img(own)) out.push(own);
    if (/^pk_/.test(window.LOGO_KEY || "")) out.push("https://img.logo.dev/" + (domain || "name/" + encodeURIComponent(name)) + "?token=" + encodeURIComponent(LOGO_KEY) + "&size=160&format=png&fallback=404");
    if (!domain && slug) out.push("https://cdn.simpleicons.org/" + slug);
    if (domain || slug) out.push("https://www.google.com/s2/favicons?sz=128&domain=" + (domain || slug + ".com"));
    return out;
  }
  function realCompanies() { return rows("Companies").filter(function (c) { return c.name && !/\[/.test(c.name); }); }
  function company(c, i) {
    var src = logoSources(c);
    var mark = src.length ? '<img src="' + esc(src[0]) + '" data-next="' + esc(JSON.stringify(src.slice(1))) + '" alt="" referrerpolicy="origin">' : '<span class="ic">' + esc(c.name.charAt(0)) + "</span>";
    return '<li class="logo">' + mark + "<span>" + esc(c.name) + "</span></li>";
  }
  function industry(name, i) { return '<li><span class="ic k' + (i % 6) + '">' + esc(name.charAt(0)) + "</span><span>" + esc(name) + "</span></li>"; }
  function nextLogo(el) {
    var next = JSON.parse(el.dataset.next || "[]"), src = next.shift();
    if (src) { el.dataset.next = JSON.stringify(next); el.src = src; return; }
    var box = document.createElement("span");
    box.className = "ic";
    box.textContent = (el.parentElement.textContent || "?").trim().charAt(0);
    el.replaceWith(box);
  }
  function isLogo(el) { return el.matches && el.matches(".logo img"); }
  document.addEventListener("error", function (e) { if (isLogo(e.target)) nextLogo(e.target); }, true);
  document.addEventListener("load", function (e) {
    // Tiny website icons look blurry, so skip them. Vector logos can report any size.
    if (isLogo(e.target) && /s2\/favicons/.test(e.target.src) && e.target.naturalWidth < 32) nextLogo(e.target);
  }, true);
  // A tab missing from the sheet falls back to content.js.
  function rows(k) { return data[k] || CONTENT[k] || []; }
  function list(k, f) { return rows(k).map(f).join(""); }
  function put(id, html) { var el = $(id); if (el) el.innerHTML = html; }
  function isOpen() { return String(S.applications_open).toLowerCase() === "yes"; }
  function applyHref() { return link(S.apply_link) || "apply.html"; }

  function day(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || "");
    return m ? new Date(+m[1], m[2] - 1, +m[3]) : null;
  }
  function eventRow(e) {
    var d = day(e.date), u = link(e.link);
    return '<li class="event"><div class="when">' + (d ? d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }) : t(e.date || "Date TBA")) +
      "</div><div><h3>" + t(e.title) + '</h3><p class="meta">' + t([e.time, e.location].filter(Boolean).join(", ")) + "</p><p>" + t(e.description) + "</p>" +
      (u ? '<a class="textlink" href="' + u + '">Details ' + ARROW + "</a>" : "") + '</div><span class="tag">' + t(e.type) + "</span></li>";
  }
  function split(events) {
    var now = new Date(), today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var time = function (e) { var d = day(e.date); return d ? d.getTime() : Infinity; };
    var cmp = function (a, b) { var x = time(a), y = time(b); return x === y ? 0 : x - y; };
    return {
      next: events.filter(function (e) { return time(e) >= today.getTime(); }).sort(cmp),
      past: events.filter(function (e) { return time(e) < today.getTime(); }).sort(cmp).reverse()
    };
  }
  function eventList(a, empty) { return a.length ? '<ul class="events">' + a.map(eventRow).join("") + "</ul>" : "<p>" + empty + "</p>"; }

  var ICONS = {
    instagram: '<svg viewBox="0 0 16 16"><rect x="2.5" y="2.5" width="11" height="11" rx="3"/><circle cx="8" cy="8" r="2.6"/><circle cx="11.3" cy="4.7" r=".4"/></svg>',
    linkedin: '<svg viewBox="0 0 16 16"><rect x="2.5" y="2.5" width="11" height="11" rx="2"/><path d="M5.5 7v4M5.5 5.2v.1M8 11V7m0 1.6c0-1 .8-1.6 1.6-1.6S11 7.6 11 8.6V11"/></svg>',
    maize_pages: '<svg viewBox="0 0 16 16"><path d="M3 13V4.5L8 3l5 1.5V13M3 13h10M6 13V9h4v4"/></svg>'
  };

  function chrome() {
    var brand = '<img src="images/crest.svg" alt="" width="39" height="50"><span><b>KAPPA ETA KAPPA</b><small>UNIVERSITY OF MICHIGAN</small></span>';
    put("header", '<a class="brand" href="index.html" aria-label="Kappa Eta Kappa home">' + brand + "</a>" +
      '<nav id="nav" aria-label="Main">' + NAV.map(function (n) { return '<a href="' + n[0] + '.html"' + (page === n[0] ? ' aria-current="page"' : "") + ">" + n[1] + "</a>"; }).join("") +
      '<a href="#footer">Contact Us</a><a class="btn mobilecta" href="' + applyHref() + '">Apply ' + ARROW + "</a></nav>" +
      '<a class="btn navcta" href="' + applyHref() + '">Apply ' + ARROW + "</a>" +
      '<button class="menu" aria-expanded="false" aria-controls="nav">Menu</button>');
    var b = document.querySelector(".menu");
    b.onclick = function () { b.setAttribute("aria-expanded", $("nav").classList.toggle("open")); };
    $("nav").addEventListener("click", function (e) { if (e.target.closest("a")) { $("nav").classList.remove("open"); b.setAttribute("aria-expanded", "false"); } });

    var social = [["instagram", "Instagram"], ["linkedin", "LinkedIn"], ["maize_pages", "Maize Pages"]].map(function (s) {
      var u = link(S[s[0]]);
      return u ? '<a href="' + u + '" aria-label="' + s[1] + '">' + ICONS[s[0]] + "</a>" : '<span class="missing" title="Add the ' + s[1] + ' link in the sheet">' + ICONS[s[0]] + "</span>";
    }).join("");
    var mails = list("Contacts", function (c) {
      var ok = /^[^\s@]+@[^\s@]+$/.test(c.email || "");
      return "<li>" + (ok ? '<a href="mailto:' + esc(c.email) + '">' + esc(c.email) + "</a>" : t(c.label) + ": " + t(c.email)) + "</li>";
    });
    put("footer", '<div class="wrap"><div class="foot"><div><a class="footbrand" href="index.html" aria-label="Kappa Eta Kappa home">' + brand.replace('width="39" height="50"', 'width="53" height="70"') + "</a>" +
      '<p class="tagline">' + t(S.tagline) + '</p><div class="socials">' + social + "</div></div>" +
      "<div><h2>Explore</h2><ul>" + NAV.map(function (n) { return '<li><a href="' + n[0] + '.html">' + n[1] + "</a></li>"; }).join("") + '<li><a href="' + applyHref() + '">Apply</a></li></ul></div>' +
      "<div><h2>Get in touch</h2><ul>" + mails + "<li><address>" + t(S.address).replace(/\n/g, "<br>") + '</address></li><li><a class="gold" href="rush.html">Rush KHK ' + ARROW + "</a></li></ul></div></div>" +
      '<div class="footbar"><p>&copy; ' + new Date().getFullYear() + " Kappa Eta Kappa, " + esc(chapter()) + ' chapter. All rights reserved.</p><p>Made with purpose in Ann Arbor.</p></div></div>');
  }

  function render() {
    // Sheet values win; anything the sheet doesn't have yet comes from content.js.
    S = {};
    (CONTENT.Settings || []).forEach(function (r) { S[r.key] = r.value; });
    rows("Settings").forEach(function (r) { if (r.key) S[r.key] = r.value; });
    chrome();
    document.querySelectorAll("[data-s]").forEach(function (el) { el.innerHTML = t(S[el.dataset.s]); });
    document.querySelectorAll("[data-chapter]").forEach(function (el) { el.textContent = chapter(); });
    document.querySelectorAll("[data-apply]").forEach(function (el) { el.setAttribute("href", link(S.apply_link) ? S.apply_link.trim() : "apply.html"); });

    // Home
    var em = img(S.emblem);
    put("emblem", em ? '<img src="' + em + '" alt="Kappa Eta Kappa emblem">' : '<img class="crest" src="images/crest.svg" alt="Kappa Eta Kappa crest">');
    put("whophoto", photo(S.who_photo, "members working together"));
    put("joinphoto", photo(S.join_photo, "group of members on campus"));
    var cos = realCompanies();
    if (cos.length) {
      var half = Math.ceil(cos.length / 2);
      put("netrow1", cos.slice(0, cos.length > 3 ? half : cos.length).map(company).join(""));
      put("netrow2", cos.length > 3 ? cos.slice(half).map(company).join("") : "");
      put("netnote", "Where our members have worked" + (window.LOGO_KEY ? ' &middot; <a href="https://logo.dev">Logos provided by Logo.dev</a>' : ""));
    } else {
      put("netrow1", INDUSTRIES[0].map(industry).join(""));
      put("netrow2", INDUSTRIES[1].map(industry).join(""));
      put("netnote", "Representative industry fields &middot; Partner and alumni logos coming soon");
    }

    put("pillars", list("Pillars", function (p) { return '<div class="card"><h3>' + t(p.title) + "</h3><p>" + t(p.text) + "</p></div>"; }));
    put("stats", list("Stats", function (s) { return "<div><b>" + t(s.number) + "</b><span>" + t(s.label) + "</span></div>"; }));
    put("aboutphoto", photo(S.photo_3, "chapter event"));
    put("leaders", list("Leaders", function (l) {
      var u = link(l.linkedin);
      return "<li>" + photo(l.photo, l.role) + "<h3>" + t(l.name) + '</h3><p class="role">' + t(l.role) + "</p><p>" + t(l.detail) + "</p>" + (u ? '<p><a href="' + u + '">LinkedIn</a></p>' : "") + "</li>";
    }));
    put("members", list("Members", function (m) {
      var u = link(m.linkedin), who = [m.major, m.year].filter(Boolean).join(", ");
      return "<li>" + photo(m.photo, m.name) + "<h3>" + (u ? '<a href="' + u + '">' + t(m.name) + "</a>" : t(m.name)) + "</h3><p>" + t(who) + "</p></li>";
    }));
    put("membercount", rows("Members").length + " members");
    put("committeeindex", rows("Committees").map(function (c, i) { return '<li><a href="#c' + i + '">' + t(c.name) + "</a></li>"; }).join(""));
    put("committees", rows("Committees").map(function (c, i) {
      return '<article id="c' + i + '">' + photo(c.photo, c.name) + "<div><h2>" + t(c.name) + "</h2><p>" + t(c.description) + "</p><p><strong>Chair:</strong> " + t(c.chair) + "</p><ul>" +
        String(c.activities || "").split(";").filter(function (x) { return x.trim(); }).map(function (x) { return "<li>" + t(x.trim()) + "</li>"; }).join("") + "</ul></div></article>";
    }).join(""));
    put("faq", list("FAQ", function (f) { return "<details><summary>" + t(f.question) + "</summary><p>" + t(f.answer) + "</p></details>"; }));
    put("rushevents", eventList(split(rows("Events")).next, "Rush dates will be posted here soon."));
    var form = link(S.interest_form);
    put("interest", form ? '<a class="btn ghost" href="' + form + '">Interest form</a>' : "");
    put("rushstatus", isOpen() ? "Applications are open." : "Applications are closed right now.");
    if (window.khkEffects) khkEffects.refresh();
  }

  // A plain-text body avoids a CORS preflight, which Apps Script can't answer.
  function send(body) {
    return fetch(KHK_ENDPOINT, { method: "POST", body: JSON.stringify(body) }).then(function (r) { return r.json(); }).then(function (r) { if (!r.ok) throw new Error(r.error); });
  }

  function setupMail() {
    var f = $("mailform");
    if (!f) return;
    f.onsubmit = function (ev) {
      ev.preventDefault();
      var out = $("mailstatus"), btn = f.querySelector("button");
      if (!KHK_ENDPOINT) { out.textContent = "Preview only. Nothing was sent."; return; }
      btn.disabled = true; out.textContent = "Sending...";
      send({ type: "mailing", first: f.elements.first.value, last: f.elements.last.value, email: f.elements.email.value, website: f.elements.website.value }).then(function () {
        f.reset(); out.textContent = "You're on the list. Watch your inbox for KHK updates.";
      }).catch(function (e) { out.textContent = "That didn't go through. " + e.message; }).then(function () { btn.disabled = false; });
    };
  }

  // Runs once, after content settles, so a refresh can never erase someone's answers.
  function setupForm() {
    var f = $("applyform");
    if (!f) return;
    var ext = link(S.apply_link), note = $("applynote");
    if (ext) { note.innerHTML = 'Apply on our <a href="' + ext + '">application form</a>.'; return; }
    if (KHK_ENDPOINT && !isOpen()) { note.innerHTML = 'Applications are closed right now. See <a href="rush.html">rush</a> for what comes next.'; return; }
    put("questions", rows("Questions").map(function (q, i) {
      var long = q.type === "long", req = String(q.required).toLowerCase() === "yes";
      return '<label for="q' + i + '">' + t(q.question) + (req ? "" : " (optional)") + "</label>" +
        (long ? '<textarea rows="6"' : '<input type="text"') + ' id="q' + i + '" maxlength="5000"' + (req ? " required" : "") + ">" + (long ? "</textarea>" : "");
    }).join(""));
    if (!KHK_ENDPOINT) note.innerHTML = '<mark class="todo">[Preview only: submitting is off until the form is connected. See README.md.]</mark>';
    f.hidden = false;
    f.onsubmit = function (ev) {
      ev.preventDefault();
      var out = $("formstatus"), btn = f.querySelector("button");
      if (!KHK_ENDPOINT) { out.textContent = "Preview only. Nothing was sent."; return; }
      var body = { answers: {} };
      ["name", "email", "year", "major", "graduation", "link", "website"].forEach(function (k) { body[k] = f.elements[k].value; });
      rows("Questions").forEach(function (q, i) { body.answers[q.question] = $("q" + i).value; });
      btn.disabled = true; out.textContent = "Sending...";
      send(body).then(function () {
        f.hidden = true;
        note.textContent = "Your application was received. Thank you for applying to KHK.";
        note.tabIndex = -1; note.focus();
      }).catch(function (e) { out.textContent = "We couldn't confirm your application. " + e.message + " Your answers are still here."; btn.disabled = false; });
    };
  }

  var saved = null;
  try { saved = JSON.parse(localStorage.getItem("khk-content")); } catch (e) {}
  if (KHK_ENDPOINT && saved) data = saved;
  render();
  setupMail();
  if (!KHK_ENDPOINT) { setupForm(); return; }
  // Built-in or saved content is already on screen; the sheet replaces it when it arrives.
  var loaded = false;
  if ($("applynote")) $("applynote").textContent = "Loading the application...";
  var ctl = new AbortController(), timer = setTimeout(function () { ctl.abort(); }, 20000);
  fetch(KHK_ENDPOINT, { signal: ctl.signal }).then(function (r) { return r.json(); }).then(function (d) {
    if (!d.Settings) throw new Error("No content");
    var changed = JSON.stringify(d) !== JSON.stringify(data);
    data = d;
    loaded = true;
    try { localStorage.setItem("khk-content", JSON.stringify(d)); } catch (e) {}
    if (changed) render();
  }).catch(function (e) { console.warn("Using fallback content:", e.message); }).then(function () {
    clearTimeout(timer);
    if ($("applynote")) $("applynote").textContent = "";
    if (!loaded && !saved && $("applynote")) { $("applynote").textContent = "The application could not load. Please refresh the page."; return; }
    setupForm();
  });
})();
