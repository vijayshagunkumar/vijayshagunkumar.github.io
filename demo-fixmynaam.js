/* FixMyNaam scene for the "Watch Overview" player. Real screens of fixmynaam.shagunlabs.com with a made-up family. */
(function () {
  'use strict';
  var D = window.__slDemo; if (!D) return;
  var A = '/assets/fixmynaam-ov-', K = 1000 / 1180, V = '?v=2';
  var ALL = ['home', 'stat', 'limit0', 'goals', 'name', 'docs', 'plan', 'diff', 'steps', 'steps2', 'btn', 'letter', 'letterhi', 'pf', 'hi0', 'hi', 'class0', 'class1', 'ask', 'guides', 'why', 'trust'];
  /* crossfade to a screen; positions below are in the page's own 1180 px coordinates */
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

  D.register('fixmynaam', {
    id: 'fn', music: 'steps', title: 'FixMyNaam', host: 'fixmynaam.shagunlabs.com', url: 'https://fixmynaam.shagunlabs.com/', w: 1000, h: 598,
    outro: { recap: 'the right order of correction, the papers to carry, a warning before a limited change is used, a ready letter to the school and a class check for teachers, in English and Hindi', chips: ['Step-by-step plan', 'Word-by-word comparison', 'Aadhaar limit warnings', 'Letter in English and Hindi', 'PF, PAN and passport', 'Class check with Excel', 'Ask in English or Hindi', 'Nothing typed is sent'] },
    init: function (app) {
      app.innerHTML = '<div class="sy-app" style="background:#f4f7fa"><div class="sy-st"></div><span class="sy-hot"></span></div>';
      ALL.forEach(function (n) { new Image().src = A + n + '.jpg' + V; });
    },
    steps: [
      { t: 'One name, many spellings', d: 'When documents do not match, the order in which you correct them matters.', ms: 9500,
        n: 'This is Fix My Naam. In India, one name is often spelled differently on Aadhaar, school records and the birth certificate. This free planner tells you which one to correct first.',
        run: run(['show', 'home', 'zoom'], 6000, ['go', 167, 534], 1400) },
      { t: 'Why it matters', d: 'Dated figures with their sources, on the site’s evidence page.', ms: 11000,
        n: 'A mismatch can hold up real money and real plans. One point seven four crore provident fund claims were rejected in twenty twenty-four to twenty-five, for all reasons, and a name or date of birth that does not match is one of the common ones. And Aadhaar normally allows only two name changes in a lifetime.',
        run: run(['show', 'stat'], ['go', 909, 444], 4200, ['show', 'limit0'], ['go', 1083, 327], 3400) },
      { t: 'Choose what it is for', d: 'Seven goals, from CBSE registration to a PF claim. Each one has its own rules.', ms: 7500,
        n: 'Start with what you need. School registration, a passport, linking PAN, or a provident fund claim. The right order is different for each one. Here, a parent is preparing for Class 9 registration.',
        run: run(['show', 'goals'], 1500, ['tap', 235, 281], 1600, ['tap', 715, 622], 900) },
      { t: 'Copy what each document says', d: 'Only the name and date of birth. Never an Aadhaar or PAN number.', ms: 10500,
        n: 'Enter the correct name, then copy each document exactly as printed. The birth certificate is right. The school has shortened Ramesh to R. And Aadhaar has left it out completely.',
        run: run(['show', 'name'], ['go', 399, 401], 2200, ['show', 'docs'], ['go', 404, 301], 2300, ['go', 404, 443], 2200) },
      { t: 'Get the plan', d: 'The order comes first, then the nearest deadline.', ms: 7500,
        n: 'The plan opens with the order at a glance. First the school register, then Aadhaar, then the student I D. The nearest deadline is right below it.',
        run: run(['show', 'plan'], 1300, ['go', 420, 230], 4200) },
      { t: 'See every difference', d: 'Each wrong or missing word is marked, with the reason it matters.', ms: 9000,
        n: 'Every difference is marked word by word, with a plain reason. And because this parent has already used one Aadhaar change, the planner warns that the next one is the last.',
        run: run(['show', 'diff'], ['go', 462, 185], 2400, ['go', 434, 298], 1800, ['go', 420, 433], 2600) },
      { t: 'Know what to do and carry', d: 'Each step says why, what to do, what to take with you, and where the rule comes from.', ms: 9000,
        n: 'Each step explains why it comes now, what to do, and what to carry, with a link to its source. Print it, save it as a P D F, or share just the steps on WhatsApp.',
        run: run(['show', 'steps'], 3400, ['show', 'steps2'], ['go', 443, 439], 3400) },
      { t: 'The letter writes itself', d: 'A ready letter to the principal, in English or Hindi, filled in from the plan.', ms: 9000,
        n: 'One tap turns the plan into a letter to the school principal, already filled in. Choose English or Hindi, then copy it or print it.',
        run: run(['show', 'btn'], ['tap', 420, 423], ['show', 'letter'], 2300, ['tap', 233, 213], ['show', 'letterhi'], 3000) },
      { t: 'For working adults too', d: 'PF, PAN and passport each follow their own rules. PF also checks the bank account name.', ms: 7000,
        n: 'Adults get their own rules. For a provident fund claim, the planner also checks the name on the bank account, because a different name there can stop the payment.',
        run: run(['show', 'pf'], 2200, ['go', 420, 498], 3600) },
      { t: 'The whole site in Hindi', d: 'Not only the page text: every question, warning, step and answer.', ms: 6500,
        n: 'Everything also works in Hindi. Every question, every warning and every step.',
        run: run(['show', 'hi0'], 2800, ['show', 'hi'], 2800) },
      { t: 'Check a whole class', d: 'A school drops in an Excel list and gets a report. The file is not uploaded.', ms: 9500,
        n: 'Schools can check a whole class at once. Fill in the Excel template and drop it here. The serious differences come first, with a report to download and a note ready for each parent. The file never leaves the school’s computer.',
        run: run(['show', 'class0'], ['go', 590, 526], 2600, ['show', 'class1'], 1600, ['go', 948, 113], 3000) },
      { t: 'Ask in your own words', d: 'English, Hindi or Hinglish. The answers come from the site’s checked guides.', ms: 8500,
        n: 'Not sure where to start? Ask in English, Hindi or a mix of both. The assistant answers from the checked guides. And the guide library has a search of its own.',
        run: run(['show', 'ask'], 4200, ['show', 'guides'], ['go', 328, 287], 2600) },
      { t: 'Open about its sources', d: 'Fixed rules, not AI. Every figure and every step shows where it comes from.', ms: 9000,
        n: 'The plan comes from fixed rules, not AI, and every step shows its source. What you type stays on your own device. It is not a government website, and it says so. And it is free to use.',
        run: run(['show', 'why'], 3400, ['show', 'trust'], 4200) }
    ]
  });
})();
