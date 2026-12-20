/*
 * METAR and TAF trainer for the Part 107 course website.
 *
 * Everything runs in the browser. A report comes from the generator below or is pasted by
 * the learner; the same parser decodes both, and the questions are built from what it finds.
 * Code meanings follow the PHAK, chapter 13, and the Aviation Weather Handbook (FAA-H-8083-28).
 *
 * Licensed MIT, like the rest of the course's code (see LICENSE).
 */
(function () {
  "use strict";

  // ---------------------------------------------------------------- code tables

  var INTENSITY = { "-": "light", "+": "heavy", "": "moderate" };
  var DESCRIPTOR = {
    MI: "shallow", PR: "partial", BC: "patches of", DR: "low drifting", BL: "blowing",
    SH: "showers of", TS: "thunderstorm", FZ: "freezing",
  };
  var PHENOMENON = {
    DZ: "drizzle", RA: "rain", SN: "snow", SG: "snow grains", IC: "ice crystals",
    PL: "ice pellets", GR: "hail", GS: "small hail or snow pellets", UP: "unknown precipitation",
    BR: "mist", FG: "fog", FU: "smoke", VA: "volcanic ash", DU: "widespread dust", SA: "sand",
    HZ: "haze", PY: "spray", PO: "dust or sand whirls", SQ: "squalls", FC: "funnel cloud",
    SS: "sandstorm", DS: "duststorm",
  };
  var PRECIP = ["DZ", "RA", "SN", "SG", "IC", "PL", "GR", "GS", "UP"];
  var COVER = {
    SKC: "sky clear", CLR: "clear below 12,000 ft (automated station)", NSC: "no significant clouds",
    NCD: "no clouds detected", FEW: "few (1/8 to 2/8)", SCT: "scattered (3/8 to 4/8)",
    BKN: "broken (5/8 to 7/8)", OVC: "overcast (8/8)", VV: "sky obscured, vertical visibility",
  };
  var REMARKS = {
    AO1: "automated station without a precipitation sensor",
    AO2: "automated station with a precipitation sensor",
    PRESFR: "pressure falling rapidly",
    PRESRR: "pressure rising rapidly",
    TSNO: "thunderstorm sensor not working",
    $: "the station needs maintenance",
  };

  // ---------------------------------------------------------------- parsing helpers

  function tokenize(raw) {
    return raw.toUpperCase().replace(/=/g, " ").trim().split(/\s+/).filter(Boolean);
  }

  function fmtNum(n) {
    return n.toLocaleString("en-US");
  }

  function fmtVis(v) {
    if (!v) return "";
    if (v.metres !== undefined) return v.metres >= 9999 ? "10 km or more" : fmtNum(v.metres) + " m";
    var whole = Math.floor(v.sm + 1e-9);
    var frac = v.sm - whole;
    var fracText = "";
    var fractions = [[1, 16], [1, 8], [3, 16], [1, 4], [5, 16], [3, 8], [1, 2], [5, 8], [3, 4], [7, 8]];
    for (var i = 0; i < fractions.length; i++) {
      if (Math.abs(frac - fractions[i][0] / fractions[i][1]) < 1e-6) fracText = fractions[i][0] + "/" + fractions[i][1];
    }
    var num = whole && fracText ? whole + " " + fracText : whole ? String(whole) : fracText || "0";
    var unit = v.sm === 1 && !v.plus && !v.minus ? " statute mile" : " statute miles";
    return (v.plus ? "more than " : v.minus ? "less than " : "") + num + unit;
  }

  function weatherMeaning(w) {
    if (w.intensity === "+" && w.phenomena.indexOf("FC") >= 0) return "tornado or waterspout";
    var hasPrecip = w.phenomena.some(function (p) { return PRECIP.indexOf(p) >= 0; });
    var drifting = w.descriptor === "BL" || w.descriptor === "DR";
    // Intensity describes precipitation; "moderate" is implied when no sign is given.
    var intensity = w.intensity === "VC" ? "" : w.intensity ? INTENSITY[w.intensity] : hasPrecip && !drifting ? "moderate" : "";
    var phen = w.phenomena.map(function (p) { return PHENOMENON[p]; }).join(" and ");
    var text;
    if (w.descriptor === "TS") text = "thunderstorm" + (phen ? " with " + [intensity, phen].join(" ") : "");
    else if (w.descriptor === "SH") text = phen ? [intensity, phen, "showers"].join(" ") : "showers";
    else if (w.descriptor) text = [intensity, DESCRIPTOR[w.descriptor].replace(" of", ""), phen].join(" ");
    else text = [intensity, phen].join(" ");
    text = text.replace(/\s+/g, " ").trim();
    return w.intensity === "VC" ? text + " in the vicinity (5 to 10 SM from the airport)" : text;
  }

  var WX_RE = /^(-|\+|VC)?(MI|PR|BC|DR|BL|SH|TS|FZ)?((?:DZ|RA|SN|SG|IC|PL|GR|GS|UP|BR|FG|FU|VA|DU|SA|HZ|PY|PO|SQ|FC|SS|DS)*)$/;

  function parseWeather(tok) {
    var m = WX_RE.exec(tok);
    if (!m || (!m[2] && !m[3])) return null;
    var w = { text: tok, intensity: m[1] || "", descriptor: m[2] || "", phenomena: m[3] ? m[3].match(/../g) : [] };
    w.meaning = weatherMeaning(w);
    return w;
  }

  function parseSky(tok) {
    if (/^(SKC|CLR|NSC|NCD)$/.test(tok)) return { cover: tok, height: null, meaning: COVER[tok] };
    var m = /^(FEW|SCT|BKN|OVC|VV)(\d{3}|\/\/\/)(CB|TCU)?$/.exec(tok);
    if (!m) return null;
    var height = m[2] === "///" ? null : parseInt(m[2], 10) * 100;
    var s = { cover: m[1], height: height, type: m[3] || "" };
    s.meaning = COVER[m[1]] + (height === null ? ", height not reported" : " at " + fmtNum(height) + " ft AGL");
    if (s.type === "CB") s.meaning += ", cumulonimbus";
    if (s.type === "TCU") s.meaning += ", towering cumulus";
    return s;
  }

  function ceilingOf(sky) {
    var c = null;
    sky.forEach(function (s) {
      if ((s.cover === "BKN" || s.cover === "OVC" || s.cover === "VV") && s.height !== null) {
        if (c === null || s.height < c.height) c = s;
      }
    });
    return c;
  }

  function parseTemp(t) {
    return t.charAt(0) === "M" ? -parseInt(t.slice(1), 10) : parseInt(t, 10);
  }

  // Parses one weather element (wind, visibility, weather, sky and so on) at tokens[i].
  // Returns { n: tokens used, kind, meaning, apply(data) } or null.
  function parseElement(tokens, i) {
    var tok = tokens[i];
    var m;
    if ((m = /^(\d{3}|VRB)(\d{2,3})(?:G(\d{2,3}))?(KT|MPS)$/.exec(tok))) {
      var unit = m[4] === "KT" ? "kt" : "m/s";
      var wind = {
        dir: m[1] === "VRB" ? null : parseInt(m[1], 10), vrb: m[1] === "VRB",
        speed: parseInt(m[2], 10), gust: m[3] ? parseInt(m[3], 10) : 0, unit: unit,
      };
      wind.calm = !wind.vrb && wind.dir === 0 && wind.speed === 0;
      var meaning = wind.calm ? "wind calm"
        : "wind " + (wind.vrb ? "variable in direction" : "from " + m[1] + "° true") + " at " + wind.speed + " " + unit +
          (wind.gust ? ", gusting " + wind.gust + " " + unit : "");
      return { n: 1, kind: "wind", meaning: meaning, apply: function (d) { d.wind = wind; } };
    }
    if ((m = /^(\d{3})V(\d{3})$/.exec(tok))) {
      return {
        n: 1, kind: "wind", meaning: "wind direction varying between " + m[1] + "° and " + m[2] + "° true",
        apply: function (d) { if (d.wind) { d.wind.varFrom = +m[1]; d.wind.varTo = +m[2]; } },
      };
    }
    // Visibility, including a whole number and a fraction split across two tokens ("1 1/2SM").
    if (/^\d$/.test(tok) && tokens[i + 1] && /^\d\/\d{1,2}SM$/.test(tokens[i + 1])) {
      var f = tokens[i + 1].replace("SM", "").split("/");
      var vis2 = { sm: parseInt(tok, 10) + f[0] / f[1] };
      return { n: 2, kind: "vis", meaning: "visibility " + fmtVis(vis2), apply: function (d) { d.vis = vis2; } };
    }
    if ((m = /^([MP])?(\d{1,2})?(?:(\d{1,2})\/(\d{1,2}))?SM$/.exec(tok)) && (m[2] || m[3])) {
      var sm = (m[2] ? parseInt(m[2], 10) : 0) + (m[3] ? m[3] / m[4] : 0);
      var vis = { sm: sm, plus: m[1] === "P", minus: m[1] === "M" };
      return { n: 1, kind: "vis", meaning: "visibility " + fmtVis(vis), apply: function (d) { d.vis = vis; } };
    }
    if (/^\d{4}$/.test(tok)) {
      var visM = { metres: parseInt(tok, 10), sm: Math.min(parseInt(tok, 10), 9999) / 1609.344 };
      if (visM.metres >= 9999) visM.plus = true;
      return { n: 1, kind: "vis", meaning: "visibility " + fmtVis(visM) + " (international format)", apply: function (d) { d.vis = visM; } };
    }
    if (tok === "CAVOK") {
      return {
        n: 1, kind: "vis", meaning: "ceiling and visibility OK: 10 km or more, no clouds below 5,000 ft, no significant weather",
        apply: function (d) { d.vis = { sm: 6.2, plus: true, metres: 9999 }; d.cavok = true; },
      };
    }
    if ((m = /^R(\d{2}[LRC]?)\/([MP]?\d{4})(?:V([MP]?\d{4}))?FT/.exec(tok))) {
      return { n: 1, kind: "rvr", meaning: "runway visual range on runway " + m[1] + ": " + m[2] + (m[3] ? " to " + m[3] : "") + " ft", apply: function () {} };
    }
    var w = parseWeather(tok);
    if (w) return { n: 1, kind: "wx", meaning: w.meaning, apply: function (d) { d.wx.push(w); } };
    if (tok === "NSW") return { n: 1, kind: "wx", meaning: "no significant weather", apply: function (d) { d.nsw = true; } };
    var s = parseSky(tok);
    if (s) return { n: 1, kind: "sky", meaning: s.meaning, apply: function (d) { d.sky.push(s); } };
    if ((m = /^WS(\d{3})\/(\d{3})(\d{2,3})KT$/.exec(tok))) {
      return {
        n: 1, kind: "ws", meaning: "low-level wind shear: at " + fmtNum(+m[1] * 100) + " ft AGL the wind is from " + m[2] + "° at " + (+m[3]) + " kt",
        apply: function (d) { d.windShear = true; },
      };
    }
    return null;
  }

  function newData() {
    return { wx: [], sky: [] };
  }

  function remarkMeaning(tok) {
    var m;
    if (REMARKS[tok]) return REMARKS[tok];
    if ((m = /^SLP(\d{3})$/.exec(tok))) {
      var hpa = parseInt(m[1], 10) / 10 + (parseInt(m[1], 10) < 500 ? 1000 : 900);
      return "sea-level pressure " + hpa.toFixed(1) + " hPa";
    }
    if ((m = /^T([01])(\d{3})([01])(\d{3})$/.exec(tok))) {
      var t = (m[1] === "1" ? -1 : 1) * parseInt(m[2], 10) / 10;
      var d = (m[3] === "1" ? -1 : 1) * parseInt(m[4], 10) / 10;
      return "temperature " + t.toFixed(1) + " °C, dew point " + d.toFixed(1) + " °C (to the tenth)";
    }
    return null;
  }

  // ---------------------------------------------------------------- METAR

  function parseMetar(raw) {
    var tokens = tokenize(raw);
    var groups = [];
    var data = newData();
    var i = 0;
    function add(text, kind, meaning) { groups.push({ text: text, kind: kind, meaning: meaning }); }

    if (tokens[i] === "METAR" || tokens[i] === "SPECI") {
      data.type = tokens[i];
      add(tokens[i], "type", tokens[i] === "METAR" ? "routine hourly report" : "special report, issued when conditions change significantly");
      i++;
    } else {
      data.type = "METAR";
    }
    if (tokens[i] && /^[A-Z][A-Z0-9]{3}$/.test(tokens[i])) {
      data.station = tokens[i];
      add(tokens[i], "station", "station identifier (ICAO code)");
      i++;
    } else {
      throw new Error("The report should start with METAR or SPECI and a four-letter station code, such as KDEN.");
    }
    var m = tokens[i] && /^(\d{2})(\d{2})(\d{2})Z$/.exec(tokens[i]);
    if (!m) throw new Error("Expected the date and time group after the station, such as 191753Z.");
    data.day = +m[1]; data.hour = +m[2]; data.minute = +m[3];
    add(tokens[i], "time", "issued on day " + data.day + " of the month at " + m[2] + m[3] + " UTC (Zulu)");
    i++;
    while (tokens[i] === "AUTO" || tokens[i] === "COR") {
      data[tokens[i].toLowerCase()] = true;
      add(tokens[i], "mod", tokens[i] === "AUTO" ? "fully automated report, no human observer" : "corrected report");
      i++;
    }
    while (i < tokens.length && tokens[i] !== "RMK") {
      var tok = tokens[i];
      if ((m = /^(M?\d{2})\/(M?\d{2})?$/.exec(tok))) {
        data.temp = parseTemp(m[1]);
        data.dew = m[2] ? parseTemp(m[2]) : null;
        add(tok, "temp", "temperature " + data.temp + " °C" + (data.dew !== null ? ", dew point " + data.dew + " °C" : ", dew point missing"));
        i++; continue;
      }
      if ((m = /^A(\d{4})$/.exec(tok))) {
        data.altim = parseInt(m[1], 10) / 100;
        add(tok, "altim", "altimeter setting " + data.altim.toFixed(2) + " inches of mercury");
        i++; continue;
      }
      if ((m = /^Q(\d{4})$/.exec(tok))) {
        data.qnh = parseInt(m[1], 10);
        add(tok, "altim", "altimeter setting " + data.qnh + " hPa (international format)");
        i++; continue;
      }
      var el = parseElement(tokens, i);
      if (el) {
        el.apply(data);
        add(tokens.slice(i, i + el.n).join(" "), el.kind, el.meaning);
        i += el.n; continue;
      }
      add(tok, "unknown", "not decoded by this trainer");
      i++;
    }
    if (tokens[i] === "RMK") {
      var rest = tokens.slice(i + 1);
      add("RMK", "rmk", "remarks follow");
      rest.forEach(function (r) {
        var meaning = remarkMeaning(r);
        add(r, "rmk", meaning || "remark (the knowledge test rarely asks about these)");
      });
    }
    data.ceiling = ceilingOf(data.sky);
    return { kind: "METAR", raw: tokens.join(" "), groups: groups, data: data };
  }

  // ---------------------------------------------------------------- TAF

  // Hours since the start of the month, so that times can be compared. Day 1 after day 31 rolls over.
  function hourIndex(day, hour, refDay) {
    if (refDay && day < refDay - 7) day += 31;
    return day * 24 + hour;
  }

  function fmtDayHour(day, hour, minute) {
    var hh = ("0" + hour).slice(-2) + (minute === undefined ? "" : ("0" + minute).slice(-2));
    return "day " + day + " at " + hh + "Z";
  }

  function parseTaf(raw) {
    var tokens = tokenize(raw);
    var groups = [];
    var i = 0;
    function add(text, kind, meaning, period) { groups.push({ text: text, kind: kind, meaning: meaning, period: period }); }

    if (tokens[i] === "TAF") { add("TAF", "type", "terminal aerodrome forecast, for about 5 SM around the airport"); i++; }
    if (tokens[i] === "AMD" || tokens[i] === "COR") {
      add(tokens[i], "mod", tokens[i] === "AMD" ? "amended forecast" : "corrected forecast"); i++;
    }
    if (!tokens[i] || !/^[A-Z][A-Z0-9]{3}$/.test(tokens[i])) {
      throw new Error("The forecast should start with TAF and a four-letter station code, such as TAF KDEN.");
    }
    var taf = { station: tokens[i], periods: [] };
    add(tokens[i], "station", "station identifier (ICAO code)"); i++;
    var m = tokens[i] && /^(\d{2})(\d{2})(\d{2})Z$/.exec(tokens[i]);
    if (m) {
      taf.issued = { day: +m[1], hour: +m[2], minute: +m[3] };
      add(tokens[i], "time", "issued " + fmtDayHour(+m[1], +m[2], +m[3])); i++;
    }
    m = tokens[i] && /^(\d{2})(\d{2})\/(\d{2})(\d{2})$/.exec(tokens[i]);
    if (!m) throw new Error("Expected the valid period after the station and issue time, such as 1912/2018.");
    taf.from = { day: +m[1], hour: +m[2] };
    taf.to = { day: +m[3], hour: +m[4] };
    var ref = taf.from.day;
    taf.start = hourIndex(taf.from.day, taf.from.hour);
    taf.end = hourIndex(taf.to.day, taf.to.hour, ref);
    add(tokens[i], "valid", "valid from " + fmtDayHour(taf.from.day, taf.from.hour) + " to " + fmtDayHour(taf.to.day, taf.to.hour) +
      " (" + (taf.end - taf.start) + " hours)");
    i++;

    var period = { change: "BASE", start: taf.start, end: taf.end, data: newData() };
    var main = period; // the opening forecast or the latest FM group
    taf.periods.push(period);

    while (i < tokens.length) {
      var tok = tokens[i];
      var started = null;
      if ((m = /^FM(\d{2})(\d{2})(\d{2})$/.exec(tok))) {
        started = { change: "FM", start: hourIndex(+m[1], +m[2], ref) + (+m[3]) / 60, end: taf.end,
          meaning: "from " + fmtDayHour(+m[1], +m[2], +m[3]) + ": a rapid change; these conditions replace all earlier ones", n: 1 };
      } else if ((m = /^PROB(\d{2})$/.exec(tok))) {
        var isTempo = tokens[i + 1] === "TEMPO";
        var tm = /^(\d{2})(\d{2})\/(\d{2})(\d{2})$/.exec(tokens[i + (isTempo ? 2 : 1)] || "");
        if (tm) {
          started = { change: "PROB", prob: +m[1], start: hourIndex(+tm[1], +tm[2], ref), end: hourIndex(+tm[3], +tm[4], ref), n: isTempo ? 3 : 2,
            meaning: m[1] + "% chance of these conditions between " + fmtDayHour(+tm[1], +tm[2]) + " and " + fmtDayHour(+tm[3], +tm[4]) };
        }
      } else if (tok === "TEMPO" || tok === "BECMG") {
        var tw = /^(\d{2})(\d{2})\/(\d{2})(\d{2})$/.exec(tokens[i + 1] || "");
        if (tw) {
          var between = fmtDayHour(+tw[1], +tw[2]) + " and " + fmtDayHour(+tw[3], +tw[4]);
          started = { change: tok, start: hourIndex(+tw[1], +tw[2], ref), end: hourIndex(+tw[3], +tw[4], ref), n: 2,
            meaning: tok === "TEMPO"
              ? "temporary changes between " + between + ", each lasting less than an hour and covering less than half the period"
              : "conditions change gradually between " + between + " and then last" };
        }
      }
      if (started) {
        period = { change: started.change, prob: started.prob, start: started.start, end: started.end, data: newData() };
        if (started.change === "FM") { main.end = started.start; main = period; }
        taf.periods.push(period);
        add(tokens.slice(i, i + started.n).join(" "), "change", started.meaning, taf.periods.length - 1);
        i += started.n; continue;
      }
      var el = parseElement(tokens, i);
      if (el) {
        el.apply(period.data);
        add(tokens.slice(i, i + el.n).join(" "), el.kind, el.meaning, taf.periods.length - 1);
        i += el.n; continue;
      }
      add(tok, "unknown", "not decoded by this trainer", taf.periods.length - 1);
      i++;
    }
    taf.periods.forEach(function (p) { p.data.ceiling = ceilingOf(p.data.sky); });
    return { kind: "TAF", raw: tokens.join(" "), groups: groups, data: taf };
  }

  // The prevailing forecast at hour t: the base, replaced by each FM group that has started,
  // with BECMG changes applied once they finish. TEMPO and PROB groups are reported separately.
  function prevailing(taf, t) {
    var cur = null;
    var source = [];
    taf.periods.forEach(function (p, idx) {
      if (p.change === "BASE" || (p.change === "FM" && p.start <= t)) {
        cur = JSON.parse(JSON.stringify(p.data));
        source = [idx];
      } else if (p.change === "BECMG" && p.end <= t && cur) {
        ["wind", "vis"].forEach(function (k) { if (p.data[k]) cur[k] = p.data[k]; });
        if (p.data.wx.length || p.data.nsw) cur.wx = p.data.wx;
        if (p.data.sky.length) { cur.sky = p.data.sky; }
        cur.ceiling = ceilingOf(cur.sky);
        source.push(idx);
      }
    });
    var temporary = [];
    taf.periods.forEach(function (p, idx) {
      if ((p.change === "TEMPO" || p.change === "PROB") && p.start <= t && t < p.end) temporary.push(idx);
    });
    return { data: cur, source: source, temporary: temporary };
  }

  function inBecmgWindow(taf, t) {
    return taf.periods.some(function (p) { return p.change === "BECMG" && p.start <= t && t < p.end; });
  }

  // ---------------------------------------------------------------- report generator

  var STATIONS = [
    ["KDEN", 5434], ["KORD", 680], ["KATL", 1026], ["KSEA", 433], ["KBOS", 20], ["KDFW", 607],
    ["KPHX", 1135], ["KMSP", 841], ["KSLC", 4227], ["KJFK", 13], ["KLAX", 128], ["KMIA", 9],
    ["KBNA", 599], ["KGGG", 365], ["KABQ", 5355], ["KMCI", 1026], ["PANC", 152], ["PHNL", 13],
  ];

  function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function pad(n, w) { var s = String(Math.abs(n)); while (s.length < w) s = "0" + s; return s; }
  function tempText(t) { return (t < 0 ? "M" : "") + pad(t, 2); }
  function hgt(h) { return pad(Math.round(h / 100), 3); }

  var VIS_STEPS = ["1/4", "1/2", "3/4", "1", "1 1/4", "1 1/2", "2", "2 1/2", "3", "4", "5", "6", "7", "10"];
  function visBetween(lo, hi) {
    var opts = VIS_STEPS.filter(function (v) {
      var n = v.split(" ").reduce(function (s, p) { return s + (p.indexOf("/") >= 0 ? p.split("/")[0] / p.split("/")[1] : +p); }, 0);
      return n >= lo && n <= hi;
    });
    return pick(opts) + "SM";
  }

  function windText(o) {
    if (o.calm) return "00000KT";
    var dir = o.vrb ? "VRB" : pad(o.dir, 3);
    return dir + pad(o.speed, 2) + (o.gust ? "G" + pad(o.gust, 2) : "") + "KT";
  }

  function randomWind(min, max, gusty) {
    var speed = rnd(min, max);
    if (speed < 3) return { calm: true };
    if (speed <= 5 && Math.random() < 0.3) return { vrb: true, speed: speed };
    var w = { dir: rnd(1, 36) * 10, speed: speed };
    if (gusty && speed >= 10) w.gust = speed + rnd(6, 15);
    return w;
  }

  function cloudLayers(spec) {
    // spec: list of [cover, minFt, maxFt, type?], heights forced to increase.
    var last = 0;
    return spec.map(function (s) {
      var h = Math.max(last + 300, rnd(s[1] / 100, s[2] / 100) * 100);
      last = h;
      return s[0] + hgt(h) + (s[3] || "");
    });
  }

  var SCENARIOS = {
    clear: function () {
      return { wind: randomWind(3, 14, true), vis: "10SM", wx: [], sky: pick([["CLR"], cloudLayers([["FEW", 4000, 9000]]), cloudLayers([["SCT", 5000, 9000], ["BKN", 15000, 25000]])]),
        temp: rnd(8, 32), spread: rnd(6, 18) };
    },
    marginal: function () {
      return { wind: randomWind(3, 12, false), vis: visBetween(3, 5), wx: [pick(["BR", "HZ", "-RA"])],
        sky: cloudLayers(pick([[["SCT", 800, 1500], ["BKN", 1500, 2900]], [["OVC", 1000, 2900]], [["FEW", 600, 1000], ["BKN", 1200, 2500], ["OVC", 4000, 6000]]])),
        temp: rnd(5, 22), spread: rnd(1, 4) };
    },
    fog: function () {
      var sky = pick([["VV00" + rnd(1, 3)], cloudLayers([["OVC", 200, 600]]), cloudLayers([["BKN", 200, 500], ["OVC", 900, 1500]])]);
      var temp = rnd(-4, 15);
      // Freezing fog only below 0 °C. Fog needs visibility under 5/8 SM; at 5/8 SM or more it is mist.
      var vis = visBetween(0.25, 1);
      var thick = /^(1\/4|1\/2)SM$/.test(vis);
      var wx = !thick ? "BR" : temp < 0 ? "FZFG" : "FG";
      return { wind: randomWind(0, 5, false), vis: vis, wx: [wx], sky: sky, temp: temp, spread: rnd(0, 1) };
    },
    thunderstorm: function () {
      var wx = pick([["TSRA"], ["+TSRA"], ["-TSRA", "BR"], ["VCTS"], ["TSRAGR"], ["VCSH"]]);
      return { wind: randomWind(10, 28, true), vis: wx[0] === "VCTS" || wx[0] === "VCSH" ? visBetween(6, 10) : visBetween(0.5, 5), wx: wx,
        sky: cloudLayers(pick([[["SCT", 2000, 4000, "CB"], ["BKN", 6000, 9000]], [["BKN", 1500, 3500, "CB"], ["OVC", 6000, 10000]], [["FEW", 1000, 2000], ["SCT", 3500, 5000, "TCU"], ["BKN", 8000, 12000]]])),
        temp: rnd(20, 33), spread: rnd(2, 10), speci: Math.random() < 0.3 };
    },
    snow: function () {
      return { wind: randomWind(4, 20, true), vis: visBetween(0.5, 3), wx: [pick(["-SN", "SN", "+SN", "-SN BR", "BLSN", "-FZDZ"])],
        sky: cloudLayers(pick([[["OVC", 500, 1500]], [["BKN", 600, 1200], ["OVC", 2000, 3500]], [["SCT", 400, 800], ["OVC", 1200, 2000]]])),
        temp: rnd(-15, 0), spread: rnd(0, 3) };
    },
    windy: function () {
      var w = randomWind(15, 30, true);
      if (w.dir) { w.varFrom = (w.dir + 330) % 360 || 360; w.varTo = (w.dir + 30) % 360 || 360; w.showVar = Math.random() < 0.6; }
      return { wind: w, vis: pick(["10SM", "7SM", visBetween(3, 6)]), wx: [],
        sky: cloudLayers(pick([[["SCT", 3500, 6000]], [["FEW", 4000, 6000], ["BKN", 7000, 12000]]])), temp: rnd(10, 30), spread: rnd(8, 20) };
    },
    rain: function () {
      return { wind: randomWind(5, 16, true), vis: visBetween(2, 7), wx: [pick(["-RA", "RA", "+RA", "-SHRA", "SHRA", "-DZ", "RA BR"])],
        sky: cloudLayers(pick([[["BKN", 800, 2000], ["OVC", 3000, 5000]], [["SCT", 1500, 2500], ["OVC", 3500, 6000]], [["OVC", 600, 1200]]])),
        temp: rnd(4, 24), spread: rnd(1, 4) };
    },
  };

  function fixVis(v) { return v.replace(" ", "_"); }
  // A TAF gives visibility over 6 SM as P6SM.
  function tafVis(v) { return /^([7-9]|10)SM$/.test(v) ? "P6SM" : fixVis(v); }

  function generateMetar() {
    var station = pick(STATIONS);
    var key = pick(Object.keys(SCENARIOS));
    var s = SCENARIOS[key]();
    var day = rnd(1, 28), hour = rnd(0, 23);
    var minute = s.speci ? rnd(0, 59) : 53;
    var auto = Math.random() < 0.25;
    var temp = s.temp, dew = temp - s.spread;
    var altim = rnd(2950, 3040);
    var parts = [s.speci ? "SPECI" : "METAR", station[0], pad(day, 2) + pad(hour, 2) + pad(minute, 2) + "Z"];
    if (auto) parts.push("AUTO");
    parts.push(windText(s.wind));
    if (s.wind.showVar) parts.push(pad(s.wind.varFrom, 3) + "V" + pad(s.wind.varTo, 3));
    parts.push(fixVis(s.vis));
    parts = parts.concat(s.wx.join(" ").split(" ").filter(Boolean));
    parts = parts.concat(s.sky);
    parts.push(tempText(temp) + "/" + tempText(dew));
    parts.push("A" + altim);
    var rmk = ["RMK", "AO2"];
    var slp = Math.round(altim / 100 * 33.8639 * 10) % 1000;
    rmk.push("SLP" + pad(slp, 3));
    var tt = temp * 10 + rnd(-4, 4), dd = Math.min(tt, dew * 10 + rnd(-4, 4));
    rmk.push("T" + (tt < 0 ? 1 : 0) + pad(tt, 3) + (dd < 0 ? 1 : 0) + pad(dd, 3));
    if (Math.random() < 0.12) rmk.push(pick(["PRESFR", "PRESRR"]));
    return parts.concat(rmk).join(" ").replace(/_/g, " ");
  }

  function scenarioGroups(s) {
    var g = [windText(s.wind), tafVis(s.vis)].concat(s.wx.join(" ").split(" ").filter(Boolean));
    return g.concat(s.sky).join(" ");
  }

  function generateTaf() {
    var station = pick(STATIONS)[0];
    var day = rnd(2, 27);
    var issueHour = pick([0, 6, 12, 18]);
    var length = pick([24, 24, 30]);
    var start = issueHour, endAbs = issueHour + length;
    var endDay = day + Math.floor(endAbs / 24), endHour = endAbs % 24;
    if (endHour === 0) { endDay -= 1; endHour = 24; }
    var lines = ["TAF", station, pad(issueHour ? day : day - 1, 2) + pad((issueHour + 23) % 24, 2) + "40Z", pad(day, 2) + pad(start, 2) + "/" + pad(endDay, 2) + pad(endHour, 2)];
    var keys = Object.keys(SCENARIOS);
    var body = [scenarioGroups(SCENARIOS[pick(keys)]())];
    var t = start + rnd(4, 7);
    var changes = rnd(2, 4);
    var usedProb = false;
    for (var c = 0; c < changes && t < endAbs - 3; c++) {
      var at = { day: day + Math.floor(t / 24), hour: t % 24 };
      var kind = pick(["FM", "FM", "TEMPO", "BECMG", "PROB"]);
      var sc = SCENARIOS[pick(keys)]();
      if (kind === "FM") {
        body.push("FM" + pad(at.day, 2) + pad(at.hour, 2) + "00 " + scenarioGroups(sc));
        t += rnd(4, 8);
      } else {
        var dur = kind === "BECMG" ? 2 : rnd(2, 5);
        var e = Math.min(t + dur, endAbs);
        var window_ = pad(at.day, 2) + pad(at.hour, 2) + "/" + pad(day + Math.floor(e / 24), 2) + pad(e % 24 || 24, 2);
        if (e % 24 === 0) window_ = pad(at.day, 2) + pad(at.hour, 2) + "/" + pad(day + Math.floor(e / 24) - 1, 2) + "24";
        var groups;
        if (kind === "PROB") {
          if (usedProb || t - start < 6) { c--; kind = "TEMPO"; continue; }
          usedProb = true;
          groups = SCENARIOS.thunderstorm();
          body.push("PROB30 " + window_ + " " + [tafVis(groups.vis)].concat(groups.wx).concat(groups.sky.slice(0, 1)).join(" "));
        } else if (kind === "TEMPO") {
          groups = pick([SCENARIOS.rain, SCENARIOS.thunderstorm, SCENARIOS.marginal, SCENARIOS.fog])();
          body.push("TEMPO " + window_ + " " + [tafVis(groups.vis)].concat(groups.wx).concat(groups.sky.slice(0, 1)).join(" "));
        } else {
          body.push("BECMG " + window_ + " " + windText(sc.wind) + " " + sc.sky.join(" "));
        }
        t = e + rnd(1, 4);
      }
    }
    return lines.concat(body).join(" ").replace(/_/g, " ");
  }

  // ---------------------------------------------------------------- answer checking

  function parseVisInput(s) {
    s = s.trim().toUpperCase().replace(/SM$/, "").replace(/MILES?$/, "").trim();
    var plus = /^(P|>|MORE THAN|OVER)\s*/.test(s) || /\+$/.test(s);
    var minus = /^(M|<|LESS THAN)\s*/.test(s);
    s = s.replace(/^(P|>|MORE THAN|OVER|M|<|LESS THAN)\s*/, "").replace(/\+$/, "").trim();
    var total = 0;
    var ok = s.length > 0;
    s.split(/\s+/).forEach(function (p) {
      if (/^\d+\/\d+$/.test(p)) total += p.split("/")[0] / p.split("/")[1];
      else if (/^\d+(\.\d+)?$/.test(p)) total += parseFloat(p);
      else ok = false;
    });
    return ok ? { sm: total, plus: plus, minus: minus } : null;
  }

  function checkVis(expected) {
    return function (input) {
      var v = parseVisInput(input);
      if (!v) return false;
      if (Math.abs(v.sm - expected.sm) > 0.01) return false;
      return !!v.plus === !!expected.plus && !!v.minus === !!expected.minus;
    };
  }

  function checkNumber(expected, tol) {
    return function (input) {
      var n = parseFloat(String(input).replace(/,/g, "").replace(/[^\d.\-]/g, ""));
      return !isNaN(n) && Math.abs(n - expected) <= (tol || 0);
    };
  }

  function checkCeiling(expected) {
    return function (input) {
      var s = String(input).trim().toLowerCase();
      if (expected === null) return /^(none|no|no ceiling|n\/a|-)$/.test(s);
      return checkNumber(expected, 0)(s);
    };
  }

  function checkDigits(expected) {
    return function (input) { return String(input).replace(/\D/g, "") === expected; };
  }

  function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = arr[i]; arr[i] = arr[j]; arr[j] = t; }
    return arr;
  }

  // Plausible wrong readings of a weather group, made by changing one part of it.
  function weatherChoices(w) {
    var wrong = {};
    var tries = 0;
    var correct = w.meaning;
    while (Object.keys(wrong).length < 3 && tries < 60) {
      tries++;
      var alt = { intensity: w.intensity, descriptor: w.descriptor, phenomena: w.phenomena.slice() };
      var r = Math.random();
      if (r < 0.35) alt.intensity = pick(["-", "+", "", "VC"].filter(function (x) { return x !== w.intensity; }));
      else if (r < 0.6) alt.descriptor = pick(["", "SH", "TS", "FZ", "BL"].filter(function (x) { return x !== w.descriptor; }));
      else if (alt.phenomena.length) {
        var swap = { RA: ["SN", "DZ"], SN: ["RA", "SG"], DZ: ["RA", "BR"], BR: ["FG", "HZ"], FG: ["BR", "FU"], HZ: ["FU", "BR"], GR: ["GS", "PL"], DU: ["SA", "HZ"] };
        var k = Math.floor(Math.random() * alt.phenomena.length);
        alt.phenomena[k] = pick(swap[alt.phenomena[k]] || ["RA", "SN", "BR"]);
      } else alt.phenomena = [pick(["RA", "SN", "BR"])];
      if (!alt.descriptor && !alt.phenomena.length) continue;
      var meaning = weatherMeaning(alt);
      if (meaning && meaning !== correct) wrong[meaning] = true;
    }
    return shuffle([correct].concat(Object.keys(wrong)));
  }

  function yesNo(answer) {
    return { type: "choice", choices: ["Yes", "No"], answer: answer ? "Yes" : "No" };
  }

  // ---------------------------------------------------------------- question builders

  function groupIndex(report, kind, text) {
    for (var i = 0; i < report.groups.length; i++) {
      var g = report.groups[i];
      if (g.kind === kind && (text === undefined || g.text === text)) return i;
    }
    return -1;
  }

  function metarQuestions(report) {
    var d = report.data;
    var q = [];
    var gTime = groupIndex(report, "time");
    q.push({ prompt: "Day of the month of the report", type: "number", check: checkNumber(d.day), answer: String(d.day), groups: [gTime],
      explain: "The first two digits of the time group are the day of the month." });
    q.push({ prompt: "Time of the report (UTC, 4 digits, for example 1753)", type: "text", check: checkDigits(pad(d.hour, 2) + pad(d.minute, 2)),
      answer: pad(d.hour, 2) + pad(d.minute, 2) + "Z", groups: [gTime],
      explain: "The last four digits before Z are hours and minutes in UTC (Zulu), not local time." });

    if (d.wind) {
      var gWind = report.groups.map(function (g, i) { return g.kind === "wind" ? i : -1; }).filter(function (i) { return i >= 0; });
      if (d.wind.calm) {
        q.push({ prompt: "What is the wind?", type: "choice", choices: ["Calm", "Variable in direction", "From the north (000°), speed missing", "Not reported"], answer: "Calm", groups: gWind,
          explain: "00000KT means calm wind." });
      } else if (d.wind.vrb) {
        q.push({ prompt: "What does VRB mean in the wind group?", type: "choice",
          choices: ["The direction is variable", "The wind is gusting", "The speed varies", "The wind is from the north"], answer: "The direction is variable", groups: gWind,
          explain: "VRB replaces the direction when it is variable, usually at speeds of 6 kt or less." });
        q.push({ prompt: "Wind speed (kt)", type: "number", check: checkNumber(d.wind.speed), answer: d.wind.speed + " kt", groups: gWind,
          explain: "The two digits after VRB are the speed in knots." });
      } else {
        q.push({ prompt: "Wind direction (degrees)", type: "number", check: checkNumber(d.wind.dir), answer: pad(d.wind.dir, 3) + "°", groups: gWind,
          explain: "The first three digits are the direction the wind blows from, in degrees true." });
        q.push({ prompt: "Is that direction true or magnetic?", type: "choice", choices: ["True", "Magnetic"], answer: "True", groups: gWind,
          explain: "Written reports (METAR, TAF) give wind in degrees true. Only spoken reports such as ATIS give magnetic." });
        q.push({ prompt: "Wind speed (kt)", type: "number", check: checkNumber(d.wind.speed), answer: d.wind.speed + " kt", groups: gWind,
          explain: "The next two digits are the sustained speed in knots." });
        q.push({ prompt: "Gusts (kt, 0 if none)", type: "number", check: checkNumber(d.wind.gust), answer: d.wind.gust ? d.wind.gust + " kt" : "no gusts", groups: gWind,
          explain: d.wind.gust ? "G" + d.wind.gust + " means gusts to " + d.wind.gust + " kt." : "There is no G in the wind group, so no gusts are reported." });
      }
    }

    if (d.vis && d.vis.metres === undefined) {
      q.push({ prompt: "Visibility (statute miles, for example 1 1/2)", type: "text", check: checkVis(d.vis), answer: fmtVis(d.vis), groups: [groupIndex(report, "vis")],
        explain: "Visibility is in statute miles; P means more than and M means less than." });
      q.push(Object.assign(yesNo(d.vis.sm >= 3 && !d.vis.minus), {
        prompt: "Does the visibility meet the Part 107 minimum of 3 SM?", groups: [groupIndex(report, "vis")],
        explain: "14 CFR 107.51(c) requires flight visibility of at least 3 SM from the control station. A surface report is a guide, not a measurement of flight visibility." }));
    }

    d.wx.forEach(function (w) {
      q.push({ prompt: "What does " + w.text + " mean?", type: "choice", choices: weatherChoices(w), answer: w.meaning, groups: [groupIndex(report, "wx", w.text)],
        explain: "Read it as intensity (- light, none moderate, + heavy, VC vicinity), then descriptor, then the weather itself." });
    });

    if (d.sky.length) {
      var gSky = report.groups.map(function (g, i) { return g.kind === "sky" ? i : -1; }).filter(function (i) { return i >= 0; });
      var c = d.ceiling;
      q.push({ prompt: "Ceiling (ft AGL, or \"none\")", type: "text", check: checkCeiling(c ? c.height : null), answer: c ? fmtNum(c.height) + " ft AGL" : "none", groups: gSky,
        explain: c ? "The ceiling is the lowest broken (BKN) or overcast (OVC) layer, or the vertical visibility (VV). Here that is " + c.cover + hgt(c.height) + "."
          : "No layer is broken, overcast or VV, so there is no ceiling. FEW and SCT never form a ceiling." });
      var cb = d.sky.filter(function (s) { return s.type; })[0];
      if (cb) {
        q.push({ prompt: "What does " + cb.type + " after a cloud layer mean?", type: "choice",
          choices: shuffle(["Cumulonimbus", "Towering cumulus", "Cloud base estimated", "Ceiling below 1,000 ft"]), answer: cb.type === "CB" ? "Cumulonimbus" : "Towering cumulus",
          groups: [groupIndex(report, "sky", cb.cover + hgt(cb.height) + cb.type)],
          explain: "CB is cumulonimbus (thunderstorm cloud); TCU is towering cumulus (building, unstable air)." });
      }
    }

    if (d.temp !== undefined && d.dew !== null && d.dew !== undefined) {
      var spread = d.temp - d.dew;
      q.push({ prompt: "Temperature and dew point spread (°C)", type: "number", check: checkNumber(spread), answer: spread + " °C", groups: [groupIndex(report, "temp")],
        explain: "Temperature " + d.temp + " °C minus dew point " + d.dew + " °C. M means minus." });
      q.push(Object.assign(yesNo(spread <= 2), {
        prompt: "Is the spread small enough (2 °C or less) to warn of fog or low clouds?", groups: [groupIndex(report, "temp")],
        explain: "When temperature and dew point are close, the air is near saturation, so fog or low clouds are likely." }));
    }

    if (d.altim) {
      q.push({ prompt: "Altimeter setting (inches of mercury)", type: "number", check: checkNumber(d.altim, 0.005), answer: d.altim.toFixed(2) + " inHg", groups: [groupIndex(report, "altim")],
        explain: "A followed by four digits is the altimeter setting: put the decimal point after the first two digits." });
    }
    return q;
  }

  function changeChoices(p, taf) {
    var fmt = function (t) { return fmtDayHour(Math.floor(t / 24) > 31 ? Math.floor(t / 24) - 31 : Math.floor(t / 24), Math.floor(t) % 24); };
    var all = {
      FM: "From " + fmt(p.start) + ", these conditions replace all earlier ones",
      TEMPO: "Temporary changes between " + fmt(p.start) + " and " + fmt(p.end) + ", each lasting under an hour",
      BECMG: "Conditions change gradually between " + fmt(p.start) + " and " + fmt(p.end) + ", then last",
      PROB: "A " + (p.prob || 30) + "% chance of these conditions between " + fmt(p.start) + " and " + fmt(p.end),
    };
    return { choices: shuffle([all.FM, all.TEMPO, all.BECMG, all.PROB]), answer: all[p.change] };
  }

  function tafQuestions(report) {
    var taf = report.data;
    var q = [];
    var gValid = groupIndex(report, "valid");
    q.push({ prompt: "Valid from (day and hour, 4 digits, for example 1912)", type: "text", check: checkDigits(pad(taf.from.day, 2) + pad(taf.from.hour, 2)),
      answer: fmtDayHour(taf.from.day, taf.from.hour), groups: [gValid], explain: "The valid period is DDHH/DDHH in UTC: start day and hour, then end day and hour." });
    q.push({ prompt: "Valid until (day and hour, 4 digits)", type: "text", check: checkDigits(pad(taf.to.day, 2) + pad(taf.to.hour, 2)),
      answer: fmtDayHour(taf.to.day, taf.to.hour), groups: [gValid], explain: "The second half of the valid period. Hour 24 means midnight at the end of that day." });

    // A random hour that isn't inside a gradual (BECMG) change, so the answer is clear.
    var hours = [];
    for (var t = Math.ceil(taf.start); t < taf.end; t++) if (!inBecmgWindow(taf, t + 0.5)) hours.push(t);
    if (hours.length) {
      var h = pick(hours);
      var at = prevailing(taf, h + 0.5);
      var day = Math.floor(h / 24), hour = h % 24;
      if (day > 31) day -= 31;
      var when = "day " + day + " at " + pad(hour, 2) + "00Z";
      var gSrc = [];
      report.groups.forEach(function (g, i) { if (g.period !== undefined && at.source.indexOf(g.period) >= 0) gSrc.push(i); });
      var tempNote = at.temporary.length ? " A TEMPO or PROB group also covers this hour; it doesn't change the prevailing forecast." : "";
      var d = at.data;
      if (d && d.vis) {
        q.push({ prompt: "Prevailing visibility forecast at " + when + " (SM)", type: "text", check: checkVis(d.vis), answer: fmtVis(d.vis), groups: gSrc,
          explain: "Find the last FM group that has started (or the opening forecast), then apply any BECMG change that has finished. P6SM means more than 6 SM." + tempNote });
      }
      if (d) {
        q.push({ prompt: "Prevailing ceiling forecast at " + when + " (ft AGL, or \"none\")", type: "text", check: checkCeiling(d.ceiling ? d.ceiling.height : null),
          answer: d.ceiling ? fmtNum(d.ceiling.height) + " ft AGL" : "none", groups: gSrc,
          explain: "The ceiling is the lowest BKN, OVC or VV layer in the forecast that applies at that time." + tempNote });
      }
      if (d && d.wind && !d.wind.calm && !d.wind.vrb) {
        q.push({ prompt: "Wind direction forecast at " + when + " (degrees true)", type: "number", check: checkNumber(d.wind.dir), answer: pad(d.wind.dir, 3) + "°", groups: gSrc,
          explain: "Same format as a METAR: direction from, in degrees true, then speed." });
      }
      var hasTemporary = taf.periods.some(function (p) { return p.change === "TEMPO" || p.change === "PROB"; });
      if (hasTemporary) q.push(Object.assign(yesNo(at.temporary.length > 0), {
        prompt: "Does a TEMPO or PROB group cover " + when + "?", groups: gSrc.concat(report.groups.map(function (g, i) { return g.kind === "change" ? i : -1; }).filter(function (i) { return i >= 0; })),
        explain: "Check each TEMPO and PROB window: the start hour is included, the end hour is not." }));
    }

    var seen = {};
    taf.periods.forEach(function (p, idx) {
      if (p.change === "BASE" || seen[p.change]) return;
      seen[p.change] = true;
      var gi = -1;
      report.groups.forEach(function (g, i) { if (gi < 0 && g.kind === "change" && g.period === idx) gi = i; });
      var cc = changeChoices(p, taf);
      q.push({ prompt: "What does " + report.groups[gi].text + " mean?", type: "choice", choices: cc.choices, answer: cc.answer, groups: [gi],
        explain: { FM: "FM (from) starts a new forecast that replaces everything before it.", TEMPO: "TEMPO changes are temporary: each lasts under an hour and together they cover less than half of the window.",
          BECMG: "BECMG (becoming) is a gradual change during the window; the new conditions then last.", PROB: "PROB30 or PROB40 is the chance of the conditions; it isn't used in the first 6 hours of a TAF." }[p.change] });
    });

    var lowest = null;
    taf.periods.forEach(function (p) { if (p.data.ceiling && (lowest === null || p.data.ceiling.height < lowest)) lowest = p.data.ceiling.height; });
    q.push({ prompt: "Lowest ceiling anywhere in the TAF, including TEMPO and PROB (ft AGL, or \"none\")", type: "text", check: checkCeiling(lowest),
      answer: lowest === null ? "none" : fmtNum(lowest) + " ft AGL", groups: report.groups.map(function (g, i) { return g.kind === "sky" ? i : -1; }).filter(function (i) { return i >= 0; }),
      explain: "Scan every BKN, OVC and VV layer in every group. A pilot planning a flight needs the worst case too, not only the prevailing forecast." });

    var ts = taf.periods.some(function (p) { return p.data.wx.some(function (w) { return w.descriptor === "TS"; }); });
    q.push(Object.assign(yesNo(ts), {
      prompt: "Does the TAF forecast a thunderstorm at any time?", groups: report.groups.map(function (g, i) { return g.kind === "wx" ? i : -1; }).filter(function (i) { return i >= 0; }),
      explain: "Look for TS in any weather group, including VCTS (thunderstorm in the vicinity). CB is the only cloud type a TAF forecasts." }));
    return q;
  }

  // ---------------------------------------------------------------- user interface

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

  function Trainer(root) {
    this.root = root;
    this.mode = "METAR";
    this.build();
    this.load(generateMetar());
  }

  Trainer.prototype.build = function () {
    var self = this;
    this.tabs = {};
    var tabBar = el("div", { class: "wxt-tabs", role: "tablist" });
    ["METAR", "TAF"].forEach(function (m) {
      var b = el("button", { type: "button", role: "tab", class: "md-button", text: m });
      b.addEventListener("click", function () { self.setMode(m); });
      self.tabs[m] = b;
      tabBar.appendChild(b);
    });
    var newBtn = el("button", { type: "button", class: "md-button md-button--primary", text: "New report" });
    newBtn.addEventListener("click", function () { self.load(self.mode === "METAR" ? generateMetar() : generateTaf()); });
    var pasteBtn = el("button", { type: "button", class: "md-button", text: "Use a real report" });
    this.pasteBox = el("div", { class: "wxt-paste", hidden: "hidden" });
    pasteBtn.addEventListener("click", function () {
      if (self.pasteBox.hasAttribute("hidden")) self.pasteBox.removeAttribute("hidden"); else self.pasteBox.setAttribute("hidden", "hidden");
    });
    this.icao = el("input", { type: "text", maxlength: "4", placeholder: "KDEN", "aria-label": "Airport code", class: "wxt-icao" });
    this.awcLink = el("a", { href: "https://aviationweather.gov/data/metar/", target: "_blank", rel: "noopener", text: "Open aviationweather.gov" });
    this.icao.addEventListener("input", function () { self.updateLink(); });
    this.pasteArea = el("textarea", { rows: "3", "aria-label": "Paste a METAR or TAF", placeholder: "METAR KDEN 191753Z 21012KT 10SM FEW080 12/M04 A3002" });
    var usePaste = el("button", { type: "button", class: "md-button md-button--primary", text: "Practise on this report" });
    usePaste.addEventListener("click", function () { self.load(self.pasteArea.value, true); });
    this.pasteBox.appendChild(el("p", {}, [
      "Type an airport code, open its current reports on aviationweather.gov, then copy one METAR or TAF and paste it here. ",
      "The site can't fetch reports itself: aviationweather.gov doesn't allow other websites to read its data from the browser.",
    ]));
    this.pasteBox.appendChild(el("p", { class: "wxt-row" }, [this.icao, this.awcLink]));
    this.pasteBox.appendChild(this.pasteArea);
    this.pasteBox.appendChild(el("p", {}, [usePaste]));

    this.reportBox = el("div", { class: "wxt-report", "aria-live": "polite" });
    this.message = el("p", { class: "wxt-message" });
    this.form = el("form", { class: "wxt-form" });
    this.form.addEventListener("submit", function (ev) { ev.preventDefault(); self.check(); });
    this.decoded = el("div", { class: "wxt-decoded" });

    this.root.appendChild(tabBar);
    this.root.appendChild(el("div", { class: "wxt-actions" }, [newBtn, pasteBtn]));
    this.root.appendChild(this.pasteBox);
    this.root.appendChild(this.reportBox);
    this.root.appendChild(this.message);
    this.root.appendChild(this.form);
    this.root.appendChild(this.decoded);
    this.updateTabs();
    this.updateLink();
  };

  Trainer.prototype.updateLink = function () {
    var id = this.icao.value.trim().toUpperCase();
    var valid = /^[A-Z0-9]{3,4}$/.test(id);
    var page = this.mode === "METAR" ? "metar" : "taf";
    this.awcLink.href = "https://aviationweather.gov/data/" + page + "/" + (valid ? "?ids=" + encodeURIComponent(id) : "");
    this.awcLink.textContent = "Open " + (valid ? id + " " : "") + this.mode + " on aviationweather.gov";
  };

  Trainer.prototype.updateTabs = function () {
    var self = this;
    Object.keys(this.tabs).forEach(function (m) {
      self.tabs[m].className = "md-button" + (m === self.mode ? " md-button--primary" : "");
      self.tabs[m].setAttribute("aria-selected", m === self.mode ? "true" : "false");
    });
  };

  Trainer.prototype.setMode = function (m) {
    if (m === this.mode) return;
    this.mode = m;
    this.updateTabs();
    this.updateLink();
    this.load(m === "METAR" ? generateMetar() : generateTaf());
  };

  Trainer.prototype.load = function (raw, pasted) {
    var report;
    raw = (raw || "").trim();
    try {
      if (!raw) throw new Error("Paste a METAR or TAF first.");
      report = /^(TAF\b)/i.test(raw) || (this.mode === "TAF" && !/^(METAR|SPECI)\b/i.test(raw)) ? parseTaf(raw) : parseMetar(raw);
    } catch (e) {
      this.message.textContent = e.message;
      this.message.className = "wxt-message wxt-bad";
      return;
    }
    if (pasted) this.pasteBox.setAttribute("hidden", "hidden");
    if (report.kind !== this.mode) { this.mode = report.kind; this.updateTabs(); this.updateLink(); }
    this.report = report;
    this.questions = report.kind === "METAR" ? metarQuestions(report) : tafQuestions(report);
    var unknown = report.groups.filter(function (g) { return g.kind === "unknown"; }).length;
    this.message.className = "wxt-message";
    this.message.textContent = (pasted ? "Real report loaded. " : "Practice report (made up, not real weather). ") +
      (unknown ? unknown + " group(s) aren't decoded by this trainer; they are marked in the table after checking. " : "") +
      "Decode it, then press Check.";
    this.renderReport(false);
    this.renderForm();
    this.decoded.textContent = "";
  };

  Trainer.prototype.renderReport = function (highlight) {
    var self = this;
    this.reportBox.textContent = "";
    var code = el("code", { class: "wxt-raw" });
    this.report.groups.forEach(function (g, i) {
      var cls = "wxt-g wxt-" + g.kind;
      if (highlight && self.focusGroups && self.focusGroups.indexOf(i) >= 0) cls += " wxt-focus";
      if (self.report.kind === "TAF" && g.kind === "change" && i > 0) code.appendChild(document.createElement("br"));
      code.appendChild(el("span", { class: cls, "data-i": String(i), text: g.text }));
      code.appendChild(document.createTextNode(" "));
    });
    this.reportBox.appendChild(code);
  };

  Trainer.prototype.renderForm = function () {
    var self = this;
    this.form.textContent = "";
    this.inputs = [];
    this.questions.forEach(function (q, n) {
      var id = "wxt-q" + n;
      var row = el("div", { class: "wxt-q" });
      var label = el("label", { for: id, text: (n + 1) + ". " + q.prompt });
      var input;
      if (q.type === "choice") {
        input = el("select", { id: id }, [el("option", { value: "", text: "Choose..." })].concat(q.choices.map(function (c) { return el("option", { value: c, text: c }); })));
      } else {
        input = el("input", { id: id, type: "text", inputmode: q.type === "number" ? "decimal" : "text", autocomplete: "off", spellcheck: "false" });
      }
      input.addEventListener("focus", function () { self.focusGroups = q.groups; self.renderReport(true); });
      var feedback = el("div", { class: "wxt-feedback" });
      row.appendChild(label);
      row.appendChild(input);
      row.appendChild(feedback);
      self.form.appendChild(row);
      self.inputs.push({ input: input, feedback: feedback, row: row });
    });
    var actions = el("p", { class: "wxt-actions" }, [
      el("button", { type: "submit", class: "md-button md-button--primary", text: "Check" }),
    ]);
    var reveal = el("button", { type: "button", class: "md-button", text: "Show answers" });
    reveal.addEventListener("click", function () { self.check(true); });
    actions.appendChild(reveal);
    this.form.appendChild(actions);
  };

  Trainer.prototype.check = function (reveal) {
    var self = this;
    var right = 0;
    this.questions.forEach(function (q, n) {
      var box = self.inputs[n];
      var value = box.input.value;
      var ok = value !== "" && (q.type === "choice" ? value === q.answer : q.check(value));
      if (ok) right++;
      box.row.className = "wxt-q " + (value === "" && !reveal ? "" : ok ? "wxt-good" : "wxt-bad");
      box.feedback.textContent = "";
      if (value === "" && !reveal) return;
      var groupsText = (q.groups || []).filter(function (i) { return i >= 0; }).map(function (i) { return self.report.groups[i].text; }).join(" ");
      box.feedback.appendChild(el("strong", { text: ok ? "Correct. " : "Answer: " + q.answer + ". " }));
      if (groupsText && q.groups.length <= 4) box.feedback.appendChild(el("code", { text: groupsText }));
      box.feedback.appendChild(document.createTextNode(" " + q.explain));
    });
    this.message.className = "wxt-message";
    this.message.textContent = (reveal ? "Answers shown. " : right + " of " + this.questions.length + " correct. ") + "The full decode is below the questions.";
    this.renderDecoded();
  };

  Trainer.prototype.renderDecoded = function () {
    var self = this;
    var tbody = el("tbody");
    this.report.groups.forEach(function (g) {
      var label = "";
      if (self.report.kind === "TAF" && g.period !== undefined) {
        var p = self.report.data.periods[g.period];
        label = p.change === "BASE" ? "opening forecast" : p.change === "PROB" ? "PROB" + p.prob : p.change;
      }
      tbody.appendChild(el("tr", { class: g.kind === "unknown" ? "wxt-unknown" : "" }, [
        el("td", {}, [el("code", { text: g.text })]),
        el("td", { text: g.meaning }),
        self.report.kind === "TAF" ? el("td", { text: label }) : null,
      ]));
    });
    var head = el("tr", {}, [el("th", { text: "Group" }), el("th", { text: "Meaning" }), this.report.kind === "TAF" ? el("th", { text: "Part of" }) : null]);
    this.decoded.textContent = "";
    this.decoded.appendChild(el("h3", { text: "Full decode" }));
    this.decoded.appendChild(el("table", {}, [el("thead", {}, [head]), tbody]));
  };

  // ---------------------------------------------------------------- start

  var api = {
    parseMetar: parseMetar, parseTaf: parseTaf, generateMetar: generateMetar, generateTaf: generateTaf,
    metarQuestions: metarQuestions, tafQuestions: tafQuestions, prevailing: prevailing, parseVisInput: parseVisInput,
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof document !== "undefined") {
    var start = function () {
      var root = document.getElementById("metar-trainer");
      if (root && !root.dataset.ready) { root.dataset.ready = "1"; root.textContent = ""; new Trainer(root); }
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  }
})();
