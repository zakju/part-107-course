// Flashcard review page. Shared by the course websites; see build/flashcards.py.
(function () {
  "use strict";
  var root = document.getElementById("fc-app");
  if (!root) return;

  var STORE = "flashcards:" + location.pathname;
  var data, queue, done, again, current;

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }
  function button(label, cls, onClick, key) {
    var b = el("button", "md-button " + (cls || ""), label);
    b.type = "button";
    if (key) b.title = "Key: " + key;
    b.addEventListener("click", onClick);
    return b;
  }
  function plain(label, cls, onClick) {
    var b = el("button", cls, label);
    b.type = "button";
    b.addEventListener("click", onClick);
    return b;
  }
  function typeset(node) {
    // Pages with MathJax (pymdownx.arithmatex) typeset only elements with the arithmatex class.
    if (window.MathJax && MathJax.startup && MathJax.startup.promise) {
      Array.prototype.forEach.call(node.querySelectorAll("[class]"), function (e) { e.classList.add("arithmatex"); });
      MathJax.startup.promise.then(function () { MathJax.typesetClear([node]); return MathJax.typesetPromise([node]); });
    }
  }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i];
      a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function saved() {
    try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { return {}; }
  }
  function save(s) {
    try { localStorage.setItem(STORE, JSON.stringify(s)); } catch (e) { /* private mode */ }
  }

  // Deck picker: one tile per deck, grouped under its parent deck when there is one.
  function picker() {
    var s = saved(), chosen = s.groups || data.groups.map(function (g) { return g.key; });
    var order = s.shuffle === false ? "order" : "shuffle";
    var tiles = [], sections = [];
    root.innerHTML = "";
    var box = el("div", "fc-picker");

    var head = el("div", "fc-toolbar");
    head.appendChild(el("span", "fc-toolbar-title", "Choose decks"));
    head.appendChild(el("span", "fc-spacer"));
    head.appendChild(plain("Select all", "fc-link", function () { set(tiles, true); }));
    head.appendChild(plain("Clear", "fc-link", function () { set(tiles, false); }));
    box.appendChild(head);

    var grid = null, section = null;
    data.groups.forEach(function (g) {
      if (g.path.length > 1 && (!section || section.name !== g.path[0])) {
        section = { name: g.path[0], tiles: [] };
        var wrap = el("section", "fc-section");
        var bar = el("div", "fc-section-head");
        bar.appendChild(el("h3", "", ""));
        bar.firstChild.textContent = g.path[0];
        section.count = el("span", "fc-muted");
        bar.appendChild(section.count);
        bar.appendChild(el("span", "fc-spacer"));
        section.toggle = plain("Select all", "fc-link", (function (sec) {
          return function () { set(sec.tiles, !allOn(sec.tiles)); };
        })(section));
        bar.appendChild(section.toggle);
        wrap.appendChild(bar);
        grid = el("div", "fc-tiles");
        wrap.appendChild(grid);
        box.appendChild(wrap);
        sections.push(section);
      } else if (g.path.length === 1 && (section || !grid)) {
        section = null;
        grid = el("div", "fc-tiles");
        box.appendChild(grid);
      }
      var name = g.path[g.path.length - 1], m = /^(\d+)\s+(.*)$/.exec(name);
      var t = el("button", "fc-tile");
      t.type = "button";
      t.group = g;
      t.appendChild(el("span", "fc-tile-num", m ? m[1] : ""));
      var text = el("span", "fc-tile-text");
      text.appendChild(el("span", "fc-tile-name"));
      text.firstChild.textContent = m ? m[2] : name;
      text.appendChild(el("span", "fc-tile-count", g.cards.length ? g.cards.length + (g.cards.length === 1 ? " card" : " cards") : "No cards"));
      t.appendChild(text);
      t.appendChild(el("span", "fc-tick", "&#10003;"));
      t.disabled = !g.cards.length;
      t.on = !t.disabled && chosen.indexOf(g.key) >= 0;
      t.addEventListener("click", function () { t.on = !t.on; update(); });
      grid.appendChild(t);
      tiles.push(t);
      if (section) section.tiles.push(t);
    });

    var foot = el("div", "fc-startbar");
    var seg = el("div", "fc-seg");
    seg.setAttribute("role", "group");
    seg.setAttribute("aria-label", "Card order");
    var opts = [["shuffle", "Shuffled"], ["order", "Deck order"]].map(function (o) {
      var b = plain(o[1], "", function () { order = o[0]; update(); });
      b.value = o[0];
      seg.appendChild(b);
      return b;
    });
    foot.appendChild(seg);
    foot.appendChild(el("span", "fc-spacer"));
    var summary = el("span", "fc-summary");
    foot.appendChild(summary);
    var start = button("Start", "md-button--primary", begin);
    foot.appendChild(start);
    box.appendChild(foot);
    root.appendChild(box);

    function usable(list) { return list.filter(function (t) { return !t.disabled; }); }
    function allOn(list) { return usable(list).every(function (t) { return t.on; }); }
    function set(list, v) { usable(list).forEach(function (t) { t.on = v; }); update(); }
    function picked() { return tiles.filter(function (t) { return t.on; }); }
    function update() {
      tiles.forEach(function (t) { t.setAttribute("aria-pressed", t.on ? "true" : "false"); });
      opts.forEach(function (b) { b.setAttribute("aria-pressed", b.value === order ? "true" : "false"); });
      sections.forEach(function (sec) {
        var on = sec.tiles.filter(function (t) { return t.on; }).length;
        sec.count.textContent = on + " of " + sec.tiles.length + " selected";
        sec.toggle.textContent = allOn(sec.tiles) ? "Clear" : "Select all";
      });
      var p = picked(), n = 0;
      p.forEach(function (t) { n += t.group.cards.length; });
      summary.textContent = n ? n + (n === 1 ? " card" : " cards") + " from " + p.length + (p.length === 1 ? " deck" : " decks") : "No decks selected";
      start.disabled = !n;
    }
    update();

    function begin() {
      var p = picked();
      save({ groups: p.map(function (t) { return t.group.key; }), shuffle: order === "shuffle" });
      queue = [];
      p.forEach(function (t) {
        t.group.cards.forEach(function (c) { queue.push({ card: c, group: t.group }); });
      });
      if (order === "shuffle") shuffle(queue);
      done = 0; again = 0;
      next();
    }
  }

  // Review
  function next() {
    current = queue.shift();
    if (!current) return finish();
    var c = current.card, media = data.media;
    root.innerHTML = "";
    var top = el("div", "fc-row fc-muted");
    top.appendChild(el("span", "", (done + 1) + " of " + (done + queue.length + 1)));
    var lesson = el("a", "", current.group.path.join(" › "));
    lesson.title = "Open the lesson";
    lesson.href = current.group.lesson;
    top.appendChild(el("span", "fc-spacer"));
    top.appendChild(lesson);
    root.appendChild(top);

    var card = el("div", "fc-card");
    var front = el("div", "fc-front", c.front.replace(/\{base\}/g, media));
    card.appendChild(front);
    root.appendChild(card);

    var actions = el("div", "fc-row fc-actions");
    var show = button("Show answer", "md-button--primary", reveal, "Space");
    actions.appendChild(show);
    actions.appendChild(el("span", "fc-spacer"));
    actions.appendChild(button("End session", "fc-small", finish));
    root.appendChild(actions);
    typeset(card);

    function reveal() {
      if (current.shown) return;
      current.shown = true;
      front.innerHTML = c.back.replace(/\{base\}/g, media);
      if (c.front.indexOf("fc-cloze") < 0) {
        card.insertBefore(el("div", "fc-prompt", c.front.replace(/\{base\}/g, media)), front);
        card.insertBefore(el("hr"), front);
      }
      if (c.extra) card.appendChild(el("div", "fc-extra", c.extra));
      card.appendChild(el("div", "fc-source", c.source));
      actions.innerHTML = "";
      actions.appendChild(button("Again", "fc-again", function () { grade(false); }, "1"));
      actions.appendChild(button("Got it", "md-button--primary", function () { grade(true); }, "2"));
      actions.appendChild(el("span", "fc-spacer"));
      actions.appendChild(button("End session", "fc-small", finish));
      typeset(card);
    }
    current.reveal = reveal;
  }

  function grade(ok) {
    if (!current) return;
    if (!ok) {
      again++;
      current.shown = false;
      // Back in a few cards, sooner when the queue is short.
      queue.splice(Math.min(queue.length, 3 + Math.floor(Math.random() * 4)), 0, current);
    } else {
      done++;
    }
    next();
  }

  function finish() {
    current = null;
    root.innerHTML = "";
    var box = el("div", "fc-card");
    box.appendChild(el("p", "", "<strong>Session done.</strong> " + done + " card" + (done === 1 ? "" : "s") +
      " reviewed, " + again + " marked Again" + (queue.length ? ", " + queue.length + " left unreviewed" : "") + "."));
    root.appendChild(box);
    var row = el("div", "fc-row");
    row.appendChild(button("Review again", "md-button--primary", picker));
    root.appendChild(row);
  }

  document.addEventListener("keydown", function (ev) {
    if (!current || ev.altKey || ev.ctrlKey || ev.metaKey) return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(ev.target.tagName)) return;
    if (!current.shown && (ev.key === " " || ev.key === "Enter")) {
      ev.preventDefault(); current.reveal();
    } else if (current.shown && ev.key === "1") {
      grade(false);
    } else if (current.shown && (ev.key === "2" || ev.key === " ")) {
      ev.preventDefault(); grade(true);
    }
  });

  fetch(root.getAttribute("data-src"))
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (d) { data = d; picker(); })
    .catch(function () { root.textContent = "The flashcards could not be loaded."; });
})();
