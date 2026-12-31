/* Saarthi Yoga scene for the "Watch Overview" player. Uses real screens and three short muted clips of www.saarthiyoga.com. */
(function () {
  'use strict';
  var D = window.__slDemo; if (!D) return;
  var A = '/assets/saarthi-ov-', K = 1000 / 1180, V = '?v=2';
  var ALL = ['feel', 'meditate', 'wellbeing', 'home2', 'home4', 'theme-lotus', 'theme-surya', 'theme-ganga', 'theme-tapovan', 'theme-chandra', 'asanas', 'who-kavya', 'who-anaya', 'who-arjun', 'who-rishi', 'langs', 'hi', 'mr', 'ta', 'te', 'ask1', 'ask2', 'ask3', 'talk1', 'talk3', 'talk4', 'builder1', 'builder2', 'journey1', 'journey2', 'films', 'breath', 'life', 'watch', 'reviews', 'classes'];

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
    outro: { recap: 'a peaceful website for a yoga studio, with a Sanskrit prayer to begin, twenty-two guided asanas with moving teachers, voices in seven languages and accents, an AI yoga guide you can write to or talk to, practices built around your time and your body, a 21-day journey, a narrated film on the history of yoga, real moments from class, and simple booking', chips: ['Prayer with Sanskrit recitation', '22 guided asanas', 'Five teachers, seven voices', 'AI yoga guide with Google Gemini', 'Talk to your guide', 'A practice built for you', '21-day journey', 'History film in English and Hindi', 'Life at Saarthi', 'Free class booking'] },
    init: function (app) {
      app.innerHTML = '<div class="sy-app"><div class="sy-st"></div><span class="sy-orb"><i></i><i></i></span><div class="sy-note"></div><span class="sy-hot"></span></div>';
      ALL.forEach(function (n) { new Image().src = A + n + '.jpg' + V; });
    },
    steps: [
      { t: 'Begin with a prayer', d: 'The home page opens with the invocation to Sage Patanjali, in a living temple scene.', ms: 11000,
        n: 'Namaste, and welcome to Saarthi Yoga, a yoga studio in Mira Road, near Mumbai. The home page opens the way a class does, with the Sanskrit prayer to Sage Patanjali. Petals fall, lamps glow, and you can listen to the whole prayer, line by line.',
        run: function (a) { clear(a); return show(a, 'clip:prayer').then(function () { return a.wait(2600); }).then(function () { return go(a, 114, 355); }).then(function () { return a.wait(6200); }); } },
      { t: 'A calm home, in five moods', d: 'Illustrated slides, with music and voice when you want them, and five colour themes.', ms: 11000,
        n: 'Nine illustrated slides show what the studio offers. Sound stays off until the visitor asks for it. And there are five moods to choose from. Lotus at dawn, sunrise, the river, a forest hermitage, and moonlight.',
        run: function (a) {
          clear(a);
          return show(a, 'home2', 'zoom').then(function () { return a.wait(1500); }).then(function () { return show(a, 'home4', 'zoom'); }).then(function () { return a.wait(1500); })
            .then(function () { return tap(a, 1086, 32); })
            .then(function () { return seq(a, ['surya', 'ganga', 'tapovan', 'chandra', 'lotus'].map(function (t) { return function () { return show(a, 'theme-' + t); }; }), 850); });
        } },
      { t: 'Practise with a guide', d: '22 asanas, each shown step by step by a moving teacher with a gentle voice.', ms: 19000,
        n: 'This is self practice, with twenty-two asanas to choose from. A teacher moves through every step on screen. The words are highlighted as you go, a soft voice explains what to do and when to breathe, and light music plays behind it. Each asana also says who should take care, or avoid it.',
        run: function (a) { clear(a); return show(a, 'asanas').then(function () { return go(a, 460, 230); }).then(function () { return a.wait(2200); }).then(function () { return show(a, 'clip:guide'); }).then(function () { return a.wait(13200); }); } },
      { t: 'Your teacher, your language', d: 'Five teachers to choose from, and voices in Hindi, Marathi, Tamil, Telugu and three kinds of English.', ms: 14000,
        n: 'Choose who guides you. Meera, Kavya or Anaya. Arjun or Rishi. Then choose the voice. Every step is recorded in Indian, British and American English, and in Hindi, Marathi, Tamil and Telugu. The words on screen change to that script too.',
        run: function (a) {
          clear(a); var y = { kavya: 319, anaya: 378, arjun: 437, rishi: 496 };
          return seq(a, ['kavya', 'anaya', 'arjun', 'rishi'].map(function (n) { return function () { return tap(a, 705, y[n]).then(function () { return show(a, 'who-' + n); }); }; }), 350)
            .then(function () { return tap(a, 273, 632); }).then(function () { return show(a, 'langs'); }).then(function () { return a.wait(800); })
            .then(function () { return seq(a, [['hi', 'हिन्दी'], ['mr', 'मराठी'], ['ta', 'தமிழ்'], ['te', 'తెలుగు']].map(function (l) { return function () { note(a, '<b>' + l[1] + '</b>', 'lang'); return show(a, l[0]); }; }), 900); });
        } },
      { t: 'Ask the AI yoga guide', d: 'Google Gemini answers in your own words and language, guided by the studio’s own notes.', ms: 12000,
        n: 'New on the site is an AI yoga guide, powered by Google Gemini. Ask in your own words, and in your own language. Here, someone with a stiff back asks for a short routine they can do in a chair, and the guide writes one for them. The studio’s own notes come first for fees and timings, and if the AI is busy, those notes still answer.',
        run: function (a) {
          clear(a);
          return show(a, 'ask1').then(function () { return tap(a, 900, 548); }).then(function () { return a.wait(700); }).then(function () { return show(a, 'ask2'); }).then(function () { return a.wait(1800); })
            .then(function () { return tap(a, 1114, 548); }).then(function () { return show(a, 'ask3'); }).then(function () { return go(a, 960, 330); }).then(function () { return a.wait(6200); });
        } },
      { t: 'Or just talk', d: 'Speak naturally. It waits for you to finish, understands Indian accents, and answers aloud.', ms: 13000,
        n: 'You can also just talk. The guide waits until you have really finished, and it is built to understand Indian accents. Say that your back hurts, and it answers aloud, with care. If it heard you wrong, one tap lets you correct it. It is for general guidance, and it sends you to a doctor when that is the right answer.',
        run: function (a) {
          clear(a); var orb = a.$('.sy-orb');
          return show(a, 'talk1').then(function () { orb.className = 'sy-orb on hear'; return a.wait(2200); })
            .then(function () { return show(a, 'talk3'); }).then(function () { return a.wait(2600); })
            .then(function () { return show(a, 'talk4'); }).then(function () { orb.className = 'sy-orb on speak'; return a.wait(6200); });
        } },
      { t: 'A practice built for you', d: 'Tell it your goal, your time and what to work around. The sequence changes at once.', ms: 8500,
        n: 'Short on time? Say what you need today, how many minutes you have, and what to work around. Choose knees, for example, and poses that press on the knees are left out at once. Then begin, with the guide, the voice and the music.',
        run: function (a) { clear(a); return show(a, 'builder1').then(function () { return a.wait(2200); }).then(function () { return tap(a, 175, 472); }).then(function () { return show(a, 'builder2'); }).then(function () { return go(a, 850, 480); }).then(function () { return a.wait(3200); }); } },
      { t: 'A 21-day journey', d: 'A short practice each day. Every finished day opens a petal.', ms: 8000,
        n: 'To build a habit, there is a 21-day journey. Each day brings a short practice and one quiet question to write about. Finish it, and another petal of the lotus opens. Everything stays private, on your own device.',
        run: function (a) { clear(a); return show(a, 'journey1').then(function () { return a.wait(2200); }).then(function () { return tap(a, 836, 533); }).then(function () { return show(a, 'journey2'); }).then(function () { return go(a, 330, 320); }).then(function () { return a.wait(2600); }); } },
      { t: 'Watch and breathe', d: 'Eight recorded asana videos, and a pranayama timer that breathes with you.', ms: 7000,
        n: 'Prefer to watch first? Eight short videos show an asana from start to finish. And a pranayama timer breathes with you, in four patterns.',
        run: function (a) { clear(a); return show(a, 'films', 'zoom').then(function () { return a.wait(2900); }).then(function () { return show(a, 'breath', 'zoom'); }).then(function () { return a.wait(3000); }); } },
      { t: 'Calm in three minutes', d: 'Guided meditation in English and Hindi, and a small practice for how you feel today.', ms: 11500,
        n: 'And if today is hard, just say how you feel. Stressed? It suggests a three minute reset. There are four guided meditations, with a soft voice and music, and ten wellbeing guides that also tell you when to see a doctor.',
        run: function (a) { clear(a); return show(a, 'feel').then(function () { return a.wait(1800); }).then(function () { return tap(a, 740, 229); }).then(function () { return show(a, 'meditate', 'zoom'); }).then(function () { return a.wait(4200); }).then(function () { return show(a, 'wellbeing'); }).then(function () { return a.wait(2600); }); } },
      { t: 'The story of yoga', d: 'An illustrated film in eleven scenes, narrated in English and Hindi.', ms: 12000,
        n: 'There is also a three minute illustrated film on the history of yoga, in eleven scenes, narrated in English and in Hindi. It begins with a small seal from the Indus valley, and travels through the Vedas and the Bhagavad Gita to the present day.',
        run: function (a) { clear(a); return show(a, 'clip:film').then(function () { return a.wait(11000); }); } },
      { t: 'Life at Saarthi', d: 'Real photos and videos from class, and what students say on Google.', ms: 9500,
        n: 'This is Life at Saarthi. No models and no stage lights, just real students, real classes, and short videos filmed in the room. And their own words, from the studio’s Google reviews.',
        run: function (a) { clear(a); return show(a, 'life', 'zoom').then(function () { return a.wait(2700); }).then(function () { return show(a, 'watch'); }).then(function () { return a.wait(2500); }).then(function () { return show(a, 'reviews'); }).then(function () { return a.wait(2700); }); } },
      { t: 'Book a free class', d: 'Clear timings, and booking that reaches the coaches directly.', ms: 7500,
        n: 'And when you are ready to join a class, the timings are clear, the next class is always shown, and booking a free first class takes less than a minute. It works on a phone, a tablet and a laptop.',
        run: function (a) { clear(a); return show(a, 'classes').then(function () { return go(a, 160, 220); }).then(function () { return a.wait(2400); }).then(function () { return go(a, 976, 32); }).then(function () { return a.wait(2600); }); } }
    ]
  };
  D.register('saarthi', scene);
})();
