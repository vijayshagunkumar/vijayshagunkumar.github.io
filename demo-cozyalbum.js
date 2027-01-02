/* CozyAlbum scene for the guided tour. Real screens of CozyAlbum with an invented family, trip and drawn pictures. */
(function () {
  'use strict';
  var D = window.__slDemo; if (!D) return;
  var A = '/assets/cozyalbum-ov-', K = 1000 / 1270, V = '?v=2', ALL = ["home", "trips", "trip", "compare", "tripfind", "settle", "pack", "contacts", "ask2", "ask", "poll", "chatmenu", "call", "album", "camera", "apps", "find", "photo", "enh0", "enh1", "music", "film1", "circles", "people", "private", "themes", "sea"];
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
    outro: {"recap": "a private place for family and friends, with trip plans, votes, shared costs, an AI travel helper, chat and calls, albums, stories and films with music", "chips": ["Closed circles", "Search inside photos", "Live location", "Video calls", "Plan together", "Vote on stays", "Shared costs", "Cozy, the AI helper", "Private chat and calls", "Memory films", "The admin decides"]},
    init: function (app) {
      app.innerHTML = '<div class="sy-app" style="background:#fff7f0"><div class="sy-st"></div><span class="sy-hot"></span></div>';
      ALL.forEach(function (n) { new Image().src = A + n + '.jpg' + V; });
    },
    steps: [["Just for family and friends", "A private place to plan trips and keep the memories.", "This is CozyAlbum, a private place where a family plans its trips and keeps the memories. Nothing here is public. The family and the pictures you see are invented.", 10500, [["show", "home", "zoom"], 6500, ["go", 524, 565], 900]],
      ["The whole trip on one page", "Days, budget, notes and what has been chosen.", "Their next trip is to Kerala, in 43 days. Each day has its plan. On top you see the budget, and what is left of it.", 9000, [["show", "trips"], 1500, ["tap", 337, 246], ["show", "trip"], ["go", 998, 343], 3600]],
      ["Compare, and vote together", "Stays, flights and cabs, side by side.", "Homestay or resort? Save the choices side by side, and let everyone vote. Three hearts for the homestay. Decided.", 8500, [["show", "trip"], ["tap", 404, 292], ["show", "compare"], ["go", 1027, 255], 4200]],
      ["Live prices, or their own sites", "Hotels, flights and taxis for your dates and people.", "Search hotels and flights with live prices for your dates and your group. Or open Booking dot com, Airbnb or MakeMyTrip with one tap.", 9000, [["show", "tripfind"], ["go", 465, 555], 3000, ["go", 330, 638], 2600]],
      ["No arguments about money", "Who paid, and who owes whom.", "When one person books the flights and another the boat, the app shares the costs, and shows who pays whom at the end.", 7500, [["show", "settle"], ["go", 1069, 391], 4800]],
      ["Nothing forgotten", "Packing lists, and good drivers saved for next time.", "Ready packing lists for the beach, the mountains, or travelling with children. And the good driver from last year is saved, with his number, next to the emergency numbers.", 10500, [["show", "pack"], ["go", 560, 472], 2600, ["show", "contacts"], ["go", 828, 488], 3000]],
      ["Ask Cozy", "An AI travel helper. Write to it, or talk.", "Not sure where to go? Ask Cozy, the AI travel helper. Tell it that two children are coming, and one gets seasick. It suggests a calm day on a houseboat, and a plan you can save.", 12000, [["show", "home"], ["tap", 324, 704], ["show", "ask2"], ["go", 527, 246], 4000, ["show", "ask"], ["go", 375, 425], 2800]],
      ["Chat in private", "Polls, voice notes, meeting points and video calls.", "The family talks right here. Ask a quick question with a poll, share a picture, set a meeting point at the airport, or start a video call.", 9500, [["show", "poll"], ["go", 1121, 170], 5600]],
      ["Where are you?", "Live location, meeting points and a help button.", "On the way, share where you are, set a meeting point, or press I need help. A live location ends by itself at the time you choose.", 9000, [["show", "chatmenu"], ["go", 472, 412], 2200, ["go", 638, 412], 1600, ["go", 472, 524], 1400]],
      ["See each other", "Video calls for up to 12 people, from device to device.", "Grandparents far away? One tap starts a video call for up to twelve people. It runs from device to device, and you can keep a photo of the moment.", 9500, [["show", "home"], ["tap", 640, 744], ["show", "call"], ["go", 1093, 142], 2400, ["go", 652, 710], 2200]],
      ["Photos that are never lost", "Each shot stays on the phone until it has arrived.", "On the trip, everyone adds their photos to one album. The camera keeps a copy on the phone until each photo has safely arrived.", 8500, [["show", "album"], ["go", 749, 217], 5200]],
      ["A camera made for trips", "Photo and video, straight into the right album.", "The camera sits inside the app. Choose the album once, and each photo and video goes to the right place, with a copy on the phone until it has arrived.", 9000, [["show", "camera"], ["tap", 645, 645], ["go", 615, 32], 2600]],
      ["Bring the old ones as well", "From Google Photos, Instagram, Facebook, or a whole folder.", "Old pictures come too, from Google Photos, Instagram or Facebook. Drag in a whole folder, and each folder inside it becomes an album.", 9000, [["show", "apps"], ["tap", 1126, 157], 2200, ["go", 1126, 550], 2600]],
      ["Ask for a picture", "Search by what is in it. An AI reads each picture once.", "Looking for that one photo? Just type: family at sunset. The search knows what is in the pictures. It does not recognise faces, and each person can switch it off.", 10000, [["show", "home"], ["tap", 800, 744], ["show", "find"], ["go", 230, 405], 4200]],
      ["A photo becomes a postcard", "With the place, a caption and small notes.", "Open a photo, and it turns into a postcard, with the place, a few words, and hearts from the family.", 7500, [["show", "photo"], ["go", 949, 585], 4800]],
      ["Make it shine", "Better colours in one tap. The original is kept.", "A dull photo? Try warm sunset, or clear haze. It happens on your own device, and the original always stays.", 8000, [["show", "enh0"], ["tap", 528, 508], ["show", "enh1"], ["go", 740, 650], 2400]],
      ["Music for the moment", "Piano and strings, or a song you love.", "Choose music for the moment: soft piano and strings, or songs in Hindi, Assamese, Bengali and more.", 7500, [["show", "music"], ["go", 480, 133], 2200, ["go", 560, 528], 2200]],
      ["A film of every trip", "Photos, titles and music, ready to play.", "And at the end, the whole trip becomes a film with music. Choose the look and the song, and watch it together.", 8000, [["show", "home"], 1200, ["tap", 524, 565], ["show", "film1", "zoom"], ["go", 634, 377], 3400]],
      ["You decide who sees what", "The admin approves people and sets their rights.", "Someone new can ask to join, and the admin decides. Each person has their own rights, and only the admin can delete.", 8500, [["show", "circles"], ["go", 926, 273], 3000, ["show", "people"], ["go", 498, 738], 2600]],
      ["Truly private", "A place for pictures that only you can open.", "Very personal pictures go to a private section that even the admin cannot open. You may let in one other person.", 8000, [["show", "private"], ["go", 224, 322], 4200]],
      ["Choose your mood", "Seven themes, on phone, tablet and laptop.", "Last, choose your mood: cozy home, vacation, forest or sea. And install it on your phone like any other app.", 8500, [["show", "home"], ["tap", 1112, 46], ["show", "themes"], 1200, ["tap", 1228, 465], ["show", "sea"], 2600]]].map(function (s) { return { t: s[0], d: s[1], n: s[2], ms: s[3], run: function (a) { return play(a, s[4]); } }; })
  });
})();
