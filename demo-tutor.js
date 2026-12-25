/* AI Tutor for Kids (Luna's Lane) scene for the "Watch Overview" player. Real screens of the app with a made-up family. */
(function () {
  'use strict';
  var D = window.__slDemo; if (!D) return;
  var A = '/assets/tutor-ov-', K = 1000 / 1280, V = '?v=1';
  var ALL = ['home', 'home2', 'hw1', 'hw2', 'hw3', 'hw4', 'hw5', 'hw6', 'ask0', 'ask1', 'ask3', 'show1', 'show2', 'show4', 'rain', 'read0', 'read1', 'quiz0', 'quiz1', 'pizza', 'kite', 'matra', 'draw1', 'draw2', 'draw3', 'worlds', 'ocean', 'space', 'wheel', 'voice', 'hindi', 'paper0', 'paper1', 'paper2', 'par', 'kids'];
  /* crossfade to a screen; positions below are in the app's own 1280 px coordinates */
  function show(a, n, mv) {
    var st = a.$('.sy-st'), old = a.$$('.sy-st .sy-im'), el = document.createElement('img'); el.alt = ''; el.src = A + n + '.jpg' + V;
    el.className = 'sy-im' + (mv ? ' ' + mv : ''); st.appendChild(el);
    if (a.instant) { old.forEach(function (x) { x.remove(); }); el.classList.add('on'); return Promise.resolve(); }
    void el.offsetWidth; el.classList.add('on');
    setTimeout(function () { old.forEach(function (x) { x.remove(); }); }, 650);
    return a.wait(520);
  }
  function hot(a, x, y) { var h = a.$('.sy-hot'); h.style.left = x * K + 'px'; h.style.top = y * K + 'px'; return h; }
  function tap(a, x, y) { return a.click(hot(a, x, y)); }
  function go(a, x, y) { return a.moveTo(hot(a, x, y)); }
  /* a list of small actions: ['show', name], ['tap', x, y], ['go', x, y] or a pause in ms */
  function play(a, list) { return list.reduce(function (p, s) { return p.then(function () { return typeof s === 'number' ? a.wait(s) : s[0] === 'show' ? show(a, s[1], s[2]) : s[0] === 'tap' ? tap(a, s[1], s[2]) : go(a, s[1], s[2]); }); }, Promise.resolve()); }
  function run() { var l = Array.prototype.slice.call(arguments); return function (a) { return play(a, l); }; }

  D.register('tutor', {
    id: 'tu', music: 'kids', title: 'AI Tutor for Kids', host: 'tutor.shagunlabs.com', url: 'https://tutor.shagunlabs.com/', w: 1000, h: 598,
    outro: { recap: 'homework taught step by step, questions answered in simple words, lessons with moving pictures, stories, quizzes, games and drawing, and new practice papers and progress for parents, in English and Hindi', chips: ['Homework from a photo or PDF', 'Ask by voice or typing', 'Lessons with moving pictures', 'Quizzes for Classes 1 to 8', 'Stories, games and drawing', 'Practice papers to print', 'Progress for parents', 'English, Hindi and Hinglish'] },
    init: function (app) {
      app.innerHTML = '<div class="sy-app" style="background:#e8f6fb"><div class="sy-st"></div><span class="sy-hot"></span></div>';
      ALL.forEach(function (n) { new Image().src = A + n + '.jpg' + V; });
    },
    steps: [
      { t: 'Welcome to Luna’s Lane', d: 'A street of places to learn, for children in Classes 1 to 8.', ms: 9000,
        n: 'This is AI Tutor for Kids. Children know it as Luna’s Lane, a little street where every house is something to learn. Luna Didi, their friendly teacher, waits on the terrace.',
        run: run(['show', 'home', 'zoom'], 5200, ['go', 640, 310], 1800) },
      { t: 'Three kites a day', d: 'Each finished task flies a kite. The family can add a task and promise a treat.', ms: 9000,
        n: 'Every day, three kites wait in the sky. Finish a task, and one flies up. The family can add a small job of their own, and promise a treat, like a trip to the park.',
        run: run(['show', 'home2'], 1200, ['go', 800, 270], 2600, ['go', 200, 520], 1700, ['go', 640, 620], 1200) },
      { t: 'Show Luna the homework', d: 'Photos or a PDF of up to 8 pages. The child picks the page to do first.', ms: 9500,
        n: 'Stuck on homework? Take a photo, or add a P D F, and tap a page. Luna does not hand over the answer. She teaches the idea first, one small step at a time, and can explain it another way.',
        run: run(['show', 'hw1'], 900, ['tap', 410, 469], ['show', 'hw2'], 1500, ['tap', 640, 603], ['show', 'hw3'], 1300, ['go', 577, 603], 2200) },
      { t: 'Then it is the child’s turn', d: 'Sums are solved column by column. The app works out sums by code, not by guessing.', ms: 9000,
        n: 'Then the child solves it. Column by column, with the carried number shown on top. If it goes wrong, there are three gentle tries before the answer.',
        run: run(['show', 'hw4'], 1300, ['show', 'hw5'], 1500, ['tap', 640, 679], ['show', 'hw6'], 3000) },
      { t: 'Ask Luna anything', d: 'By voice or typing. Facts that can change are looked up, and the source is shown.', ms: 10500,
        n: 'Children can ask anything, by talking or typing. Why is the sky blue? Luna answers in simple words, on a little moving stage. Facts such as capitals are looked up, and she shows where she checked.',
        run: run(['show', 'ask0'], 1000, ['tap', 956, 724], ['show', 'ask1'], 4200, ['show', 'ask3'], ['go', 640, 458], 2600) },
      { t: 'See it move', d: 'Six short lessons with moving pictures. Each one ends with something to try.', ms: 9000,
        n: 'Some ideas are easier to see. Cut a pizza to understand fractions, or follow a drop of water from the sea to the clouds. Then the child gets to touch the picture and try.',
        run: run(['show', 'show1'], 1300, ['show', 'show2'], 1300, ['show', 'show4'], 1900, ['show', 'rain'], 2900) },
      { t: 'Stories in two languages', d: 'Ten full stories with pages and pictures, five in English and five in Hindi.', ms: 7500,
        n: 'Story time has ten picture stories, in English and in Hindi. Luna can read aloud, or the child can tap a line to hear it.',
        run: run(['show', 'read0'], 1800, ['tap', 247, 274], ['show', 'read1'], 3600) },
      { t: 'Quizzes that give a clue', d: 'Ten subjects, and Maths by topic for each class. A miss brings a clue, not a red cross.', ms: 8500,
        n: 'Quizzes match the child’s class. Miss a question, and Luna gives a clue with a similar example. So a wrong answer becomes one more way to learn.',
        run: run(['show', 'quiz0'], 2200, ['show', 'quiz1'], 1400, ['go', 620, 635], 3200) },
      { t: 'Play that teaches', d: 'Seven games, from fractions in the pizza shop to Hindi matras on a train.', ms: 7500,
        n: 'Games practise the same skills. Share a pizza for fractions, catch the kite with the right answer, or finish a Hindi word on the matra train.',
        run: run(['show', 'pizza'], 2100, ['show', 'kite'], 1900, ['show', 'matra'], 2200) },
      { t: 'Draw together', d: 'Luna draws one step, the child copies it, and the app checks the match.', ms: 8500,
        n: 'In the drawing room, Luna draws a little, and the child draws the same. The app checks each step before moving on. And at the end, there is a whole fish to colour.',
        run: run(['show', 'draw1'], 2000, ['show', 'draw2'], 2400, ['show', 'draw3'], 3300) },
      { t: 'Make it their own', d: 'Eight worlds, seven ways to arrange the street, a choice of voices, and Hindi or Hinglish.', ms: 10500,
        n: 'Each child can make it their own. Swim under the sea, fly to outer space, or put the houses on a big wheel. Choose who speaks and how fast, or switch the whole app to Hindi.',
        run: run(['show', 'worlds'], 900, ['tap', 517, 330], ['show', 'ocean'], 1700, ['show', 'space'], 1500, ['show', 'wheel'], 1500, ['show', 'voice'], 1500, ['show', 'hindi'], 1600) },
      { t: 'New practice papers', d: 'Add a school paper, and get a new one in the same format, ready to print.', ms: 9500,
        n: 'For parents, there is something special. Add a school question paper, and Luna writes a new one in the same format, with fresh questions, ready to print. The answers stay behind the parent’s PIN.',
        run: run(['show', 'paper0'], 1000, ['tap', 465, 434], ['show', 'paper1'], 2200, ['show', 'paper2'], 3600) },
      { t: 'Parents see what to practise', d: 'Progress by subject, and separate profiles for each child. It is saved on the family’s own device.', ms: 9000,
        n: 'The progress page shows the week, each subject, and what to practise next. Every child has a separate profile. And progress stays on the family’s own device.',
        run: run(['show', 'par'], 1200, ['go', 960, 270], 2700, ['show', 'kids'], 3000) }
    ]
  });
})();
