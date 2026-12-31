/* TrainMyModel scene for the guided tour. Real screens of trainmymodel.shagunlabs.com with sample tickets and sample scores from a simulated model. */
(function () {
  'use strict';
  var D = window.__slDemo; if (!D) return;
  var A = '/assets/trainmymodel-ov-', K = 1000 / 1270, V = '?v=1', ALL = ["home0", "home1", "home2", "new", "examples", "model0", "model1", "model2", "train", "train1", "train2", "res0", "result", "result2", "use", "attention", "lora"];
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
  D.register('trainmymodel', {
    id: 'pv', music: 'tech', title: 'TrainMyModel', host: 'trainmymodel.shagunlabs.com', url: 'https://trainmymodel.shagunlabs.com/', w: 1000, h: 598,
    outro: {"recap": "a guided way to teach a small open AI model one job: your own examples, free training, the same hidden test before and after, and a model that runs on your own computer", "chips": ["No coding", "Your own examples", "Free GPU", "Test before and after", "Runs on your computer", "Code for your app", "Live model map", "Learn by playing"]},
    init: function (app) {
      app.innerHTML = '<div class="sy-app" style="background:#f7f6fa"><div class="sy-st"></div><span class="sy-hot"></span></div>';
      ALL.forEach(function (n) { new Image().src = A + n + '.jpg' + V; });
    },
    steps: [["Teach a small AI model your job", "Show it examples, train it for free, run it on your own computer.", "This is TrainMyModel. Big AI models know a little about everything. This site helps you teach a small one a single job, really well. It starts as a loose cloud, and takes shape as it sees your examples.", 12000, [["show", "home0"], 2600, ["tap", 956, 635], ["show", "home1"], 2600, ["tap", 1144, 635], ["show", "home2"], 2600]],
      ["Say what it should do", "One sentence, an Excel file, or the ready example.", "Begin with one sentence. For example: read a support ticket, and name the team that should handle it. You can also bring an Excel file, or open the ready example.", 9500, [["show", "new"], ["go", 360, 245], 3600, ["tap", 924, 502]]],
      ["Show it right answers", "A few hundred examples are plenty. Some are kept back for the test.", "Here are 489 made up tickets, each with the right team beside it. Thirty nine are locked away, and the model does not see them while it learns. They are the exam.", 10500, [["show", "examples"], 2600, ["go", 354, 363], 2400, ["go", 200, 720], 2400]],
      ["Connect your own computer", "Models run in Ollama, a free program. Questions stay with you.", "The models run on your own computer, with a free program called Ollama. So your questions and answers do not pass through our server. You connect it once.", 9000, [["show", "model0"], ["go", 700, 480], 2800, ["tap", 1108, 720], ["show", "model1"], 2200]],
      ["Test before training", "What can the model already do? This is the score to beat.", "Now the step most people skip. The untrained model takes the exam first. In this sample it gets 19 of 39 right. That is the score to beat.", 9500, [["show", "model1"], ["tap", 1108, 720], ["show", "model2"], ["go", 709, 587], 5000]],
      ["Train on a free GPU", "The notebook is written for you. Press Run.", "To train, the app writes a notebook with nothing to fill in. You run it on a free graphics card at Google Colab or Kaggle, and bring back one small model file.", 11000, [["show", "train"], ["go", 151, 571], 1800, ["tap", 1108, 720], ["show", "train1"], ["go", 541, 409], 2400, ["tap", 981, 527], ["show", "train2"], 1800]],
      ["See the proof", "The same hidden questions. Sample scores from a simulated model.", "Then the trained model takes the same exam. Orange squares are answers that training fixed. The scores in this tour are samples, to show you the page. Yours come from your own model.", 11500, [["show", "res0"], 1500, ["tap", 1108, 720], ["show", "result"], ["go", 685, 566], 6000]],
      ["What changed, and what broke", "Every answer, before and after.", "You see each answer that changed. The report also shows what training broke, and says in plain words whether the gain could just be luck.", 8500, [["show", "result2"], ["go", 700, 330], 6000]],
      ["Use it in your own app", "Copy the code. The model runs on your computer.", "Happy with it? Copy the code for Python or Node J S, and your own model works inside your own app.", 7500, [["show", "result"], ["tap", 257, 380], ["show", "use"], ["go", 1090, 448], 3000]],
      ["Learn how it works", "Six things to play with. No formulas.", "Curious what happens inside? Point at a word, and see which other words the model looks at. Or see why training is so cheap: it adds a thin new layer, and leaves the rest alone.", 10500, [["show", "attention"], ["go", 786, 503], 4200, ["show", "lora"], ["go", 560, 480], 3600]]].map(function (s) { return { t: s[0], d: s[1], n: s[2], ms: s[3], run: function (a) { return play(a, s[4]); } }; })
  });
})();
