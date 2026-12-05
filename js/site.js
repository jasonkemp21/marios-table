/* Mario's Table concept site. Plain JavaScript, no build step.
   Edit SITE to change hours, phone and links. Edit MENU and TRAYS to change the menu. */

(function () {
  "use strict";

  /* ---------- 1. Facts to edit ---------- */

  var SITE = {
    name: "Mario's Table",
    phoneDisplay: "(312) 944-0199",
    phoneHref: "tel:+13129440199",
    timeZone: "America/Chicago",
    /* Dinner hours by day, Sunday first. Decimal hours: 16.5 is 4:30 pm. null is closed. */
    hours: [null, [16.5, 22.5], [16.5, 22.5], [16.5, 22.5], [16.5, 22.5], [16.5, 22.5], [16.5, 22.5]],
    /* Latest time offered in the table request form. Confirm last seating with the owner. */
    lastRequest: 21.5,
    /* Online booking on Toast covers 1 to onlineMax guests. Larger groups use the request form. */
    onlineMax: 6,
    maxParty: 20,
    links: {
      toast: "https://www.toasttab.com/local/order/marios-table-21-w-goethe-suite-1-a",
      reserve: "https://mariostable.com/template-page-2",
      rewards: "https://www.toasttab.com/marios-table-21-w-goethe-suite-1-a/rewardsSignup",
      directions: "https://www.google.com/maps/search/?api=1&query=Mario%27s%20Table%2C%2021%20W%20Goethe%20St%2C%20Chicago%2C%20IL%2060610"
    }
  };

  /* Names and prices as shown on the restaurant's Toast pickup menu on December 4, 2026.
     p is the price text. An empty p means Toast showed no single price. d is optional. */
  var MENU = [
    { id: "appetizers", name: "Appetizers", items: [
      { n: "Minestrone", p: "" },
      { n: "Cheesy Garlic Bread", p: "$17.00", d: "Butter, garlic, basil and parmesan. Six pieces." },
      { n: "Sausage & Peppers", p: "$19.00", d: "With garlic and sauteed onions." },
      { n: "Bruschetta", p: "$17.00", d: "Tomato, onion, basil and balsamic on crostini. Four pieces." },
      { n: "Mussels Diavola", p: "$29.00", d: "In a spicy red sauce, or in white wine and garlic." },
      { n: "Calamari", p: "", d: "Fried, chargrilled, or both." },
      { n: "Toasted Ravioli", p: "$19.00", d: "Fried cheese ravioli with marinara. Eight pieces." },
      { n: "Burrata Plate", p: "$27.00", d: "Burrata, dried figs, roasted red peppers, olives and balsamic." },
      { n: "Chicken Strips", p: "$12.00" },
      { n: "Garlic Bread", p: "$17.00" },
      { n: "Roasted Brussels Sprouts", p: "$12.00" }
    ] },
    { id: "salads", name: "Salads", items: [
      { n: "Meatball Salad", p: "$18.00" },
      { n: "Caesar", p: "" },
      { n: "Palm Cuke Salad", p: "", d: "Hearts of palm, asparagus, pine nuts and raspberry vinaigrette." },
      { n: "Caprese", p: "$17.00" },
      { n: "Mario's Salad", p: "", d: "Salami, provolone, olives and pepperoncini." },
      { n: "Side Garden Salad", p: "$12.00" },
      { n: "Eggplant Caprese", p: "$25.00" },
      { n: "Beet Salad", p: "$15.00" }
    ] },
    { id: "pizza", name: "Pizza", items: [
      { n: "Bambino", p: "$12.50" },
      { n: "Margherita", p: "$17.00" },
      { n: "Quattro Formaggio", p: "$17.00" },
      { n: "Grilled Chicken Pesto", p: "$21.00" },
      { n: "Dante's Choice", p: "$19.00", d: "Sausage and pepperoni." },
      { n: "Florentina", p: "$18.00" },
      { n: "Primavera", p: "$19.00" },
      { n: "It's So Gouda", p: "$18.00" },
      { n: "Special White Pizza", p: "$18.00" }
    ] },
    { id: "pasta", name: "Pasta", items: [
      { n: "Rigatoni Roma", p: "$29.00" },
      { n: "Tortellini Jambalaya", p: "$39.00" },
      { n: "Lasagna", p: "$29.00" },
      { n: "Bowtie", p: "$32.00" },
      { n: "Gnocchi Asiago al Forno", p: "$25.00" },
      { n: "Spaghetti and Meatballs", p: "$17.76", d: "Served with warm Italian bread." },
      { n: "Angel Hair Aglio Olio", p: "$21.00" },
      { n: "Fettuccini Alfredo", p: "$27.00" },
      { n: "Eggplant Parmesan", p: "$29.00" },
      { n: "Cheese Ravioli Mia Mode", p: "$27.00" },
      { n: "Broccoli & Shells Aglio Olio", p: "$25.00" },
      { n: "Whole Wheat Pasta Primavera Aglio Olio", p: "$29.00" }
    ] },
    { id: "chicken", name: "Chicken", items: [
      { n: "Chicken Parmesan", p: "" },
      { n: "Chicken Vesuvio", p: "" },
      { n: "Chicken Marsala", p: "" },
      { n: "Chicken Limone", p: "" },
      { n: "Chicken Milanese", p: "" },
      { n: "Breaded Chicken Piccata", p: "" },
      { n: "Chicken Giambotta", p: "$29.00" },
      { n: "Chicken Florentine", p: "$28.00" }
    ] },
    { id: "veal", name: "Veal", items: [
      { n: "Veal Saltimbocca", p: "$39.00" },
      { n: "Veal Piccata", p: "$37.00" },
      { n: "Veal Marsala", p: "$39.00" },
      { n: "Veal Parmesan", p: "$39.00" }
    ] },
    { id: "seafood", name: "Seafood", items: [
      { n: "Grilled Salmon", p: "$39.00" },
      { n: "Lake Perch", p: "$35.00" },
      { n: "Shrimp Scampi", p: "$37.00", d: "Garlic shrimp, gently broiled, over angel hair aglio olio." },
      { n: "Seafood Diavola", p: "$45.00" },
      { n: "Linguini and Mussels", p: "$35.00" },
      { n: "Swordfish", p: "$32.00" },
      { n: "Rainbow Trout Acqua Pazza", p: "$35.00" }
    ] },
    { id: "grill", name: "From the grill", items: [
      { n: "Burger", p: "$20.00" },
      { n: "Steak Vesuvio", p: "$45.00" },
      { n: "Sausage Giambotta", p: "$29.00" },
      { n: "Steak Frites", p: "$42.00" }
    ] },
    { id: "sides", name: "Sides", items: [
      { n: "Asparagus", p: "$15.00" },
      { n: "Broccoli with Love", p: "$15.00" },
      { n: "Broccoli (no love)", p: "$9.00" },
      { n: "Spinach", p: "$10.00" },
      { n: "Roasted Potatoes", p: "$9.00" },
      { n: "Mashed Potatoes", p: "$9.00" },
      { n: "Steamed Peas", p: "$10.00" },
      { n: "Fries", p: "$9.00" },
      { n: "Meatballs", p: "$12.00" },
      { n: "Sausage", p: "$12.00" },
      { n: "Side of Rigatoni", p: "$8.00" },
      { n: "Pint of Marinara", p: "$7.00" },
      { n: "Gluten Free Bread", p: "$3.00" }
    ] },
    { id: "desserts", name: "Desserts", items: [
      { n: "Tiramisu", p: "$9.00" },
      { n: "Limoncello Cheesecake", p: "$12.00" },
      { n: "Apple Pie", p: "$12.00" },
      { n: "Chocolate Thunder", p: "$15.00" },
      { n: "Brownie Sundae", p: "$10.00" },
      { n: "Gelato", p: "from $6.00", d: "Salted Caramel, Double Dark Chocolate or Pistachio." },
      { n: "Mint Chocolate Chip", p: "from $6.00" },
      { n: "Spumoni", p: "from $5.00" },
      { n: "Vanilla", p: "from $5.00" },
      { n: "Peppermint", p: "from $5.00" }
    ] },
    { id: "kids", name: "Kids", items: [
      { n: "Kids Ravioli", p: "$10.00" },
      { n: "Bambino Pizza", p: "$12.50" },
      { n: "Kids Bowtie", p: "$9.00" },
      { n: "Chicken Strips & Fries", p: "$15.00" },
      { n: "Kids Penne & Meatball", p: "$12.50" }
    ] }
  ];

  var TRAYS = [
    { n: "Chicken Parm", p: "$65" }, { n: "Chicken Limone", p: "$65" }, { n: "Veal Parm", p: "$70" },
    { n: "Eggplant Parm", p: "$55" }, { n: "Giambotta", p: "$55" }, { n: "Sausage and Pepper", p: "$60" },
    { n: "Meatball", p: "$55" }, { n: "Spaghetti and Meatball", p: "$55" }, { n: "Baked Penne", p: "$55" },
    { n: "Bowtie", p: "$55" }, { n: "Whole Wheat Pasta Primavera", p: "$55" }, { n: "Mashed Potato", p: "$40" },
    { n: "Mario's Salad", p: "$45" }, { n: "Caesar Salad", p: "$45" }, { n: "Palm Cuke", p: "$55" }
  ];

  /* ---------- 2. Small helpers ---------- */

  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var STORE_KEY = "mariosTable.concept.inbox";
  var memoryStore = [];

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    if (attrs) { Object.keys(attrs).forEach(function (k) { node.setAttribute(k, attrs[k]); }); }
    if (text !== undefined && text !== null) { node.textContent = text; }
    return node;
  }

  function clockText(dec) {
    var h = Math.floor(dec);
    var m = Math.round((dec - h) * 60);
    var suffix = h >= 12 ? "pm" : "am";
    var h12 = h % 12 === 0 ? 12 : h % 12;
    return h12 + ":" + (m < 10 ? "0" + m : m) + " " + suffix;
  }

  /* The current day and time in Chicago, whatever the visitor's own time zone is. */
  function chicagoNow() {
    var out = { day: new Date().getDay(), dec: new Date().getHours() + new Date().getMinutes() / 60, iso: "" };
    try {
      var parts = new Intl.DateTimeFormat("en-US", {
        timeZone: SITE.timeZone, weekday: "long", year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", hourCycle: "h23"
      }).formatToParts(new Date());
      var map = {};
      parts.forEach(function (p) { map[p.type] = p.value; });
      out.day = DAYS.indexOf(map.weekday);
      out.dec = (parseInt(map.hour, 10) % 24) + parseInt(map.minute, 10) / 60;
      out.iso = map.year + "-" + map.month + "-" + map.day;
    } catch (e) {
      var d = new Date();
      out.iso = d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
    }
    return out;
  }

  function dayOfIso(iso) {
    var p = iso.split("-");
    return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])).getUTCDay();
  }

  function prettyDate(iso) {
    var p = iso.split("-");
    var d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2]));
    var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    return DAYS[d.getUTCDay()] + ", " + months[d.getUTCMonth()] + " " + d.getUTCDate();
  }

  function addDays(iso, n) {
    var p = iso.split("-");
    var d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2] + n));
    return d.getUTCFullYear() + "-" + ("0" + (d.getUTCMonth() + 1)).slice(-2) + "-" + ("0" + d.getUTCDate()).slice(-2);
  }

  /* ---------- 3. Storage for the demo inbox ---------- */

  function loadInbox() {
    try {
      var raw = window.localStorage.getItem(STORE_KEY);
      if (raw) { memoryStore = JSON.parse(raw) || []; }
    } catch (e) { /* storage blocked: keep what is in memory */ }
    return memoryStore;
  }

  function saveInbox(list) {
    memoryStore = list;
    try { window.localStorage.setItem(STORE_KEY, JSON.stringify(list)); } catch (e) { /* in memory only */ }
  }

  function addToInbox(entry) {
    var list = loadInbox().slice();
    entry.id = "r" + Date.now() + Math.floor(Math.random() * 1000);
    entry.created = new Date().toISOString();
    entry.status = "new";
    list.unshift(entry);
    saveInbox(list);
  }

  /* ---------- 4. Hours and open status ---------- */

  function statusNow() {
    var now = chicagoNow();
    var today = SITE.hours[now.day];
    if (today && now.dec >= today[0] && now.dec < today[1]) {
      return { open: true, text: "Open now until " + clockText(today[1]) };
    }
    if (today && now.dec < today[0]) {
      return { open: false, text: "Opens today at " + clockText(today[0]) };
    }
    for (var i = 1; i <= 7; i++) {
      var d = (now.day + i) % 7;
      if (SITE.hours[d]) {
        return { open: false, text: "Closed now. Opens " + (i === 1 ? "tomorrow" : DAYS[d]) + " at " + clockText(SITE.hours[d][0]) };
      }
    }
    return { open: false, text: "Closed" };
  }

  function paintStatus() {
    var s = statusNow();
    $all("[data-status]").forEach(function (node) {
      node.textContent = s.text;
      node.setAttribute("data-open", s.open ? "yes" : "no");
    });
  }

  function paintHours() {
    var today = chicagoNow().day;
    $all("[data-hours] tbody").forEach(function (body) {
      body.textContent = "";
      [1, 2, 3, 4, 5, 6, 0].forEach(function (d) {
        var row = el("tr");
        if (d === today) { row.setAttribute("data-today", ""); }
        row.appendChild(el("th", { scope: "row" }, DAYS[d]));
        var h = SITE.hours[d];
        row.appendChild(el("td", null, h ? clockText(h[0]) + " to " + clockText(h[1]) : "Closed"));
        body.appendChild(row);
      });
    });
  }

  function paintLinks() {
    $all("[data-link]").forEach(function (a) {
      var url = SITE.links[a.getAttribute("data-link")];
      if (url) { a.setAttribute("href", url); }
    });
    $all("[data-phone]").forEach(function (a) {
      a.setAttribute("href", SITE.phoneHref);
      a.textContent = SITE.phoneDisplay;
    });
  }

  /* ---------- 5. Menu ---------- */

  function itemNode(item) {
    var li = el("li");
    var top = el("div", { "class": "item__top" });
    top.appendChild(el("span", { "class": "item__name" }, item.n));
    top.appendChild(el("span", { "class": "dots", "aria-hidden": "true" }));
    if (item.p) { top.appendChild(el("span", { "class": "price" }, item.p)); }
    li.appendChild(top);
    if (item.d) { li.appendChild(el("p", { "class": "item__desc" }, item.d)); }
    li.setAttribute("data-text", (item.n + " " + (item.d || "")).toLowerCase());
    return li;
  }

  function buildMenu() {
    var chips = $("#menu-chips");
    var holder = $("#menu-sections");
    if (!chips || !holder) { return; }
    MENU.forEach(function (section) {
      var chip = el("button", { type: "button", "class": "chip", "data-jump": "sec-" + section.id }, section.name);
      chips.appendChild(chip);

      var sec = el("section", { "class": "menu-section", id: "sec-" + section.id, "aria-labelledby": "sec-h-" + section.id });
      sec.appendChild(el("h2", { id: "sec-h-" + section.id }, section.name));
      var list = el("ul", { "class": "menu-list" });
      section.items.forEach(function (item) { list.appendChild(itemNode(item)); });
      sec.appendChild(list);
      holder.appendChild(sec);
    });

    chips.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-jump]");
      if (!btn) { return; }
      var target = document.getElementById(btn.getAttribute("data-jump"));
      if (target && !target.hidden) { target.scrollIntoView({ block: "start" }); }
    });

    var filter = $("#menu-filter");
    filter.addEventListener("input", function () {
      var q = filter.value.trim().toLowerCase();
      var any = false;
      $all(".menu-section", holder).forEach(function (sec) {
        var shown = 0;
        $all("li", sec).forEach(function (li) {
          var hit = !q || li.getAttribute("data-text").indexOf(q) > -1;
          li.hidden = !hit;
          if (hit) { shown++; }
        });
        sec.hidden = shown === 0;
        var chip = $('[data-jump="' + sec.id + '"]', chips);
        if (chip) { chip.hidden = shown === 0; }
        if (shown) { any = true; }
      });
      $("#menu-empty").hidden = any;
    });

    var trays = $("#tray-list");
    if (trays) { TRAYS.forEach(function (t) { trays.appendChild(itemNode({ n: t.n + " tray", p: t.p })); }); }
  }

  /* ---------- 6. Forms ---------- */

  function fillSelects() {
    var times = [];
    var start = 24, end = 0;
    SITE.hours.forEach(function (h) { if (h) { start = Math.min(start, h[0]); end = Math.max(end, h[1]); } });
    for (var t = start; t <= Math.min(SITE.lastRequest, end); t += 0.5) { times.push(t); }

    ["#q-time", "#r-time"].forEach(function (sel) {
      var node = $(sel);
      if (!node) { return; }
      times.forEach(function (t) {
        var opt = el("option", { value: String(t) }, clockText(t));
        if (t === 19) { opt.selected = true; }
        node.appendChild(opt);
      });
    });
    [["#q-party", 1, 2], ["#r-party", SITE.onlineMax + 1, SITE.onlineMax + 1]].forEach(function (cfg) {
      var node = $(cfg[0]);
      if (!node) { return; }
      for (var n = cfg[1]; n <= SITE.maxParty; n++) {
        var label = n === 1 ? "1 guest" : n + " guests";
        if (n === SITE.maxParty) { label = n + " or more guests"; }
        var opt = el("option", { value: String(n) }, label);
        if (n === cfg[2]) { opt.selected = true; }
        node.appendChild(opt);
      }
    });

    var now = chicagoNow();
    var first = now.iso;
    /* Default to the next evening the restaurant is open and still taking requests. */
    for (var i = 0; i < 8; i++) {
      var h = SITE.hours[dayOfIso(first)];
      if (h && !(i === 0 && now.dec > SITE.lastRequest - 1)) { break; }
      first = addDays(first, 1);
    }
    ["#q-date", "#r-date", "#c-date"].forEach(function (sel) {
      var node = $(sel);
      if (!node) { return; }
      node.min = now.iso;
      if (!node.value) { node.value = first; }
    });
  }

  function showError(node, msg) {
    node.textContent = msg;
    node.hidden = !msg;
  }

  function checkDateTime(date, time) {
    if (!date) { return "Pick a date."; }
    var now = chicagoNow();
    if (date < now.iso) { return "That date has passed. Pick today or later."; }
    var h = SITE.hours[dayOfIso(date)];
    if (!h) { return "The restaurant is closed on " + DAYS[dayOfIso(date)] + "s. Pick another night."; }
    if (time !== null) {
      if (time < h[0] || time >= h[1]) { return "Dinner runs " + clockText(h[0]) + " to " + clockText(h[1]) + ". Pick a time in that window."; }
      if (date === now.iso && time <= now.dec) { return "That time has passed. Pick a later time or another night, or call " + SITE.phoneDisplay + "."; }
    }
    return "";
  }

  function wireQuickForm() {
    var form = $("#quick-form");
    if (!form) { return; }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var date = $("#q-date").value;
      var time = parseFloat($("#q-time").value);
      var err = checkDateTime(date, time);
      showError($("#q-error"), err);
      if (err) { return; }
      if (parseInt($("#q-party").value, 10) <= SITE.onlineMax) {
        /* Small parties book on the restaurant's own Toast page. */
        window.open(SITE.links.reserve, "_blank", "noopener");
        showError($("#q-error"), "");
        $("#q-fine").textContent = "Opened the restaurant's Toast booking in a new tab. If nothing opened, use the Book online button on the Reserve page.";
        return;
      }
      $("#r-date").value = date;
      $("#r-time").value = $("#q-time").value;
      $("#r-party").value = $("#q-party").value;
      resetDone("reserve");
      location.hash = "#reserve";
      window.setTimeout(function () { var n = $("#r-name"); if (n) { n.focus(); } }, 60);
    });
  }

  function resetDone(kind) {
    $("#" + kind + "-form").hidden = false;
    $("#" + kind + "-done").hidden = true;
  }

  function wireReserveForm() {
    var form = $("#reserve-form");
    if (!form) { return; }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var date = $("#r-date").value;
      var time = parseFloat($("#r-time").value);
      var name = $("#r-name").value.trim();
      var phone = $("#r-phone").value.trim();
      var err = checkDateTime(date, time);
      if (!err && !name) { err = "Add the name for the table."; }
      if (!err && phone.replace(/\D/g, "").length < 10) { err = "Add a phone number with area code so the restaurant can confirm."; }
      showError($("#r-error"), err);
      if (err) { return; }
      var party = parseInt($("#r-party").value, 10);
      addToInbox({ type: "table", date: date, time: time, party: party, name: name, phone: phone, notes: $("#r-notes").value.trim() });
      $("#reserve-summary").textContent = name + ", " + (party === 1 ? "1 guest" : party + " guests") + ", " + prettyDate(date) + " at " + clockText(time) + ".";
      form.hidden = true;
      var done = $("#reserve-done");
      done.hidden = false;
      done.focus();
      $("#r-name").value = ""; $("#r-phone").value = ""; $("#r-notes").value = "";
    });
    $("#reserve-again").addEventListener("click", function () { resetDone("reserve"); $("#r-date").focus(); });
  }

  function wireCateringForm() {
    var form = $("#catering-form");
    if (!form) { return; }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = $("#c-name").value.trim();
      var phone = $("#c-phone").value.trim();
      var date = $("#c-date").value;
      var count = parseInt($("#c-count").value, 10);
      var err = "";
      if (!name) { err = "Add your name."; }
      else if (phone.replace(/\D/g, "").length < 10) { err = "Add a phone number with area code."; }
      else { err = checkDateTime(date, null); }
      if (!err && !(count > 0)) { err = "Add how many people you are feeding."; }
      showError($("#c-error"), err);
      if (err) { return; }
      addToInbox({ type: "catering", date: date, count: count, name: name, phone: phone, notes: $("#c-trays").value.trim() });
      $("#catering-summary").textContent = name + ", " + count + " people, pickup " + prettyDate(date) + ".";
      form.hidden = true;
      var done = $("#catering-done");
      done.hidden = false;
      done.focus();
      form.reset();
      fillDatesOnly();
    });
    $("#catering-again").addEventListener("click", function () { resetDone("catering"); $("#c-name").focus(); });
  }

  function fillDatesOnly() {
    var now = chicagoNow();
    var node = $("#c-date");
    if (node && !node.value) {
      var first = now.iso;
      for (var i = 0; i < 8 && !SITE.hours[dayOfIso(first)]; i++) { first = addDays(first, 1); }
      node.value = first;
    }
  }

  /* ---------- 7. Demo staff inbox ---------- */

  function paintInbox() {
    var holder = $("#inbox");
    if (!holder) { return; }
    var list = loadInbox();
    holder.textContent = "";
    var open = list.filter(function (r) { return r.status !== "handled"; }).length;
    $("#admin-count").textContent = list.length ? list.length + " saved, " + open + " waiting for a call back." : "";

    if (!list.length) {
      var empty = el("div", { "class": "inbox__empty" });
      empty.appendChild(el("p", null, "No requests yet."));
      empty.appendChild(el("p", null, "Send one from the Reserve or Catering page and it shows up here. Or add a sample to see how a request looks."));
      holder.appendChild(empty);
      return;
    }

    list.forEach(function (r) {
      var card = el("article", { "class": "ticket", "data-status": r.status });
      var top = el("div", { "class": "ticket__top" });
      top.appendChild(el("span", { "class": "ticket__type" }, r.type === "catering" ? "Catering" : "Table"));
      top.appendChild(el("span", { "class": "ticket__name" }, r.name));
      if (r.sample) { top.appendChild(el("span", { "class": "ticket__sample" }, "Sample")); }
      var when = new Date(r.created);
      top.appendChild(el("span", { "class": "ticket__when" }, "Received " + when.toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })));
      card.appendChild(top);

      var facts = el("div", { "class": "ticket__facts" });
      if (r.type === "catering") {
        facts.appendChild(el("span", null, "Pickup " + prettyDate(r.date)));
        facts.appendChild(el("span", null, r.count + " people"));
      } else {
        facts.appendChild(el("span", null, prettyDate(r.date) + " at " + clockText(r.time)));
        facts.appendChild(el("span", null, r.party === 1 ? "1 guest" : r.party + " guests"));
      }
      facts.appendChild(el("span", null, r.phone));
      card.appendChild(facts);
      if (r.notes) { card.appendChild(el("p", { "class": "ticket__notes" }, r.notes)); }

      var row = el("div", { "class": "btnrow" });
      row.appendChild(el("button", { type: "button", "class": "btn btn--sm " + (r.status === "handled" ? "btn--ghost" : "btn--green"), "data-act": "toggle", "data-id": r.id }, r.status === "handled" ? "Mark as new" : "Mark as handled"));
      row.appendChild(el("button", { type: "button", "class": "btn btn--sm btn--ghost", "data-act": "delete", "data-id": r.id }, "Delete"));
      card.appendChild(row);
      holder.appendChild(card);
    });
  }

  function wireInbox() {
    var holder = $("#inbox");
    if (!holder) { return; }
    holder.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-act]");
      if (!btn) { return; }
      var id = btn.getAttribute("data-id");
      var list = loadInbox().slice();
      if (btn.getAttribute("data-act") === "delete") {
        list = list.filter(function (r) { return r.id !== id; });
      } else {
        list = list.map(function (r) {
          if (r.id === id) { r.status = r.status === "handled" ? "new" : "handled"; }
          return r;
        });
      }
      saveInbox(list);
      paintInbox();
    });

    $("#admin-sample").addEventListener("click", function () {
      var date = chicagoNow().iso;
      for (var i = 0; i < 8 && !SITE.hours[dayOfIso(date)]; i++) { date = addDays(date, 1); }
      addToInbox({ type: "table", date: date, time: 19, party: 9, name: "Sample Guest", phone: "(312) 555-0100", notes: "Sample entry made with the button above.", sample: true });
      paintInbox();
    });

    var clear = $("#admin-clear");
    var armed = false;
    clear.addEventListener("click", function () {
      if (!armed) {
        armed = true;
        clear.textContent = "Click again to clear";
        window.setTimeout(function () { armed = false; clear.textContent = "Clear inbox"; }, 4000);
        return;
      }
      armed = false;
      clear.textContent = "Clear inbox";
      saveInbox([]);
      paintInbox();
    });
  }

  /* ---------- 8. Router. Accepts #menu and #/menu ---------- */

  var ROUTES = ["home", "menu", "reserve", "catering", "visit", "admin"];
  var TITLES = {
    home: "Mario's Table website concept",
    menu: "Menu | Mario's Table website concept",
    reserve: "Reserve | Mario's Table website concept",
    catering: "Catering | Mario's Table website concept",
    visit: "Visit | Mario's Table website concept",
    admin: "Demo inbox | Mario's Table website concept"
  };
  var firstPaint = true;

  function currentRoute() {
    var h = (location.hash || "").replace(/^#\/?/, "").split("?")[0].toLowerCase();
    return ROUTES.indexOf(h) > -1 ? h : "home";
  }

  function showRoute() {
    var route = currentRoute();
    $all(".view").forEach(function (v) { v.hidden = v.getAttribute("data-view") !== route; });
    $all("[data-nav]").forEach(function (a) {
      if (a.getAttribute("data-nav") === route) { a.setAttribute("aria-current", "page"); }
      else { a.removeAttribute("aria-current"); }
    });
    document.title = TITLES[route];
    if (route === "admin") { paintInbox(); }
    if (!firstPaint) {
      window.scrollTo(0, 0);
      var h1 = $('.view[data-view="' + route + '"] h1');
      if (h1) { h1.focus({ preventScroll: true }); }
    }
    firstPaint = false;
  }

  /* ---------- 9. Concept panel and small controls ---------- */

  function wireConcept() {
    var dlg = $("#concept");
    var opener = $("#open-concept");
    if (!dlg || !opener) { return; }
    opener.addEventListener("click", function () {
      if (typeof dlg.showModal === "function") { dlg.showModal(); } else { dlg.setAttribute("open", ""); }
    });
    function close() { if (typeof dlg.close === "function") { dlg.close(); } else { dlg.removeAttribute("open"); } }
    $("#close-concept").addEventListener("click", close);
    dlg.addEventListener("click", function (e) {
      if (e.target === dlg) { close(); }
      if (e.target.closest && e.target.closest("[data-close-concept]")) { close(); }
    });

    var tabs = $all('[role="tab"]', dlg);
    function select(tab) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
      });
      $(".concept__body", dlg).scrollTop = 0;
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { select(tab); });
      tab.addEventListener("keydown", function (e) {
        var next = null;
        if (e.key === "ArrowRight") { next = tabs[(i + 1) % tabs.length]; }
        if (e.key === "ArrowLeft") { next = tabs[(i - 1 + tabs.length) % tabs.length]; }
        if (next) { e.preventDefault(); select(next); next.focus(); }
      });
    });
  }

  function wireCopy() {
    document.addEventListener("click", function (e) {
      var btn = e.target.closest && e.target.closest("[data-copy]");
      if (!btn) { return; }
      var text = btn.getAttribute("data-copy");
      var done = function () { btn.textContent = "Copied"; window.setTimeout(function () { btn.textContent = "Copy"; }, 1600); };
      try {
        navigator.clipboard.writeText(text).then(done, function () { btn.textContent = "Select the text to copy"; });
      } catch (err) { btn.textContent = "Select the text to copy"; }
    });
  }

  function wireSkip() {
    var skip = $("#skip-link");
    if (!skip) { return; }
    skip.addEventListener("click", function (e) {
      e.preventDefault();
      var h1 = $(".view:not([hidden]) h1");
      if (h1) { h1.focus(); h1.scrollIntoView({ block: "start" }); }
    });
  }

  function measureHeader() {
    var header = $("#site-header");
    if (header) { document.documentElement.style.setProperty("--header-h", header.offsetHeight + "px"); }
  }

  /* ---------- 10. Start ---------- */

  function start() {
    paintLinks();
    paintStatus();
    paintHours();
    buildMenu();
    fillSelects();
    wireQuickForm();
    wireReserveForm();
    wireCateringForm();
    wireInbox();
    wireConcept();
    wireCopy();
    wireSkip();
    measureHeader();
    showRoute();
    window.addEventListener("hashchange", showRoute);
    window.addEventListener("resize", measureHeader);
    window.setInterval(paintStatus, 60000);
  }

  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", start); } else { start(); }
})();
