/* CozyAlbum scene for the guided tour. Real screens of CozyAlbum with an invented family, trip and drawn pictures. */
(function () {
  'use strict';
  var D = window.__slDemo; if (!D) return;
  var A = '/assets/cozyalbum-ov-', K = 1000 / 1270, V = '?v=1', ALL = ["home", "trips", "trip", "compare", "settle", "ask2", "ask", "poll", "album", "photo", "film1", "circles", "people"];
  function show(a, n, mv) {
    var st = a.$('.sy-st'), old = a.$$('.sy-st .sy-im'), el = document.createElement('img'); el.alt = ''; el.src = A + n + '.jpg' + V;
    el.className = 'sy-im' + (mv ? ' ' + mv : ''); st.appendChild(el);
    if (a.instant) { old.forEach(function (x) { x.remove(); }); el.classList.add('on'); return Promise.resolve(); }
    void el.offsetWidth; el.classList.add('on');
    setTimeout(function () { old.forEach(function (x) { x.remove(); }); }, 650);
    return a.wait(520);
  }
  function hot(a, x, y) { var h = a.$('.sy-hot'); h.style.left = x * K + 'px'; h.style.top = y * K + 'px'; return h; }
  function play(a, list) { return list.reduce(function (p, s) { return p.then(function () { return typeof s === 'number' ? a.wait(s) : s[0] === 'show' ? show(a, s[1], s[2]) : s[0] === 'tap' ? a.click(hot(a, s[1], s[2])) : a.moveTo(hot(a, s[1], s[2])); }); }, Promise.resolve()); }
  D.register('cozyalbum', {
    id: 'pv', music: 'calm', title: 'CozyAlbum', host: 'cozyalbum.shagunlabs.com', url: 'https://cozyalbum.shagunlabs.com/', w: 1000, h: 598,
    outro: {"recap": "a private place for family and friends, with trip plans, votes, shared costs, an AI travel helper, chat and calls, albums, stories and films with music", "chips": ["Closed circles", "Plan together", "Vote on stays", "Shared costs", "Cozy, the AI helper", "Private chat and calls", "Memory films", "The admin decides"]},
    init: function (app) {
      app.innerHTML = '<div class="sy-app" style="background:#fff7f0"><div class="sy-st"></div><span class="sy-hot"></span></div>';
      ALL.forEach(function (n) { new Image().src = A + n + '.jpg' + V; });
    },
    steps: [["Just for family and friends", "A private place to plan trips and keep the memories.", "This is CozyAlbum, a private place where a family plans its trips and keeps the memories. Nothing here is public. The family and the pictures you see are invented.", 10500, [["show", "home", "zoom"], 6500, ["go", 524, 565], 900]],
      ["The whole trip on one page", "Days, budget, notes and what has been chosen.", "Their next trip is to Kerala, in 43 days. Each day has its plan. On top you see the budget, and what is left of it.", 9000, [["show", "trips"], 1500, ["tap", 337, 246], ["show", "trip"], ["go", 998, 343], 3600]],
      ["Compare, and vote together", "Stays, flights and cabs, side by side.", "Homestay or resort? Save the choices side by side, and let everyone vote. Three hearts for the homestay. Decided.", 8500, [["show", "trip"], ["tap", 404, 292], ["show", "compare"], ["go", 1027, 255], 4200]],
      ["No arguments about money", "Who paid, and who owes whom.", "When one person books the flights and another the boat, the app shares the costs, and shows who pays whom at the end.", 7500, [["show", "settle"], ["go", 1069, 391], 4800]],
      ["Ask Cozy", "An AI travel helper. Write to it, or talk.", "Not sure where to go? Ask Cozy, the AI travel helper. Tell it that two children are coming, and one gets seasick. It suggests a calm day on a houseboat, and a plan you can save.", 12000, [["show", "home"], ["tap", 324, 704], ["show", "ask2"], ["go", 527, 246], 4000, ["show", "ask"], ["go", 375, 425], 2800]],
      ["Chat in private", "Polls, voice notes, meeting points and video calls.", "The family talks right here. Ask a quick question with a poll, share a picture, set a meeting point at the airport, or start a video call.", 9500, [["show", "poll"], ["go", 1121, 170], 5600]],
      ["Photos that are never lost", "Each shot stays on the phone until it has arrived.", "On the trip, everyone adds their photos to one album. The camera keeps a copy on the phone until each photo has safely arrived.", 8500, [["show", "album"], ["go", 749, 217], 5200]],
      ["A photo becomes a postcard", "With the place, a caption and small notes.", "Open a photo, and it turns into a postcard, with the place, a few words, and hearts from the family.", 7500, [["show", "photo"], ["go", 949, 585], 4800]],
      ["A film of every trip", "Photos, titles and music, ready to play.", "And at the end, the whole trip becomes a film with music. Choose the look and the song, and watch it together.", 8000, [["show", "home"], 1200, ["tap", 524, 565], ["show", "film1", "zoom"], ["go", 634, 377], 3400]],
      ["You decide who sees what", "The admin approves people and sets their rights.", "Someone new can ask to join, and the admin decides. Each person has their own rights, and only the admin can delete.", 8500, [["show", "circles"], ["go", 926, 273], 3000, ["show", "people"], ["go", 498, 738], 2600]]].map(function (s) { return { t: s[0], d: s[1], n: s[2], ms: s[3], run: function (a) { return play(a, s[4]); } }; })
  });
})();
