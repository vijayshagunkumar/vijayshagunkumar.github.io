/* PromptCraft scene for the "Watch Overview" player. Real screens of promptcraft.shagunlabs.com with real AI answers and a made-up user. */
(function () {
  'use strict';
  var D = window.__slDemo; if (!D) return;
  var A = '/assets/promptcraft-ov-', K = 1000 / 1180, V = '?v=1';
  var ALL = ['home', 'lists', 'typed', 'prompt', 'score', 'blank', 'filled', 'refine', 'code0', 'load', 'code', 'ran', 'full', 'phone', 'river', 'signed', 'history', 'themes', 'midnight', 'langs', 'hindi', 'mail'];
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

  D.register('promptcraft', {
    id: 'pv', music: 'tech', title: 'PromptCraft', host: 'promptcraft.shagunlabs.com', url: 'https://promptcraft.shagunlabs.com/', w: 1000, h: 598,
    outro: { recap: 'a rough request turned into a structured prompt, a score with reasons, blanks instead of guesses, answers and web pages on the same screen, the best AI website for each request, and a private history', chips: ['Type, speak or pick from lists', 'Structured prompts', 'Score out of 50', 'One-tap Improve', 'Run web pages inside', 'Seven AI websites, ranked', 'Private Google history', 'Four languages'] },
    init: function (app) {
      app.innerHTML = '<div class="sy-app" style="background:#f3f5f9"><div class="sy-st"></div><span class="sy-hot"></span></div>';
      ALL.forEach(function (n) { new Image().src = A + n + '.jpg' + V; });
    },
    steps: [
      { t: 'Say it in plain words', d: 'A better request gives a better AI answer. PromptCraft writes that request for you.', ms: 10500,
        n: 'This is PromptCraft. Most weak AI answers start with a weak request. So here, you say what you want in plain words, and it writes the proper request, called a prompt, for you.',
        run: run(['show', 'home', 'zoom'], 6000, ['go', 284, 269], 1400) },
      { t: 'Type, speak or just pick', d: 'Voice input in four languages, or lists for the type, the reader and the style.', ms: 9500,
        n: 'You can type, speak, or simply pick from lists. No heavy typing. Here, someone needs to follow up with a client about a delayed payment.',
        run: run(['show', 'lists'], ['go', 162, 121], 3000, ['show', 'typed'], 1800, ['tap', 284, 492], 700) },
      { t: 'A structured prompt, ready', d: 'Role, goal, context, requirements and output format, next to the request.', ms: 9500,
        n: 'In a few seconds, that one line becomes a structured prompt, with a role, a goal, the context, the requirements and the output format. Your request stays right beside it.',
        run: run(['show', 'prompt'], ['go', 500, 330], 2600, ['go', 500, 560], 3400) },
      { t: 'A score that explains itself', d: 'Clarity, structure and context, out of 50, with tips you can apply in one tap.', ms: 9500,
        n: 'Every prompt is scored out of fifty. This one gets forty-seven. Open the details to see the reasons and the tips, and tap Improve to apply them.',
        run: run(['tap', 429, 242], ['show', 'score'], 1200, ['go', 600, 275], 2600, ['go', 766, 209], 1800) },
      { t: 'Blanks, not guesses', d: 'Anything it does not know stays as a blank. Tap it and fill it in.', ms: 8500,
        n: 'If a detail is missing, it leaves a clear blank instead of guessing. Tap the blank, type the detail, and the prompt is updated.',
        run: run(['show', 'prompt'], ['tap', 576, 470], ['show', 'blank'], 2000, ['tap', 762, 573], ['show', 'filled'], 2200) },
      { t: 'Refine without rewriting', d: 'Shorter, more detail, more formal, friendlier, simpler words or another language.', ms: 7500,
        n: 'Want it shorter, friendlier or more formal? One tap on Refine changes the whole prompt. There is nothing to rewrite.',
        run: run(['show', 'refine'], 1200, ['go', 699, 483], 1500, ['go', 699, 571], 2200) },
      { t: 'Get the answer right here', d: 'The answer appears below the prompt, with the name of the AI model that wrote it.', ms: 7500,
        n: 'Now use it. Tap Get the answer here, and the finished email appears on the same page. The app also tells you which AI model wrote it.',
        run: run(['show', 'prompt'], ['tap', 1011, 202], ['show', 'mail'], ['go', 390, 257], 3600) },
      { t: 'Ask for a web page', d: 'This pricing page for a sample yoga app came from one plain sentence.', ms: 9500,
        n: 'It can write code too. This request asks for a pricing page for a yoga app. While it works, you can see that the code is being generated. And then it is ready.',
        run: run(['show', 'code0'], 1800, ['tap', 1011, 202], ['show', 'load'], 2800, ['show', 'code'], 1800) },
      { t: 'Run it inside the app', d: 'Check it at phone, tablet and computer size. The preview is sealed off from your account.', ms: 10500,
        n: 'Tap Run, and the page opens inside the app. Go full screen, and check how it looks on a phone. Then copy the code or download the file. The preview is sealed, so it cannot touch your account.',
        run: run(['tap', 751, 320], ['show', 'ran'], 2000, ['tap', 853, 320], ['show', 'full'], 1700, ['tap', 994, 44], ['show', 'phone'], 2600) },
      { t: 'Or open the best AI website', d: 'Seven AI websites, ranked again for every request.', ms: 9500,
        n: 'Prefer another AI? For a picture of a river, the prompt covers the subject, the light and the style, and the AI websites that can make pictures come first. ChatGPT, Claude, Perplexity and Grok can open with your prompt already filled in.',
        run: run(['show', 'river'], ['go', 500, 330], 3200, ['go', 1011, 234], 4600) },
      { t: 'A history that is only yours', d: 'Optional Google sign-in. It asks for your name and email, nothing else.', ms: 8500,
        n: 'Sign in with Google, and your prompts are saved to your own private history, on any device. Without signing in, the app still works, and your prompts are not saved on the server.',
        run: run(['show', 'signed'], 1200, ['tap', 772, 28], ['show', 'history'], ['go', 500, 350], 4200) },
      { t: 'Your theme, your language', d: 'Five themes, and the whole app in English, Hindi, Telugu and Kannada.', ms: 9500,
        n: 'Choose from five colour themes, light or dark. And the whole app, with every prompt it writes, works in English, Hindi, Telugu and Kannada. It is free to use, with fair daily limits.',
        run: run(['show', 'themes'], ['tap', 1040, 340], ['show', 'midnight'], 2400, ['show', 'langs'], ['tap', 940, 164], ['show', 'hindi'], 3200) }
    ]
  });
})();
