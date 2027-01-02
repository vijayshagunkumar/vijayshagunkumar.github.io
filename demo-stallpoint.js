/* Stallpoint scene for the guided tour. Real screens of stallpoint.shagunlabs.com with its own invented sample company. */
(function () {
  'use strict';
  var D = window.__slDemo; if (!D) return;
  var A = '/assets/stallpoint-ov-', K = 1000 / 1270, V = '?v=2';
  var ALL = ['home', 'live', 'causes', 'act2', 'follow', 'dash', 'ticket', 'replay0', 'replay1', 'replay2', 'replay3', 'ask1', 'ask2', 'ask3', 'explain', 'graph', 'pat', 'pat2', 'route', 'whatif', 'act', 'com0', 'com1', 'com2', 'reports', 'conn', 'allow'];
  /* crossfade to a screen; positions below are in the page's own 1270 px coordinates */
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
  function run() { var l = Array.prototype.slice.call(arguments); return function (a) { return play(a, l); }; }

  D.register('stallpoint', {
    id: 'pv', music: 'tech', title: 'Stallpoint', host: 'stallpoint.shagunlabs.com', url: 'https://stallpoint.shagunlabs.com/', w: 1000, h: 598,
    outro: { recap: 'support incidents and Jira defects joined into one journey, an AI agent that shows its evidence, the right team first, the days a change would save, and a person who approves every comment', chips: ['One journey for each ticket', 'Neo4j graph', 'AI agent with evidence', 'Numbers checked by code', 'Right team first', 'What-if savings', 'A person approves', 'Works in Claude over MCP'] },
    init: function (app) {
      app.innerHTML = '<div class="sy-app" style="background:#f1f4f5"><div class="sy-st"></div><span class="sy-hot"></span></div>';
      ALL.forEach(function (n) { new Image().src = A + n + '.jpg' + V; });
    },
    steps: [
      { t: 'See where work gets stuck', d: 'Support works in ServiceNow, developers work in Jira. Stallpoint shows the whole path.', ms: 11000,
        n: 'This is Stallpoint. Support teams record a problem in one system, and developers fix it in another. When a ticket is late, nobody sees the whole path. Stallpoint does.',
        run: run(['show', 'home', 'zoom'], 6500, ['go', 1030, 200], 1400) },
      { t: 'The whole picture at a glance', d: 'Ten short views with live numbers, and one ticket as a moving graph.', ms: 9500,
        n: 'The dashboard opens with a living picture. Each circle is a team, a ticket or a person, and the bright dot shows one ticket on its way through eight teams. Below it are the four numbers that matter.',
        run: run(['show', 'live'], ['go', 838, 290], 3200, ['go', 900, 480], 3000) },
      { t: 'Start with what needs attention', d: 'Tickets that are stuck, came back, or have no defect number come first.', ms: 9500,
        n: 'The dashboard starts with the tickets that need attention. All the data here belongs to an invented company. This first ticket has been open for 34 days. Let us open it.',
        run: run(['show', 'dash'], 1500, ['go', 1190, 440], 3600, ['tap', 357, 444], 500) },
      { t: 'One ticket, one journey', d: 'Each row is a team. Stripes are waiting, solid blue is work.', ms: 11000,
        n: 'Each row is a team. Stripes mean the ticket was waiting, and solid blue means someone was working on it. Eight teams, nine handoffs, and 23 of the 34 days were spent waiting.',
        run: run(['show', 'ticket'], ['go', 463, 451], 3800, ['go', 1018, 532], 3600) },
      { t: 'Replay it', d: 'Watch the ticket move from team to team.', ms: 9000,
        n: 'Press Replay, and watch it travel. It goes to one team, then the next, comes back, and only then reaches the people who can fix it.',
        run: run(['show', 'ticket'], ['tap', 917, 246], ['show', 'replay0'], 900, ['show', 'replay1'], 1300, ['show', 'replay2'], 1500, ['show', 'replay3'], 1200) },
      { t: 'Ask the AI agent why', d: 'It chooses what to look up, step by step. It can only read.', ms: 11500,
        n: 'Now ask why it is delayed. An AI agent looks through the records step by step, and answers in plain words: the reason, the next step, and whom to ask first.',
        run: run(['show', 'ticket'], ['tap', 1165, 122], ['show', 'ask1'], 2800, ['show', 'ask2'], ['go', 720, 240], 3800) },
      { t: 'Evidence, not opinions', d: 'Code checks the numbers and quotes before an answer is shown.', ms: 10000,
        n: 'Open the evidence, and you see the exact comments behind the answer. Before anything is shown, code checks the numbers and the sources. If the checks fail, there is no answer.',
        run: run(['show', 'ask2'], ['tap', 469, 452], ['show', 'ask3'], ['go', 735, 404], 5200) },
      { t: 'Every chart explains itself', d: 'What it shows, what stands out and what to do. Read it or listen to it.', ms: 8000,
        n: 'Every chart can explain itself too. Read what stands out and what to do next, or let it speak.',
        run: run(['show', 'ticket'], ['tap', 807, 246], ['show', 'explain'], ['go', 1040, 408], 3800) },
      { t: 'A graph, not a list', d: 'Neo4j links tickets, teams, people and sprints.', ms: 9500,
        n: 'Behind it is a Neo4j graph. It links every ticket with its teams, people and sprints. The red rings mark the places where this ticket waited for about three days or more.',
        run: run(['show', 'graph'], 1500, ['go', 725, 368], 5000) },
      { t: 'Find the detours', d: 'Red lines are work that one development team passed to another.', ms: 9000,
        n: 'One ticket is a story. Forty tickets are a pattern. Here is how work moves between teams. Show only the detours, and you see where it goes in circles.',
        run: run(['show', 'pat'], 3200, ['tap', 437, 254], ['show', 'pat2'], ['go', 735, 370], 3000) },
      { t: 'The causes that come back', d: 'Which component breaks again and again, and who really fixes it.', ms: 8500,
        n: 'It also counts repeated causes. Here, one component caused eight incidents, and all eight went to the wrong team first.',
        run: run(['show', 'causes'], ['go', 1085, 255], 5200) },
      { t: 'Send it to the right team first', d: 'Based on who fixed similar problems before.', ms: 9500,
        n: 'For an open ticket, it suggests the right team. Customer Hub fixed all six earlier problems of this kind. All six went to another team first, and typically lost more than eight days.',
        run: run(['show', 'route'], ['go', 774, 384], 6200) },
      { t: 'Know what a change is worth', d: 'Past tickets are calculated again, as if you had worked differently.', ms: 8500,
        n: 'And before you ask anyone to change, see what it would save. In this sample, sending work to the right team first cuts a typical ticket from 15 days to 13.',
        run: run(['show', 'route'], ['tap', 598, 122], ['show', 'whatif'], ['go', 804, 368], 4600) },
      { t: 'Bring people together', d: 'Book a follow-up from the ticket, in Google Calendar or Outlook.', ms: 9000,
        n: 'Need to talk about it? Book a follow-up right from the ticket. The text is filled in, and with your calendar connected you see when you are free.',
        run: run(['show', 'act2'], ['tap', 907, 160], ['show', 'follow'], ['go', 560, 400], 2400, ['go', 716, 556], 1600) },
      { t: 'A person always approves', d: 'The agent drafts. Nothing reaches Jira until someone has read it.', ms: 10500,
        n: 'The agent never changes a ticket. It can write the first version of a comment. A person reads it, ticks the box, and only then can it be posted to Jira.',
        run: run(['show', 'act'], ['tap', 956, 276], ['show', 'com0'], ['tap', 623, 229], ['show', 'com1'], 2000, ['tap', 423, 544], ['show', 'com2'], ['go', 809, 617], 1800) },
      { t: 'Ask from Claude as well', d: 'An MCP server with read-only tools, open only after you press Allow.', ms: 9500,
        n: 'You can also ask about tickets from Claude, ChatGPT or V S Code, through a standard called M C P. You see what the tool can and cannot do, and nothing is shared until you press Allow.',
        run: run(['show', 'conn'], 1400, ['tap', 1205, 592], ['show', 'allow'], ['go', 620, 240], 2600, ['go', 478, 352], 1600) },
      { t: 'Ready for the review meeting', d: 'Reports, plus alerts by email, Slack or Microsoft Teams.', ms: 8000,
        n: 'Reports are ready for your next review meeting, and alerts can arrive by email, Slack or Microsoft Teams. Jira is connected live, and ServiceNow is coming soon.',
        run: run(['show', 'reports'], ['go', 330, 476], 4800) }
    ]
  });
})();
