/* Nivric scene for the guided tour. Real screens with a made-up person, made-up mail and made-up files. */
(function () {
  'use strict';
  var D = window.__slDemo; if (!D) return;
  var A = '/assets/nivric-', V = '?v=2', ALL = ["android", "ask", "cleanup", "connect", "copies", "history", "home", "mail", "organise", "phone", "review", "trips", "wholephone"];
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

  D.register('nivric', {
    id: 'nv', music: 'tech', title: 'Nivric', host: 'nivric.shagunlabs.com', url: 'https://nivric.shagunlabs.com/', w: 1000, h: 598,
    outro: { recap: 'junk mail cleared with your approval, bills and renewals on time, copies and old files found on phone and PC, folders with clear names, answers in plain words, and undo for every clean-up', chips: ["All your Gmail accounts", "Bill and renewal alerts", "Copies on phone and PC", "Trips put together", "Clear names for scans", "Ask in plain words", "You approve first", "Undo"] },
    init: function (app) { app.innerHTML = '<div class="sy-app" style="background:#0b0f2a"><div class="sy-st"></div><span class="sy-hot"></span></div>'; ALL.forEach(function (n) { new Image().src = A + n + '.jpg' + V; }); },
    steps: [
      { t: "Phone, PC and Gmail in one place", d: "Two bills are due soon, and the clutter is already counted.", ms: 10775,
        n: "This is Nivric. It looks after your phone, your computer and your Gmail. It opens with what matters today. Here, two bills are due soon.",
        run: run(["show", "home", "zoom"], 3500, ["go", 219, 238], 1200, 4905) },
      { t: "It reads the mail", d: "Each email becomes junk, a bill, a renewal, or something to keep.", ms: 10380,
        n: "An AI agent reads the new mail in all your accounts, and sorts it. Junk, a bill, a renewal, or a message worth keeping.",
        run: run(["show", "mail"], 2200, ["go", 912, 164], 1500, ["go", 912, 191], 900, 3960) },
      { t: "It says why, and you decide", d: "The reason, how sure it is, and a warning when a sender looks fake.", ms: 15120,
        n: "For each email it gives a reason, and says how sure it is. This one claims to be urgent, but the sender failed the check at Google, so Nivric warns you. Nothing moves until you decide.",
        run: run(["show", "review"], 2600, ["go", 688, 412], 3000, ["go", 90, 442], 900, 6800) },
      { t: "Years of offers, gone together", d: "Grouped by sender, and moved to Trash in one go.", ms: 8800,
        n: "Older mail goes faster. It finds years of offers, groups them by sender, and moves them to the Trash together.",
        run: run(["show", "cleanup"], 2200, ["tap", 273, 370], 1200, 3970) },
      { t: "Make room on the phone", d: "Photos saved twice, heavy videos and old screenshots.", ms: 6825,
        n: "On a phone, it finds photos that were saved twice, heavy videos, and old screenshots.",
        run: run(["show", "phone"], 3600, 2705) },
      { t: "An app for Android", d: "It checks the whole phone, also with the screen off.", ms: 11565,
        n: "For Android there is an app. It checks the whole phone in the background, also when you lock it, and sends a message when it is done.",
        run: run(["show", "android"], 3800, 7245) },
      { t: "Connect it safely", d: "Scan a code, then compare the number on both screens.", ms: 9195,
        n: "To connect a phone, scan a code and compare the number. Only if both screens show the same one, say yes.",
        run: run(["show", "connect"], 2600, ["tap", 414, 345], 900, 4265) },
      { t: "Approve on the PC, done on the phone", d: "One of each copy stays.", ms: 7615,
        n: "Then the computer shows what the phone found. You approve here, and the phone does the work.",
        run: run(["show", "wholephone"], 2200, ["tap", 867, 572], 900, 3085) },
      { t: "Copies, compared byte by byte", d: "You can choose which one stays.", ms: 9195,
        n: "A copy is a copy only if every single byte is the same. One always stays, and you can choose which.",
        run: run(["show", "copies"], 2000, ["go", 438, 234], 1000, ["go", 872, 312], 800, 3575) },
      { t: "A trip, put together", d: "Pictures, the hotel bill, the menu and the cab card.", ms: 13935,
        n: "It also recognises a trip. The pictures from Goa, the hotel bill, the menu and the cab card, all in one place. Pictures are read on your own device, and are not uploaded.",
        run: run(["show", "trips"], 3200, ["go", 156, 367], 1500, 8065) },
      { t: "Folders and clear names", d: "You see the plan first.", ms: 9985,
        n: "Loose files get a folder, and a scan gets a clear name instead of a number. You see the plan before anything moves.",
        run: run(["show", "organise"], 2400, ["tap", 907, 325], 800, 5355) },
      { t: "Ask in plain words", d: "The answer says where it comes from.", ms: 12750,
        n: "And when you need something, just ask. Can you give me the number of that cab driver? Nivric finds it in your mail, and shows which email it came from.",
        run: run(["show", "ask"], ["go", 234, 223], 2400, ["go", 273, 316], 1500, 7030) },
      { t: "Nothing is lost", d: "Every clean-up has an Undo.", ms: 4850,
        n: "Every clean-up is listed, and one button puts it back.",
        run: run(["show", "history"], 1800, ["tap", 514, 252], 900, 720) }
    ]
  });
})();
