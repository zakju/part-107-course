/*
 * Sectional chart trainer for the Part 107 course website.
 *
 * Everything runs in the browser. The charts are FAA sectional excerpts from the Airman
 * Knowledge Testing Supplement (a U.S. government work). Their hotspots and questions live in
 * sectional-figures.js; the chart symbols for the legend quiz are drawn below as SVG.
 *
 * Modes:
 *   Explore    click anything marked on the chart to read what it is
 *   Find it    the trainer names something, the learner clicks it on the chart
 *   Identify   the trainer marks a spot, the learner says what it is
 *   Questions  exam-style questions about the figure, answered by reading the chart
 *   Legend     chart symbols without a chart
 *
 * Licensed MIT, like the rest of the course's code (see LICENSE).
 */
(function () {
  "use strict";

  var SVGNS = "http://www.w3.org/2000/svg";

  function el(tag, attrs, children) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") e.textContent = attrs[k];
      else if (k === "class") e.className = attrs[k];
      else e.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return e;
  }

  function svgEl(tag, attrs) {
    var e = document.createElementNS(SVGNS, tag);
    Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    return e;
  }

  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function pick(list) { return list[Math.floor(Math.random() * list.length)]; }

  // ---------------------------------------------------------------- answers

  // Typed answers: numbers ignore commas, units and "ft"; text ignores case and punctuation.
  function parseNumber(value) {
    var m = String(value).replace(/,/g, "").match(/-?\d+(\.\d+)?/);
    return m ? parseFloat(m[0]) : NaN;
  }

  function normalize(value) {
    return String(value).toLowerCase().replace(/[^a-z0-9.]+/g, " ").trim();
  }

  function checkAnswer(q, value) {
    if (value === "" || value === null || value === undefined) return false;
    if (q.type === "number") {
      var n = parseNumber(value);
      return !isNaN(n) && Math.abs(n - q.answer) <= (q.tolerance || 0);
    }
    if (q.type === "text") {
      var accepted = [q.answer].concat(q.accept || []).map(normalize);
      return accepted.indexOf(normalize(value)) >= 0;
    }
    return value === q.answer;
  }

  function inShape(h, x, y, slack) {
    slack = slack || 0;
    if (h.r !== undefined) {
      var dx = x - h.x, dy = y - h.y;
      return Math.sqrt(dx * dx + dy * dy) <= h.r + slack;
    }
    return x >= h.x - slack && x <= h.x + h.w + slack && y >= h.y - slack && y <= h.y + h.h + slack;
  }

  function shapeBox(h) {
    if (h.r !== undefined) return { x: h.x - h.r, y: h.y - h.r, w: 2 * h.r, h: 2 * h.r };
    return { x: h.x, y: h.y, w: h.w, h: h.h };
  }

  // ---------------------------------------------------------------- legend symbols
  //
  // Redrawn from the FAA Aeronautical Chart Users' Guide (VFR terms and symbols). Each draw
  // function paints into a 100 x 100 SVG.

  var BLUE = "#1f5aa6", MAGENTA = "#b0187a", BLACK = "#222";

  function g(parts) { return parts.join(""); }
  function circle(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || "none") + '" stroke="' + (stroke || "none") + '" stroke-width="' + (sw || 0) + '"/>';
  }
  function line(x1, y1, x2, y2, stroke, sw, dash) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + stroke + '" stroke-width="' + sw + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : "") + ' stroke-linecap="butt"/>';
  }
  function text(x, y, s, size, fill, weight) {
    return '<text x="' + x + '" y="' + y + '" font-size="' + size + '" fill="' + fill + '" font-family="Arial, sans-serif" font-weight="' + (weight || "bold") + '" text-anchor="middle">' + s + "</text>";
  }
  function arc(r, color, dash, sw) {
    return '<path d="M 8 58 A ' + r + " " + r + ' 0 0 1 92 58" fill="none" stroke="' + color + '" stroke-width="' + (sw || 5) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : "") + "/>";
  }
  function vignette(color, id) {
    return '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + color + '" stop-opacity="0.75"/><stop offset="1" stop-color="' + color + '" stop-opacity="0"/></linearGradient></defs>' +
      '<rect x="6" y="30" width="88" height="26" fill="url(#' + id + ')"/>' + line(6, 30, 94, 30, color, 1.5);
  }
  function runway(color) {
    return circle(50, 50, 22, "none", color, 5) + '<rect x="47" y="22" width="6" height="56" fill="' + color + '" transform="rotate(30 50 50)"/>';
  }
  function obstacle(x, y, h, color) {
    return '<path d="M ' + (x - h * 0.28) + " " + y + " L " + x + " " + (y - h) + " L " + (x + h * 0.28) + " " + y + '" fill="none" stroke="' + color + '" stroke-width="3.5" stroke-linejoin="miter"/>' + circle(x, y - 3, 2.5, color);
  }
  function lightning(x, y, color) {
    return '<path d="M ' + (x - 8) + " " + (y - 12) + " l 6 5 l -3 2 l 7 5 M " + (x + 8) + " " + (y - 12) + " l -6 5 l 3 2 l -7 5" + '" fill="none" stroke="' + color + '" stroke-width="2"/>';
  }
  function compassRose(color) {
    var ticks = "";
    for (var a = 0; a < 360; a += 30) {
      var r = a * Math.PI / 180;
      ticks += line(50 + 30 * Math.sin(r), 50 - 30 * Math.cos(r), 50 + 36 * Math.sin(r), 50 - 36 * Math.cos(r), color, 2);
    }
    return circle(50, 50, 33, "none", color, 2) + ticks;
  }
  function hatch(color, id) {
    return '<defs><pattern id="' + id + '" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="' + color + '" stroke-width="3"/></pattern></defs>' +
      '<path d="M 8 20 L 92 20 L 92 80 L 8 80 Z" fill="none" stroke="' + color + '" stroke-width="2"/>' +
      '<path d="M 8 20 L 92 20 L 92 30 L 18 30 L 18 70 L 92 70 L 92 80 L 8 80 Z" fill="url(#' + id + ')"/>';
  }

  var SYMBOLS = [
    { id: "towered", group: "airports", name: "Airport with a control tower",
      draw: function () { return runway(BLUE); },
      explain: "Airport symbols are blue when the airport has a control tower and magenta when it does not (CUG, Airports)." },
    { id: "nontowered", group: "airports", name: "Airport without a control tower",
      draw: function () { return runway(MAGENTA); },
      explain: "Magenta airport symbols mark airports without a control tower (CUG, Airports)." },
    { id: "private", group: "airports", name: "Private airport (restricted, not open to the public)",
      draw: function () { return circle(50, 50, 22, "none", MAGENTA, 5) + text(50, 61, "R", 30, MAGENTA); },
      explain: "An R inside the airport circle means a private (restricted) airport, charted for its landmark value and emergency use (CUG, Airports)." },
    { id: "heliport", group: "airports", name: "Heliport",
      draw: function () { return circle(50, 50, 22, "none", MAGENTA, 5) + text(50, 61, "H", 30, MAGENTA); },
      explain: "An H inside the circle marks a heliport (CUG, Airports)." },
    { id: "seaplane", group: "airports", name: "Seaplane base",
      draw: function () { return circle(50, 50, 22, "none", MAGENTA, 5) + '<path d="M 36 48 q 7 -8 14 0 q 7 8 14 0" fill="none" stroke="' + MAGENTA + '" stroke-width="4"/><path d="M 36 58 q 7 -8 14 0 q 7 8 14 0" fill="none" stroke="' + MAGENTA + '" stroke-width="4"/>'; },
      explain: "An anchor-like wave symbol in the circle marks a seaplane base (CUG, Airports)." },
    { id: "beacon", group: "airports", name: "Rotating or flashing airport beacon",
      draw: function () {
        var star = "";
        for (var i = 0; i < 8; i++) {
          var a = i * Math.PI / 4;
          star += line(50, 50, 50 + 26 * Math.sin(a), 50 - 26 * Math.cos(a), MAGENTA, i % 2 ? 4 : 7);
        }
        return star + circle(50, 50, 6, "#fff", MAGENTA, 3);
      },
      explain: "A star at the top of the airport symbol means a rotating or flashing beacon operates from sunset to sunrise (CUG, Airports)." },
    { id: "ctaf", group: "radio", name: "Common Traffic Advisory Frequency (CTAF)",
      draw: function () { return text(34, 62, "122.8", 22, MAGENTA) + circle(80, 54, 12, MAGENTA) + text(80, 62, "C", 20, "#fff"); },
      explain: "A white C in a solid magenta circle follows the frequency to use as the CTAF (CUG, Airports)." },
    { id: "class-b", group: "airspace", name: "Class B airspace boundary",
      draw: function () { return arc(48, BLUE, null, 7) + text(50, 70, "100", 18, BLUE) + line(38, 74, 62, 74, BLUE, 2) + text(50, 92, "SFC", 16, BLUE); },
      explain: "Class B is outlined with a solid blue line, with its ceiling over its floor in hundreds of feet MSL (CUG, Airspace)." },
    { id: "class-c", group: "airspace", name: "Class C airspace boundary",
      draw: function () { return arc(48, MAGENTA, null, 7) + text(50, 70, "48", 18, MAGENTA) + line(38, 74, 62, 74, MAGENTA, 2) + text(50, 92, "SFC", 16, MAGENTA); },
      explain: "Class C is outlined with a solid magenta line, with its ceiling over its floor in hundreds of feet MSL (CUG, Airspace)." },
    { id: "class-d", group: "airspace", name: "Class D airspace boundary",
      draw: function () { return arc(48, BLUE, "10 6", 4) + '<rect x="35" y="56" width="30" height="24" fill="none" stroke="' + BLUE + '" stroke-width="2" stroke-dasharray="4 3"/>' + text(50, 75, "29", 18, BLUE); },
      explain: "Class D is outlined with a dashed blue line; the ceiling in hundreds of feet MSL is in a dashed box (CUG, Airspace)." },
    { id: "class-e-sfc", group: "airspace", name: "Class E airspace starting at the surface",
      draw: function () { return arc(48, MAGENTA, "10 6", 4); },
      explain: "A dashed magenta line marks a Class E surface area. A small UA needs ATC authorization there, as in Class B, C and D (CUG, Airspace; 14 CFR 107.41)." },
    { id: "class-e-700", group: "airspace", name: "Class E airspace with a floor of 700 ft AGL",
      draw: function () { return vignette(MAGENTA, "sct-v700"); },
      explain: "The fuzzy side of a magenta band faces the area where Class E starts at 700 ft AGL; outside it, the floor is 1,200 ft AGL (CUG, Airspace)." },
    { id: "class-e-1200", group: "airspace", name: "Class E floor of 1,200 ft AGL or more next to Class G",
      draw: function () { return vignette(BLUE, "sct-v1200"); },
      explain: "A fuzzy blue band marks where Class E starts at 1,200 ft AGL or higher next to uncontrolled (Class G) airspace that reaches up to 14,500 ft MSL (CUG, Airspace)." },
    { id: "restricted", group: "special", name: "Prohibited, restricted or warning area",
      draw: function () { return hatch(BLUE, "sct-hatch-blue") + text(55, 58, "R-2501", 15, BLUE); },
      explain: "Prohibited, restricted and warning areas have a blue hatched border, labeled P-, R- or W- with a number (CUG, Special use airspace)." },
    { id: "moa", group: "special", name: "Military operations area (MOA) or alert area",
      draw: function () { return hatch(MAGENTA, "sct-hatch-mag") + text(55, 58, "MOA", 15, MAGENTA); },
      explain: "MOAs and alert areas have a magenta hatched border; MOAs are named, alert areas are labeled A- with a number (CUG, Special use airspace)." },
    { id: "obstacle", group: "obstacles", name: "Obstacle below 1,000 ft AGL",
      draw: function () { return obstacle(50, 82, 50, BLACK) + text(50, 22, "1149", 16, BLACK) + text(50, 98, "(309)", 13, BLACK, "normal"); },
      explain: "The top number is the obstacle's height MSL; the number in parentheses is its height AGL (CUG, Obstructions)." },
    { id: "obstacle-tall", group: "obstacles", name: "Obstacle 1,000 ft AGL or higher",
      draw: function () { return '<path d="M 35 85 L 50 22 L 65 85 M 41 60 L 59 60" fill="none" stroke="' + BLACK + '" stroke-width="4"/>' + circle(50, 82, 2.5, BLACK); },
      explain: "Obstacles 1,000 ft AGL and higher have their own, taller symbol (CUG, Obstructions)." },
    { id: "obstacle-group", group: "obstacles", name: "Group of obstacles",
      draw: function () { return obstacle(38, 85, 46, BLACK) + obstacle(62, 85, 46, BLACK); },
      explain: "A group symbol shows several obstacles; the label gives the height of the tallest (CUG, Obstructions)." },
    { id: "obstacle-lit", group: "obstacles", name: "Lighted obstacle",
      draw: function () { return obstacle(50, 88, 48, BLACK) + lightning(50, 36, BLACK); },
      explain: "Flash marks at the top of an obstacle symbol mean it is lit (CUG, Obstructions)." },
    { id: "wind-turbine", group: "obstacles", name: "Wind turbine farm",
      draw: function () { return '<rect x="10" y="20" width="80" height="60" fill="none" stroke="' + BLACK + '" stroke-width="2" stroke-dasharray="5 4"/>' + line(50, 75, 50, 42, BLACK, 3) + line(50, 42, 50, 22, BLACK, 3) + line(50, 42, 33, 52, BLACK, 3) + line(50, 42, 67, 52, BLACK, 3); },
      explain: "Wind turbine farms are outlined areas with a turbine symbol; the label gives the height of the tallest turbine. Blades are not lit (CUG, Obstructions)." },
    { id: "mef", group: "obstacles", name: "Maximum elevation figure (MEF)",
      draw: function () { return text(42, 68, "3", 52, BLUE) + text(68, 50, "4", 26, BLUE); },
      explain: "The MEF is the highest terrain or obstacle in the quadrangle, rounded up to the next 100 ft: a large 3 and small 4 is 3,400 ft MSL (CUG, Maximum elevation figures)." },
    { id: "vor", group: "navaids", name: "VOR",
      draw: function () { return compassRose(BLUE) + '<path d="M 50 40 L 59 45 L 59 55 L 50 60 L 41 55 L 41 45 Z" fill="none" stroke="' + BLUE + '" stroke-width="3"/>' + circle(50, 50, 2.5, BLUE); },
      explain: "A hexagon inside a compass rose is a VOR; the compass rose is aligned with magnetic north (CUG, Radio aids to navigation)." },
    { id: "vortac", group: "navaids", name: "VORTAC",
      draw: function () { return compassRose(BLUE) + '<path d="M 50 40 L 59 45 L 59 55 L 50 60 L 41 55 L 41 45 Z" fill="none" stroke="' + BLUE + '" stroke-width="3"/>' + '<path d="M 41 45 L 34 41 L 38 34 L 50 40 Z M 59 45 L 66 41 L 62 34 L 50 40 Z M 41 55 L 59 55 L 59 63 L 41 63 Z" fill="' + BLUE + '"/>'; },
      explain: "A VOR hexagon with three solid lobes is a VORTAC (CUG, Radio aids to navigation)." },
    { id: "ndb", group: "navaids", name: "Non-directional radio beacon (NDB)",
      draw: function () {
        var dots = "";
        for (var r = 12; r <= 30; r += 8) for (var a = 0; a < 360; a += 360 / (r * 0.7)) {
          var t = a * Math.PI / 180;
          dots += circle(50 + r * Math.sin(t), 50 - r * Math.cos(t), 1.6, MAGENTA);
        }
        return dots + circle(50, 50, 4, MAGENTA);
      },
      explain: "Rings of magenta dots around a center dot mark an NDB (CUG, Radio aids to navigation)." },
    { id: "parachute", group: "hazards", name: "Parachute jumping area",
      draw: function () { return '<path d="M 25 45 A 25 22 0 0 1 75 45 Z" fill="none" stroke="' + BLUE + '" stroke-width="4"/>' + line(25, 45, 50, 80, BLUE, 2) + line(75, 45, 50, 80, BLUE, 2) + line(50, 45, 50, 80, BLUE, 2) + circle(50, 82, 4, BLUE); },
      explain: "The parachute symbol marks a parachute jumping area; times and altitudes are in the Chart Supplement (CUG, Miscellaneous)." },
    { id: "glider", group: "hazards", name: "Glider operations",
      draw: function () { return '<path d="M 8 50 Q 50 40 92 50 M 50 44 L 50 62 M 38 64 L 62 64" fill="none" stroke="' + BLUE + '" stroke-width="4"/>'; },
      explain: "The glider symbol marks an area of frequent glider operations (CUG, Miscellaneous)." },
    { id: "ultralight", group: "hazards", name: "Ultralight activity",
      draw: function () { return '<path d="M 15 55 L 50 30 L 85 55 Z" fill="none" stroke="' + BLUE + '" stroke-width="4"/>' + line(50, 30, 50, 72, BLUE, 3) + circle(50, 74, 4, BLUE); },
      explain: "The ultralight symbol marks an area of ultralight activity (CUG, Miscellaneous)." },
    { id: "mtr", group: "hazards", name: "Military training route (MTR)",
      draw: function () { return line(6, 50, 94, 50, "#6b6b6b", 2.5) + text(50, 40, "VR1667", 15, "#6b6b6b"); },
      explain: "Thin grey lines labeled IR (instrument) or VR (visual) with a number are military training routes; four digits mean flown at or below 1,500 ft AGL (CUG, Military training routes)." },
    { id: "wildlife", group: "hazards", name: "National park, wildlife refuge or wilderness area",
      draw: function () { return '<path d="M 10 20 L 90 20 L 90 80 L 10 80 Z" fill="none" stroke="' + BLUE + '" stroke-width="2"/>' + (function () { var s = ""; for (var x = 14; x < 90; x += 8) s += line(x, 20, x, 27, BLUE, 2) + line(x, 80, x, 73, BLUE, 2); return s; })(); },
      explain: "A border with small ticks inward marks national parks, wildlife refuges and wilderness areas. Pilots are asked to stay 2,000 ft above the surface (AC 91-36D); some areas restrict UAS launch and landing by their own rules (CUG, Miscellaneous)." },
  ];

  // ---------------------------------------------------------------- chart view (zoom and pan)

  function ChartView(container, onTap) {
    var self = this;
    this.view = el("div", { class: "sct-view", tabindex: "0", "aria-label": "Chart. Drag to pan, scroll or pinch to zoom." });
    this.stage = el("div", { class: "sct-stage" });
    this.img = el("img", { class: "sct-img", alt: "", draggable: "false" });
    this.svg = svgEl("svg", { class: "sct-overlay" });
    this.stage.appendChild(this.img);
    this.stage.appendChild(this.svg);
    this.view.appendChild(this.stage);
    var zoomIn = el("button", { type: "button", class: "md-button", text: "+", "aria-label": "Zoom in" });
    var zoomOut = el("button", { type: "button", class: "md-button", text: "\u2212", "aria-label": "Zoom out" });
    var fit = el("button", { type: "button", class: "md-button", text: "Fit" });
    var full = el("button", { type: "button", class: "md-button", text: "Full screen" });
    zoomIn.addEventListener("click", function () { self.zoomAt(1.5); });
    zoomOut.addEventListener("click", function () { self.zoomAt(1 / 1.5); });
    fit.addEventListener("click", function () { self.fit(); });
    full.addEventListener("click", function () { self.wrap.classList.toggle("sct-full"); setTimeout(function () { self.fit(); }, 0); });
    this.wrap = el("div", { class: "sct-chart" }, [this.view, el("div", { class: "sct-zoom" }, [zoomIn, zoomOut, fit, full])]);
    container.appendChild(this.wrap);
    this.onTap = onTap;
    this.scale = 1; this.tx = 0; this.ty = 0;
    this.pointers = {};
    this.bind();
  }

  ChartView.prototype.load = function (figure, done) {
    var self = this;
    this.figure = figure;
    this.svg.setAttribute("viewBox", "0 0 " + figure.width + " " + figure.height);
    this.svg.setAttribute("width", figure.width);
    this.svg.setAttribute("height", figure.height);
    this.img.width = figure.width;
    this.img.height = figure.height;
    this.img.alt = figure.title;
    this.img.onload = function () { self.fit(); if (done) done(); };
    this.img.src = figure.src;
    this.stage.style.width = figure.width + "px";
    this.stage.style.height = figure.height + "px";
    this.fit();
  };

  ChartView.prototype.apply = function () {
    this.stage.style.transform = "translate(" + this.tx + "px," + this.ty + "px) scale(" + this.scale + ")";
    this.view.style.setProperty("--sct-scale", this.scale);
  };

  ChartView.prototype.limits = function () {
    var w = this.view.clientWidth || 1;
    return { min: Math.min(w / this.figure.width, (this.view.clientHeight || 1) / this.figure.height), max: 4 };
  };

  ChartView.prototype.fit = function () {
    if (!this.figure) return;
    var w = this.view.clientWidth, h = this.view.clientHeight;
    this.scale = this.limits().min;
    this.tx = (w - this.figure.width * this.scale) / 2;
    this.ty = (h - this.figure.height * this.scale) / 2;
    this.apply();
  };

  ChartView.prototype.clamp = function () {
    var w = this.view.clientWidth, h = this.view.clientHeight;
    var cw = this.figure.width * this.scale, ch = this.figure.height * this.scale;
    this.tx = cw <= w ? (w - cw) / 2 : Math.min(0, Math.max(w - cw, this.tx));
    this.ty = ch <= h ? (h - ch) / 2 : Math.min(0, Math.max(h - ch, this.ty));
  };

  // Zoom by a factor around a point in view coordinates (default: the center).
  ChartView.prototype.zoomAt = function (factor, vx, vy) {
    if (vx === undefined) { vx = this.view.clientWidth / 2; vy = this.view.clientHeight / 2; }
    var lim = this.limits();
    var s = Math.max(lim.min, Math.min(lim.max, this.scale * factor));
    this.tx = vx - (vx - this.tx) * (s / this.scale);
    this.ty = vy - (vy - this.ty) * (s / this.scale);
    this.scale = s;
    this.clamp();
    this.apply();
  };

  // Center a hotspot and zoom so it fills about a third of the view.
  ChartView.prototype.focus = function (h) {
    var b = shapeBox(h);
    var w = this.view.clientWidth, hh = this.view.clientHeight;
    var lim = this.limits();
    var s = Math.max(lim.min, Math.min(lim.max, Math.min(w / (b.w * 3), hh / (b.h * 3), 0.75)));
    this.scale = s;
    this.tx = w / 2 - (b.x + b.w / 2) * s;
    this.ty = hh / 2 - (b.y + b.h / 2) * s;
    this.clamp();
    this.apply();
  };

  ChartView.prototype.toImage = function (clientX, clientY) {
    var r = this.view.getBoundingClientRect();
    return { x: (clientX - r.left - this.tx) / this.scale, y: (clientY - r.top - this.ty) / this.scale };
  };

  ChartView.prototype.bind = function () {
    var self = this;
    var v = this.view;
    var start = null, moved = false, pinch = null;
    v.addEventListener("wheel", function (e) {
      e.preventDefault();
      var r = v.getBoundingClientRect();
      self.zoomAt(e.deltaY < 0 ? 1.2 : 1 / 1.2, e.clientX - r.left, e.clientY - r.top);
    }, { passive: false });
    v.addEventListener("pointerdown", function (e) {
      v.setPointerCapture(e.pointerId);
      self.pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(self.pointers);
      if (ids.length === 1) { start = { x: e.clientX, y: e.clientY, tx: self.tx, ty: self.ty }; moved = false; }
      if (ids.length === 2) {
        var a = self.pointers[ids[0]], b = self.pointers[ids[1]];
        pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), scale: self.scale };
        moved = true;
      }
    });
    v.addEventListener("pointermove", function (e) {
      if (!self.pointers[e.pointerId]) return;
      self.pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(self.pointers);
      if (ids.length === 2 && pinch) {
        var a = self.pointers[ids[0]], b = self.pointers[ids[1]];
        var r = v.getBoundingClientRect();
        var d = Math.hypot(a.x - b.x, a.y - b.y);
        self.zoomAt(pinch.scale * d / pinch.d / self.scale, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top);
      } else if (ids.length === 1 && start) {
        var dx = e.clientX - start.x, dy = e.clientY - start.y;
        if (Math.abs(dx) + Math.abs(dy) > 6) moved = true;
        if (moved) { self.tx = start.tx + dx; self.ty = start.ty + dy; self.clamp(); self.apply(); }
      }
    });
    function end(e) {
      if (!self.pointers[e.pointerId]) return;
      delete self.pointers[e.pointerId];
      var left = Object.keys(self.pointers).length;
      if (left === 0) {
        if (!moved && e.type === "pointerup" && self.onTap) self.onTap(self.toImage(e.clientX, e.clientY));
        start = null; pinch = null;
      } else if (left === 1) {
        var p = self.pointers[Object.keys(self.pointers)[0]];
        start = { x: p.x, y: p.y, tx: self.tx, ty: self.ty }; pinch = null;
      }
    }
    v.addEventListener("pointerup", end);
    v.addEventListener("pointercancel", end);
    v.addEventListener("keydown", function (e) {
      var step = 60;
      if (e.key === "+" || e.key === "=") self.zoomAt(1.25);
      else if (e.key === "-") self.zoomAt(0.8);
      else if (e.key === "ArrowLeft") self.tx += step;
      else if (e.key === "ArrowRight") self.tx -= step;
      else if (e.key === "ArrowUp") self.ty += step;
      else if (e.key === "ArrowDown") self.ty -= step;
      else return;
      e.preventDefault();
      self.clamp(); self.apply();
    });
    window.addEventListener("resize", function () { if (self.figure) { self.clamp(); self.apply(); } });
  };

  // Draw hotspot outlines. marks: [{ h: hotspot, cls: "sct-hot" | "sct-good" | "sct-bad" | "sct-target" }]
  ChartView.prototype.mark = function (marks, dots) {
    var svg = this.svg;
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    (marks || []).forEach(function (m) {
      var h = m.h, shape;
      if (h.r !== undefined) shape = svgEl("circle", { cx: h.x, cy: h.y, r: h.r });
      else shape = svgEl("rect", { x: h.x, y: h.y, width: h.w, height: h.h, rx: 4 });
      shape.setAttribute("class", "sct-mark " + m.cls);
      if (m.title) { var t = svgEl("title"); t.textContent = m.title; shape.appendChild(t); }
      svg.appendChild(shape);
    });
    (dots || []).forEach(function (d) {
      svg.appendChild(svgEl("circle", { cx: d.x, cy: d.y, r: 7, class: "sct-dot " + d.cls }));
    });
  };

  // ---------------------------------------------------------------- trainer

  var MODES = [
    ["explore", "Explore"],
    ["find", "Find it"],
    ["identify", "Identify"],
    ["questions", "Questions"],
    ["legend", "Legend"],
  ];

  function Trainer(root, figures) {
    this.root = root;
    this.figures = figures;
    this.score = { right: 0, total: 0 };
    this.build();
    this.setFigure(0);
    this.setMode("explore");
  }

  Trainer.prototype.build = function () {
    var self = this;
    this.tabs = {};
    var tabBar = el("div", { class: "sct-tabs", role: "tablist" });
    MODES.forEach(function (m) {
      var b = el("button", { type: "button", role: "tab", class: "md-button", text: m[1] });
      b.addEventListener("click", function () { self.setMode(m[0]); });
      self.tabs[m[0]] = b;
      tabBar.appendChild(b);
    });
    this.figSelect = el("select", { "aria-label": "Chart figure" });
    this.figures.forEach(function (f, i) { self.figSelect.appendChild(el("option", { value: String(i), text: f.title })); });
    this.figSelect.addEventListener("change", function () { self.setFigure(parseInt(self.figSelect.value, 10)); self.setMode(self.mode); });
    this.figBar = el("div", { class: "sct-figbar" }, [el("label", { text: "Chart: " }, [this.figSelect])]);
    this.scoreText = el("span", { class: "sct-score" });
    this.root.appendChild(el("div", { class: "sct-top" }, [tabBar, this.scoreText]));
    this.root.appendChild(this.figBar);
    this.chartBox = el("div");
    this.root.appendChild(this.chartBox);
    this.chart = new ChartView(this.chartBox, function (p) { self.tap(p); });
    this.panel = el("div", { class: "sct-panel", "aria-live": "polite" });
    this.root.appendChild(this.panel);
    this.credit = el("p", { class: "sct-credit" });
    this.root.appendChild(this.credit);
  };

  Trainer.prototype.updateScore = function (ok) {
    if (ok !== undefined) { this.score.total++; if (ok) this.score.right++; }
    this.scoreText.textContent = this.score.total ? this.score.right + " of " + this.score.total + " correct" : "";
  };

  Trainer.prototype.setFigure = function (i) {
    this.figure = this.figures[i];
    this.figSelect.value = String(i);
    this.chart.load(this.figure);
    this.credit.textContent = "";
    this.credit.appendChild(document.createTextNode(this.figure.credit + " "));
    if (this.figure.sourceUrl) this.credit.appendChild(el("a", { href: this.figure.sourceUrl, target: "_blank", rel: "noopener", text: "Source" }));
  };

  Trainer.prototype.setMode = function (mode) {
    this.mode = mode;
    var self = this;
    Object.keys(this.tabs).forEach(function (m) {
      self.tabs[m].className = "md-button" + (m === mode ? " md-button--primary" : "");
      self.tabs[m].setAttribute("aria-selected", m === mode ? "true" : "false");
    });
    var legend = mode === "legend";
    this.chartBox.hidden = legend;
    this.figBar.hidden = legend;
    this.credit.hidden = legend;
    this.panel.textContent = "";
    this.chart.mark([]);
    if (!legend) this.chart.fit();
    this["start_" + mode]();
  };

  Trainer.prototype.hotspot = function (id) {
    for (var i = 0; i < this.figure.hotspots.length; i++) if (this.figure.hotspots[i].id === id) return this.figure.hotspots[i];
    return null;
  };

  Trainer.prototype.hit = function (p) {
    // Smallest hotspot under the point, so a frequency inside an airspace label wins.
    var best = null, area = Infinity;
    this.figure.hotspots.forEach(function (h) {
      var b = shapeBox(h);
      if (inShape(h, p.x, p.y, 6) && b.w * b.h < area) { best = h; area = b.w * b.h; }
    });
    return best;
  };

  Trainer.prototype.tap = function (p) {
    if (this.onTap) this.onTap(p);
  };

  function explainBlock(h) {
    return el("div", { class: "sct-explain" }, [
      el("p", {}, [el("strong", { text: h.name + ". " }), h.explain || ""]),
    ]);
  }

  // Explore: show every hotspot faintly; tapping one explains it.
  Trainer.prototype.start_explore = function () {
    var self = this;
    var show = el("input", { type: "checkbox", checked: "checked" });
    var info = el("div", { class: "sct-info" }, [el("p", { text: "Tap a marked spot on the chart to see what it is. Drag to pan, scroll or pinch to zoom." })]);
    function draw(sel) {
      self.chart.mark(self.figure.hotspots.filter(function (h) { return show.checked || h === sel; }).map(function (h) {
        return { h: h, cls: h === sel ? "sct-target" : "sct-hot", title: h.name };
      }));
    }
    show.addEventListener("change", function () { draw(self.selected); });
    this.panel.appendChild(el("label", { class: "sct-check" }, [show, " Show the marked spots"]));
    this.panel.appendChild(info);
    this.selected = null;
    draw(null);
    this.onTap = function (p) {
      var h = self.hit(p);
      self.selected = h;
      draw(h);
      info.textContent = "";
      info.appendChild(h ? explainBlock(h) : el("p", { text: "Nothing is marked there. Marked spots are outlined when the box above is ticked." }));
    };
  };

  // Find it: name a hotspot, the learner taps it.
  Trainer.prototype.start_find = function () {
    var self = this;
    var pool = this.figure.hotspots.filter(function (h) { return h.find; });
    var order = shuffle(pool), n = 0;
    var prompt = el("p", { class: "sct-prompt" });
    var feedback = el("div", { class: "sct-feedback" });
    var next = el("button", { type: "button", class: "md-button md-button--primary", text: "Next" });
    var reveal = el("button", { type: "button", class: "md-button", text: "Show me" });
    var current, done;
    function ask() {
      if (n >= order.length) { order = shuffle(pool); n = 0; }
      current = order[n++]; done = false;
      prompt.textContent = "Tap " + current.find + ".";
      feedback.textContent = "";
      self.chart.mark([]);
      self.chart.fit();
    }
    function finish(ok, p) {
      done = true;
      self.updateScore(ok);
      self.chart.mark([{ h: current, cls: ok ? "sct-good" : "sct-target" }], p && !ok ? [{ x: p.x, y: p.y, cls: "sct-bad" }] : []);
      if (!ok) self.chart.focus(current);
      feedback.textContent = "";
      feedback.appendChild(el("p", { class: ok ? "sct-ok" : "sct-no", text: ok ? "Correct." : p ? "Not quite. It is outlined on the chart." : "Here it is." }));
      feedback.appendChild(explainBlock(current));
    }
    this.onTap = function (p) {
      if (done) return;
      if (inShape(current, p.x, p.y, 8)) return finish(true, p);
      var other = self.hit(p);
      if (other && other !== current) {
        // Say what was tapped, so a miss still teaches something.
        feedback.textContent = "";
        feedback.appendChild(el("p", { class: "sct-no", text: "That is the " + other.name.charAt(0).toLowerCase() + other.name.slice(1) + ". Try again, or press Show me." }));
        self.chart.mark([{ h: other, cls: "sct-bad" }]);
        return;
      }
      finish(false, p);
    };
    next.addEventListener("click", ask);
    reveal.addEventListener("click", function () { if (!done) finish(false, null); });
    this.panel.appendChild(prompt);
    this.panel.appendChild(el("div", { class: "sct-actions" }, [next, reveal]));
    this.panel.appendChild(feedback);
    if (!pool.length) { prompt.textContent = "This chart has no Find it items yet."; return; }
    ask();
  };

  // Identify: mark a hotspot, the learner picks what it is.
  Trainer.prototype.start_identify = function () {
    var self = this;
    var pool = this.figure.hotspots.filter(function (h) { return h.kind; });
    var order = shuffle(pool), n = 0;
    var prompt = el("p", { class: "sct-prompt", text: "What is the outlined item?" });
    var choices = el("div", { class: "sct-choices" });
    var feedback = el("div", { class: "sct-feedback" });
    var next = el("button", { type: "button", class: "md-button md-button--primary", text: "Next" });
    this.onTap = null;
    function ask() {
      if (n >= order.length) { order = shuffle(pool); n = 0; }
      var current = order[n++];
      feedback.textContent = "";
      self.chart.mark([{ h: current, cls: "sct-target" }]);
      self.chart.focus(current);
      // Distractors: other kinds on this chart, then from any chart.
      var kinds = [];
      self.figures.forEach(function (f) { f.hotspots.forEach(function (h) { if (h.kind && kinds.indexOf(h.kind) < 0) kinds.push(h.kind); }); });
      var options = [current.kind].concat(shuffle(kinds.filter(function (k) { return k !== current.kind; })).slice(0, 3));
      choices.textContent = "";
      shuffle(options).forEach(function (k) {
        var b = el("button", { type: "button", class: "md-button sct-choice", text: k });
        b.addEventListener("click", function () {
          if (choices.dataset.done) return;
          choices.dataset.done = "1";
          var ok = k === current.kind;
          self.updateScore(ok);
          b.classList.add(ok ? "sct-good" : "sct-bad");
          Array.prototype.forEach.call(choices.children, function (c) { if (c.textContent === current.kind) c.classList.add("sct-good"); });
          self.chart.mark([{ h: current, cls: ok ? "sct-good" : "sct-target" }]);
          feedback.textContent = "";
          feedback.appendChild(el("p", { class: ok ? "sct-ok" : "sct-no", text: ok ? "Correct." : "It is: " + current.kind + "." }));
          feedback.appendChild(explainBlock(current));
        });
        choices.appendChild(b);
      });
      delete choices.dataset.done;
    }
    next.addEventListener("click", ask);
    this.panel.appendChild(prompt);
    this.panel.appendChild(choices);
    this.panel.appendChild(el("div", { class: "sct-actions" }, [next]));
    this.panel.appendChild(feedback);
    if (!pool.length) { prompt.textContent = "This chart has no Identify items yet."; return; }
    ask();
  };

  // Questions: exam-style questions about the figure.
  Trainer.prototype.start_questions = function () {
    var self = this;
    var qs = this.figure.questions || [];
    var n = 0;
    var counter = el("p", { class: "sct-counter" });
    var prompt = el("p", { class: "sct-prompt" });
    var answerBox = el("div", { class: "sct-answer" });
    var feedback = el("div", { class: "sct-feedback" });
    var check = el("button", { type: "button", class: "md-button md-button--primary", text: "Check" });
    var next = el("button", { type: "button", class: "md-button", text: "Next question" });
    var input, current, done;
    this.onTap = null;
    function ask() {
      current = qs[n % qs.length]; done = false;
      counter.textContent = "Question " + (n % qs.length + 1) + " of " + qs.length;
      prompt.textContent = current.prompt;
      feedback.textContent = "";
      answerBox.textContent = "";
      if (current.type === "choice") {
        input = el("select", { "aria-label": "Answer" }, [el("option", { value: "", text: "Choose\u2026" })]);
        shuffle(current.choices).forEach(function (c) { input.appendChild(el("option", { value: c, text: c })); });
      } else {
        input = el("input", { type: "text", "aria-label": "Answer", autocomplete: "off", inputmode: current.type === "number" ? "decimal" : "text" });
        input.addEventListener("keydown", function (e) { if (e.key === "Enter") check.click(); });
      }
      answerBox.appendChild(input);
      if (current.unit) answerBox.appendChild(el("span", { class: "sct-unit", text: " " + current.unit }));
      var spots = (current.look || []).map(function (id) { return self.hotspot(id); }).filter(Boolean);
      self.chart.mark([]);
      if (current.zoom) { var z = self.hotspot(current.zoom); if (z) self.chart.focus(z); } else self.chart.fit();
      self.spots = spots;
    }
    check.addEventListener("click", function () {
      if (done) return;
      var value = input.value.trim();
      if (value === "") { feedback.textContent = "Enter an answer first, or press Next question."; return; }
      done = true;
      var ok = checkAnswer(current, value);
      self.updateScore(ok);
      feedback.textContent = "";
      feedback.appendChild(el("p", { class: ok ? "sct-ok" : "sct-no", text: ok ? "Correct." : "Answer: " + current.answer + (current.unit ? " " + current.unit : "") + "." }));
      feedback.appendChild(el("p", { text: current.explain }));
      if (current.ref) feedback.appendChild(el("p", { class: "sct-ref", text: current.ref }));
      self.chart.mark(self.spots.map(function (h) { return { h: h, cls: "sct-good", title: h.name }; }));
      if (self.spots.length === 1) self.chart.focus(self.spots[0]);
    });
    next.addEventListener("click", function () { n++; ask(); });
    this.panel.appendChild(counter);
    this.panel.appendChild(prompt);
    this.panel.appendChild(answerBox);
    this.panel.appendChild(el("div", { class: "sct-actions" }, [check, next]));
    this.panel.appendChild(feedback);
    if (!qs.length) { prompt.textContent = "This chart has no questions yet."; counter.textContent = ""; return; }
    ask();
  };

  // Legend: chart symbols on their own.
  Trainer.prototype.start_legend = function () {
    var self = this;
    var order = shuffle(SYMBOLS), n = 0;
    var pic = el("div", { class: "sct-symbol", role: "img", "aria-label": "Chart symbol" });
    var choices = el("div", { class: "sct-choices" });
    var feedback = el("div", { class: "sct-feedback" });
    var next = el("button", { type: "button", class: "md-button md-button--primary", text: "Next symbol" });
    var all = el("button", { type: "button", class: "md-button", text: "Show all symbols" });
    var sheet = el("div", { class: "sct-sheet", hidden: "hidden" });
    this.onTap = null;
    function ask() {
      if (n >= order.length) { order = shuffle(SYMBOLS); n = 0; }
      var s = order[n++];
      pic.innerHTML = '<svg viewBox="0 0 100 100" width="140" height="140">' + s.draw() + "</svg>";
      feedback.textContent = "";
      // Distractors from the same group first, since those are the ones that get confused.
      var same = shuffle(SYMBOLS.filter(function (o) { return o !== s && o.group === s.group; }));
      var other = shuffle(SYMBOLS.filter(function (o) { return o !== s && o.group !== s.group; }));
      var options = shuffle([s].concat(same.concat(other).slice(0, 3)));
      choices.textContent = "";
      delete choices.dataset.done;
      options.forEach(function (o) {
        var b = el("button", { type: "button", class: "md-button sct-choice", text: o.name });
        b.addEventListener("click", function () {
          if (choices.dataset.done) return;
          choices.dataset.done = "1";
          var ok = o === s;
          self.updateScore(ok);
          b.classList.add(ok ? "sct-good" : "sct-bad");
          Array.prototype.forEach.call(choices.children, function (c) { if (c.textContent === s.name) c.classList.add("sct-good"); });
          feedback.textContent = "";
          feedback.appendChild(el("p", { class: ok ? "sct-ok" : "sct-no", text: ok ? "Correct." : "It is: " + s.name + "." }));
          feedback.appendChild(el("p", { text: s.explain }));
        });
        choices.appendChild(b);
      });
    }
    all.addEventListener("click", function () {
      if (!sheet.hasAttribute("hidden")) { sheet.setAttribute("hidden", "hidden"); all.textContent = "Show all symbols"; return; }
      if (!sheet.firstChild) {
        SYMBOLS.forEach(function (s) {
          var fig = el("figure", {});
          fig.innerHTML = '<svg viewBox="0 0 100 100" width="72" height="72">' + s.draw() + "</svg>";
          fig.appendChild(el("figcaption", { text: s.name }));
          sheet.appendChild(fig);
        });
      }
      sheet.removeAttribute("hidden");
      all.textContent = "Hide the symbols";
    });
    next.addEventListener("click", ask);
    this.panel.appendChild(el("p", { class: "sct-prompt", text: "What does this chart symbol mean?" }));
    this.panel.appendChild(pic);
    this.panel.appendChild(choices);
    this.panel.appendChild(el("div", { class: "sct-actions" }, [next, all]));
    this.panel.appendChild(feedback);
    this.panel.appendChild(sheet);
    ask();
  };

  // ---------------------------------------------------------------- start

  var api = { checkAnswer: checkAnswer, parseNumber: parseNumber, inShape: inShape, SYMBOLS: SYMBOLS };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof document !== "undefined") {
    var start = function () {
      var root = document.getElementById("sectional-trainer");
      if (!root || root.dataset.ready || !window.SectionalFigures) return;
      root.dataset.ready = "1";
      root.textContent = "";
      var base = root.getAttribute("data-charts") || "charts/";
      var figures = window.SectionalFigures.map(function (f) {
        var copy = Object.assign({}, f);
        copy.src = base + f.image;
        return copy;
      });
      new Trainer(root, figures);
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
    // MkDocs Material's instant navigation swaps pages without a reload.
    if (window.document$ && window.document$.subscribe) window.document$.subscribe(start);
  }
})();
