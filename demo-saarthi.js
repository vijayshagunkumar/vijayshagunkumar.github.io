/* Saarthi Yoga scene for the "Watch Overview" player. Uses real screens and two short muted clips of www.saarthiyoga.com. */
(function () {
  'use strict';
  var D = window.__slDemo; if (!D) return;
  var A = '/assets/saarthi-ov-', K = 1000 / 1180, V = '?v=1';
  var ALL = ['home2', 'home4', 'theme-lotus', 'theme-surya', 'theme-ganga', 'theme-tapovan', 'theme-chandra', 'who-kavya', 'who-anaya', 'who-arjun', 'who-rishi', 'langs', 'hi', 'mr', 'ta', 'te', 'talk1', 'talk2', 'talk3', 'talk4', 'journey1', 'journey2', 'films', 'breath', 'history', 'classes'];

  /* crossfade to a screen; positions below are in the page's own 1180 px coordinates */
  function show(a, n, mv) {
    var st = a.$('.sy-st'), old = a.$$('.sy-st .sy-im'), el;
    if (/^clip:/.test(n)) {
      el = document.createElement('video'); el.muted = true; el.playsInline = true; el.setAttribute('muted', ''); el.setAttribute('playsinline', ''); el.loop = false; el.src = A + n.slice(5) + '.mp4' + V;
      if (!a.instant) { var pr = el.play(); if (pr && pr.catch) pr.catch(function () {}); }
      watch(a, el);
    } else { el = document.createElement('img'); el.alt = ''; el.src = A + n + '.jpg' + V; }
    el.className = 'sy-im' + (mv ? ' ' + mv : ''); st.appendChild(el);
    if (a.instant) { old.forEach(function (x) { x.remove(); }); el.classList.add('on'); return Promise.resolve(); }
    void el.offsetWidth; el.classList.add('on');
    setTimeout(function () { old.forEach(function (x) { x.remove(); }); }, 650);
    return a.wait(520);
  }
  /* the clip pauses and resumes with the player */
  function watch(a, v) {
    var b = a.root.closest('.dm').querySelector('.dm-play');
    var t = setInterval(function () { if (!v.isConnected) return clearInterval(t); var held = /play/i.test(b.getAttribute('aria-label') || ''); if (held && !v.paused) v.pause(); else if (!held && v.paused && !v.ended) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } }, 250);
  }
  function hot(a, x, y) { var h = a.$('.sy-hot'); h.style.left = x * K + 'px'; h.style.top = y * K + 'px'; return h; }
  function tap(a, x, y) { return a.click(hot(a, x, y)); }
  function go(a, x, y) { return a.moveTo(hot(a, x, y)); }
  function note(a, html, cls) { var n = a.$('.sy-note'); n.className = 'sy-note'; n.innerHTML = html || ''; if (html) { void n.offsetWidth; n.className = 'sy-note on ' + (cls || ''); } }
  function clear(a) { note(a, ''); a.$('.sy-orb').className = 'sy-orb'; }
  function seq(a, list, ms) { return list.reduce(function (p, f) { return p.then(f).then(function () { return a.wait(ms); }); }, Promise.resolve()); }

  var scene = {
    id: 'sy', music: 'yoga', title: 'Saarthi Yoga', host: 'www.saarthiyoga.com', url: 'https://www.saarthiyoga.com/', w: 1000, h: 598,
    outro: { recap: 'a peaceful website for a yoga studio, with a Sanskrit prayer to begin, guided asanas with moving teachers, soft voices in seven languages and accents, a yoga guide you can talk to, a 21-day journey, recorded videos, and simple booking for classes', chips: ['Prayer with Sanskrit recitation', 'Guided asanas, step by step', 'Five yoga guides to choose from', 'Hindi, Marathi, Tamil, Telugu, English', 'Talk to a yoga guide', '21-day journey', 'Pranayama and videos', 'Free class booking'] },
    init: function (app) {
      app.innerHTML = '<div class="sy-app"><div class="sy-st"></div><span class="sy-orb"><i></i><i></i></span><div class="sy-note"></div><span class="sy-hot"></span></div>';
      ALL.forEach(function (n) { new Image().src = A + n + '.jpg' + V; });
    },
    steps: [
      { t: 'Begin with a prayer', d: 'The home page opens with the invocation to Sage Patanjali, in a living temple scene.', ms: 11000,
        n: 'Namaste, and welcome to Saarthi Yoga, a yoga studio in Mira Road, near Mumbai. The home page opens the way a class does, with the Sanskrit prayer to Sage Patanjali. Petals fall, lamps glow, and you can listen to the whole prayer, line by line.',
        run: function (a) { clear(a); return show(a, 'clip:prayer').then(function () { return a.wait(2600); }).then(function () { return go(a, 78, 332); }).then(function () { return a.wait(6200); }); } },
      { t: 'A calm home, in five moods', d: 'Illustrated slides, with music and voice when you want them, and five colour themes.', ms: 11000,
        n: 'Nine illustrated slides show what the studio offers. Sound stays off until the visitor asks for it. And there are five moods to choose from. Lotus at dawn, sunrise, the river, a forest hermitage, and moonlight.',
        run: function (a) {
          clear(a);
          return show(a, 'home2', 'zoom').then(function () { return a.wait(1500); }).then(function () { return show(a, 'home4', 'zoom'); }).then(function () { return a.wait(1500); })
            .then(function () { return tap(a, 1086, 32); })
            .then(function () { return seq(a, ['surya', 'ganga', 'tapovan', 'chandra', 'lotus'].map(function (t) { return function () { return show(a, 'theme-' + t); }; }), 850); });
        } },
      { t: 'Practise with a guide', d: 'A moving teacher shows each step while a gentle voice explains it.', ms: 16000,
        n: 'This is self practice. Choose an asana, and a teacher moves through every step on screen. The words are highlighted as you go, a soft voice explains what to do and when to breathe, and light music plays behind it. Each asana also says who should take care, or avoid it.',
        run: function (a) { clear(a); return show(a, 'clip:guide').then(function () { return go(a, 158, 632); }).then(function () { return a.wait(14200); }); } },
      { t: 'Choose your teacher', d: 'Three women and two men, each drawn for this site.', ms: 7500,
        n: 'You can choose who guides you. Meera, Kavya or Anaya. Arjun or Rishi. The site remembers your choice on every page.',
        run: function (a) {
          clear(a); var y = { kavya: 326, anaya: 385, arjun: 444, rishi: 502 };
          y = { kavya: 283, anaya: 341, arjun: 399, rishi: 458 };
          return seq(a, ['kavya', 'anaya', 'arjun', 'rishi'].map(function (n) { return function () { return tap(a, 677, y[n]).then(function () { return show(a, 'who-' + n); }); }; }), 500);
        } },
      { t: 'In your own language', d: 'Hindi, Marathi, Tamil, Telugu, and Indian, British or American English.', ms: 9500,
        n: 'Every step is recorded in seven voices. Indian, British and American English, and Hindi, Marathi, Tamil and Telugu. The instructions on screen change to that language and script too.',
        run: function (a) {
          clear(a);
          return tap(a, 268, 632).then(function () { return show(a, 'langs'); }).then(function () { return a.wait(900); })
            .then(function () { return seq(a, [['hi', 'हिन्दी'], ['mr', 'मराठी'], ['ta', 'தமிழ்'], ['te', 'తెలుగు']].map(function (l) { return function () { note(a, '<b>' + l[1] + '</b>', 'lang'); return show(a, l[0]); }; }), 1100); });
        } },
      { t: 'Talk to a yoga guide', d: 'Ask aloud. It answers in a natural voice and remembers what you said.', ms: 13000,
        n: 'Have a question? Just ask it aloud. The yoga guide greets you, listens, and answers from about three hundred yoga topics. Say that your back hurts, and it remembers, so the next asana it suggests comes with the right care. It is for general guidance, and it sends you to a doctor when that is the right answer.',
        run: function (a) {
          clear(a); var orb = a.$('.sy-orb');
          return show(a, 'talk1').then(function () { orb.className = 'sy-orb on speak'; return a.wait(2600); })
            .then(function () { return show(a, 'talk2'); }).then(function () { orb.className = 'sy-orb on hear'; return a.wait(1200); })
            .then(function () { return show(a, 'talk3'); }).then(function () { return a.wait(1900); })
            .then(function () { return show(a, 'talk4'); }).then(function () { orb.className = 'sy-orb on speak'; return a.wait(5200); });
        } },
      { t: 'A 21-day journey', d: 'A short practice each day. Every finished day opens a petal.', ms: 8000,
        n: 'To build a habit, there is a 21-day journey. Each day brings a short practice and one quiet question to write about. Finish it, and another petal of the lotus opens. Everything stays private, on your own device.',
        run: function (a) { clear(a); return show(a, 'journey1').then(function () { return a.wait(2200); }).then(function () { return tap(a, 836, 533); }).then(function () { return show(a, 'journey2'); }).then(function () { return go(a, 330, 320); }).then(function () { return a.wait(2600); }); } },
      { t: 'Watch, breathe and learn', d: 'Asana videos, a breathing timer, and the story of yoga.', ms: 9500,
        n: 'There is more to explore. Short asana videos to watch first. A pranayama timer that breathes with you. And pages on prayers, philosophy and the history of yoga, written in simple words.',
        run: function (a) { clear(a); return show(a, 'films', 'zoom').then(function () { return a.wait(2700); }).then(function () { return show(a, 'breath', 'zoom'); }).then(function () { return a.wait(2700); }).then(function () { return show(a, 'history', 'zoom'); }).then(function () { return a.wait(2600); }); } },
      { t: 'Book a free class', d: 'Clear timings, and booking that reaches the coaches directly.', ms: 7500,
        n: 'And when you are ready to join a class, the timings are clear, the next class is always shown, and booking a free first class takes less than a minute. It works on a phone, a tablet and a laptop.',
        run: function (a) { clear(a); return show(a, 'classes').then(function () { return go(a, 160, 258); }).then(function () { return a.wait(2400); }).then(function () { return go(a, 976, 32); }).then(function () { return a.wait(2600); }); } }
    ]
  };
  D.register('saarthi', scene);
})();
