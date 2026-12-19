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

  // Lesson picker
  function picker() {
    var s = saved(), chosen = s.groups || data.groups.map(function (g) { return g.key; });
    root.innerHTML = "";
    var form = el("form", "fc-picker");
    var list = el("div", "fc-groups");
    var boxes = [], parent = null;
    function checkbox(checked, onChange) {
      var box = el("input");
      box.type = "checkbox";
      box.checked = checked;
      box.addEventListener("change", onChange);
      return box;
    }
    function syncParent(p) {
      var on = p.children.filter(function (b) { return b.checked; }).length;
      p.box.checked = on > 0 && on === p.children.length;
      p.box.indeterminate = on > 0 && on < p.children.length;
    }
    data.groups.forEach(function (g) {
      // Subdecks two levels deep sit under their parent deck, which toggles them all.
      if (g.path.length > 1 && (!parent || parent.name !== g.path[0])) {
        var block = el("div", "fc-parent");
        var head = el("label", "fc-group fc-parent-name");
        var p = { name: g.path[0], children: [], list: el("div", "fc-children") };
        p.box = checkbox(false, function () {
          p.children.forEach(function (b) { b.checked = p.box.checked; });
          count();
        });
        head.appendChild(p.box);
        head.appendChild(document.createTextNode(" " + g.path[0]));
        block.appendChild(head);
        block.appendChild(p.list);
        list.appendChild(block);
        parent = p;
      } else if (g.path.length === 1) {
        parent = null;
      }
      var label = el("label", "fc-group" + (g.cards.length ? "" : " fc-empty"));
      var box = checkbox(chosen.indexOf(g.key) >= 0 && g.cards.length > 0, count);
      box.value = g.key;
      box.disabled = !g.cards.length;
      label.appendChild(box);
      label.appendChild(document.createTextNode(" " + g.path[g.path.length - 1] + " "));
      label.appendChild(el("span", "fc-muted", "(" + g.cards.length + ")"));
      if (parent) {
        if (!box.disabled) parent.children.push(box);
        box.parentDeck = parent;
        parent.list.appendChild(label);
      } else {
        list.appendChild(label);
      }
      boxes.push(box);
    });
    var all = el("div", "fc-row");
    all.appendChild(button("All", "fc-small", function () { set(true); }));
    all.appendChild(button("None", "fc-small", function () { set(false); }));
    var mix = el("label", "fc-group");
    var shuf = el("input");
    shuf.type = "checkbox";
    shuf.checked = s.shuffle !== false;
    mix.appendChild(shuf);
    mix.appendChild(document.createTextNode(" Shuffle"));
    var start = button("Start", "md-button--primary", function () {});
    start.type = "submit";
    form.appendChild(all);
    form.appendChild(list);
    form.appendChild(mix);
    form.appendChild(el("div", "fc-row")).appendChild(start);
    root.appendChild(form);

    function picked() { return boxes.filter(function (b) { return b.checked; }).map(function (b) { return b.value; }); }
    function set(v) { boxes.forEach(function (b) { if (!b.disabled) b.checked = v; }); count(); }
    function count() {
      var keys = picked(), n = 0;
      boxes.forEach(function (b) { if (b.parentDeck) syncParent(b.parentDeck); });
      data.groups.forEach(function (g) { if (keys.indexOf(g.key) >= 0) n += g.cards.length; });
      start.innerHTML = n ? "Start (" + n + " cards)" : "Start";
      start.disabled = !n;
    }
    count();
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var keys = picked();
      save({ groups: keys, shuffle: shuf.checked });
      queue = [];
      data.groups.forEach(function (g) {
        if (keys.indexOf(g.key) < 0) return;
        g.cards.forEach(function (c) { queue.push({ card: c, group: g }); });
      });
      if (shuf.checked) shuffle(queue);
      done = 0; again = 0;
      next();
    });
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
