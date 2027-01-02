/* Admin Console scene for the guided tour. Real screens with sample versions, dates, tasks and numbers. */
(function () {
  'use strict';
  var D = window.__slDemo; if (!D) return;
  var A = '/assets/adminconsole-', V = '?v=1', ALL = ["app", "architecture", "ask", "code", "features", "health", "home", "renewals", "signin", "todo", "updates"];
  function show(a, n, mv) {
    var st = a.$('.sy-st'), old = a.$$('.sy-st .sy-im'), el = document.createElement('img'); el.alt = ''; el.src = A + n + '.jpg' + V;
    el.className = 'sy-im' + (mv ? ' ' + mv : ''); st.appendChild(el);
    if (a.instant) { old.forEach(function (x) { x.remove(); }); el.classList.add('on'); return Promise.resolve(); }
    void el.offsetWidth; el.classList.add('on'); setTimeout(function () { old.forEach(function (x) { x.remove(); }); }, 650);
    return a.wait(520);
  }
  /* positions are in parts of the picture, from 0 to 1000 across and 0 to 598 down */
  function hot(a, x, y) { var h = a.$('.sy-hot'); h.style.left = x + 'px'; h.style.top = y + 'px'; return h; }
  function play(a, l) { return l.reduce(function (p, s) { return p.then(function () { return typeof s === 'number' ? a.wait(s) : s[0] === 'show' ? show(a, s[1], s[2]) : s[0] === 'tap' ? a.click(hot(a, s[1], s[2])) : a.moveTo(hot(a, s[1], s[2])); }); }, Promise.resolve()); }
  function run() { var l = Array.prototype.slice.call(arguments); return function (a) { return play(a, l); }; }

  D.register('adminconsole', {
    id: 'adc', music: 'calm', title: 'Admin Console', host: 'Private app', w: 1000, h: 598,
    outro: { recap: 'every app on one wall, what changed, what is due, how fast each site answers, architecture read from the code, an AI brief each morning, and keys that only the owner’s browser can open', chips: ["A wall of all apps", "Updates every hour", "Health and speed", "Renewals in time", "Architecture of each app", "Read from the code", "Morning brief by AI", "Encrypted keys"] },
    init: function (app) { app.innerHTML = '<div class="sy-app" style="background:#eef0f4"><div class="sy-st"></div><span class="sy-hot"></span></div>'; ALL.forEach(function (n) { new Image().src = A + n + '.jpg' + V; }); },
    steps: [
      { t: "One wall for every app", d: "Fifteen apps, each with its status, and what to do first.", ms: 13145,
        n: "This is the Admin Console, the control room behind all these apps. Every app is on one wall with its status, and the first things to do are right beside it.",
        run: run(["show", "home", "zoom"], 3800, ["go", 869, 175], 1400, 6775) },
      { t: "A brief every morning", d: "Written by AI from the facts of the console.", ms: 8010,
        n: "Each morning, an AI writes a short brief. What changed, what to do first, and what comes next.",
        run: run(["show", "ask"], 2400, ["go", 412, 338], 1400, 3040) },
      { t: "A space for each app", d: "The problem, the solution and the vital signs.", ms: 9590,
        n: "Open an app, and you get its whole story. The problem, how it is solved, the version, and how fast it answers.",
        run: run(["show", "app"], 2600, ["go", 559, 324], 1400, 4420) },
      { t: "What it can do", d: "Features, screens and a manual.", ms: 6035,
        n: "Every feature is there, in groups, together with the screens and a manual.",
        run: run(["show", "features"], 3000, 2515) },
      { t: "How it is built", d: "Press a step, and the lines light up.", ms: 8010,
        n: "The architecture is a living diagram. Press a step, and it shows which parts talk to each other.",
        run: run(["show", "architecture"], 2400, ["go", 603, 265], 1200, 3240) },
      { t: "Read from the code", d: "Nothing is typed in by hand.", ms: 7220,
        n: "Sizes, languages and libraries come from the code itself, so they never go out of date.",
        run: run(["show", "code"], 3000, 3700) },
      { t: "What changed", d: "Read from the folders every hour.", ms: 5245,
        n: "Every hour it reads the project folders, and lists what changed.",
        run: run(["show", "updates"], 2600, 2125) },
      { t: "Is everything up?", d: "Status and speed over seven days.", ms: 5640,
        n: "It also checks the live sites, and measures how fast they answer.",
        run: run(["show", "health"], 2600, 2520) },
      { t: "What needs you", d: "Now, soon or later, with the reason.", ms: 4850,
        n: "The to-do list says what needs you now, and why.",
        run: run(["show", "todo"], 2600, 1730) },
      { t: "Nothing ends by surprise", d: "An email comes before the date.", ms: 7220,
        n: "Domains, keys and subscriptions stand in one list, nearest first. An email arrives before the date.",
        run: run(["show", "renewals"], 2800, 3900) },
      { t: "Two steps to get in", d: "And the keys open only in the owner’s browser.", ms: 11565,
        n: "To get in, you need Google and a code from your phone. Keys are encrypted before they leave the computer, so even the server cannot read them.",
        run: run(["show", "signin"], 3600, 7445) }
    ]
  });
})();
