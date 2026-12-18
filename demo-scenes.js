/* Scenes for the "Watch Overview" player. All data below is sample data. */
(function () {
  'use strict';
  var D = window.__slDemo; if (!D) return;
  var el = D.el;

  /* =====================================================================
     JOB RADAR
     ===================================================================== */
  /* match, title, company, initial, colour, source, location, mode, salary, salary tag, experience, rating, target, track */
  var JOBS = [
    [96, 'Vice President, Product Management', 'Northwind Labs', 'N', '#2457d6', 'LinkedIn · Today', 'San Francisco, CA', 'Hybrid', '₹47L + var', 'Posted', '12–17 yrs', '4.2', 1, 'P', 'Strong fit on product leadership and platform scope.'],
    [91, 'Director of Product, AI Platform', 'Helio Systems', 'H', '#0f9d8a', 'Company careers · 2d ago', 'Mumbai, Maharashtra', 'Remote', '~ ₹65–115 LPA', 'Est.', '15+ yrs', '', 1, 'P', 'AI platform roadmap matches your GenAI product work.'],
    [88, 'Head of Enterprise Platforms', 'Cobalt Cloud', 'C', '#e0662b', 'Naukri · Yesterday', 'Bengaluru, Karnataka', 'Hybrid', '₹58–82 LPA', 'Researched', '12–17 yrs', '3.9', 0, 'E', 'Enterprise platforms at your level, hybrid in Bengaluru.'],
    [84, 'Senior Director, Product Strategy', 'Meridian Pay', 'M', '#b8860b', 'Indeed · 3d ago', 'Pune', 'Office', '₹52L', 'Posted', '', '', 0, 'P', 'Product strategy role at your seniority. Office-based.'],
    [79, 'Director, ERP Transformation', 'Atlas Retail', 'A', '#3b6ea5', 'LinkedIn · 4d ago', 'Gurugram, Haryana', 'Hybrid', '~ ₹50–90 LPA', 'Est.', '', '', 1, 'R', 'Your ERP and finance transformation background fits.'],
    [72, 'Group Product Manager, Growth', 'Brightpath', 'B', '#c2397d', 'Naukri · 5d ago', 'Hyderabad', 'Remote', '~ ₹40–75 LPA', 'Est.', '10+ yrs', '', 0, 'P', 'Growth role, a level below you. Worth a look.']
  ];
  function ringSvg(n) {
    var c = 2 * Math.PI * 16, cls = n >= 80 ? 'hi' : n >= 60 ? 'md' : 'lo';
    return '<span class="jr-ring ' + cls + '"><svg viewBox="0 0 40 40" width="34" height="34"><circle class="rt" cx="20" cy="20" r="16"/><circle class="rg" cx="20" cy="20" r="16" stroke-dasharray="' + (c * n / 100).toFixed(1) + ' ' + c.toFixed(1) + '" transform="rotate(-90 20 20)"/></svg><b>' + n + '</b></span>';
  }
  function jrRow(j, i) {
    return '<div class="jr-r" data-row="' + i + '" data-t="' + j[13] + '">' +
      '<div class="c-m">' + ringSvg(j[0]) + '</div>' +
      '<div class="c-r"><div class="r-t">' + j[1] + '</div><div class="r-s"><i class="lg" style="background:' + j[4] + '">' + j[3] + '</i><b>' + j[2] + '</b>' + (j[12] ? '<u>Target</u>' : '') + '<span>' + j[5] + '</span></div></div>' +
      '<div class="c-l"><div>' + j[6] + '</div><em class="m-' + j[7] + '">' + j[7] + '</em></div>' +
      '<div class="c-s"><div><b>' + j[8] + '</b><s class="t-' + j[9].toLowerCase().replace('.', '') + '">' + j[9] + '</s></div><span>' + (j[10] || '') + '</span></div>' +
      '<div class="c-v"><span class="rv' + (j[11] ? ' has' : '') + '" data-k="rv' + i + '">' + (j[11] ? '<i>★</i>' + j[11] + ' Reviews' : '▦ Company') + '</span></div>' +
      '<div class="c-a"><button class="ap" data-k="apply' + i + '">Apply ↗</button><i class="st" data-k="star' + i + '">☆</i><i class="mo" data-k="more' + i + '">•••</i></div>' +
      '<div class="d4">' + (i === 0 ? '<span class="nw"><i>PS</i>Priya Shah works here · via Rahul Mehta<u>in</u></span>' : '') + '<span class="w"><i>💡</i>' + j[14] + '</span><b class="tr">Tailored Resume</b><b class="tc">Cover Letter</b><b class="tr">Interview Prep</b><b class="dt">Details ▾</b></div></div>';
  }
  var jrScene = {
    id: 'jr', music: 'career', title: 'Job Radar', host: 'jobradar.shagunlabs.com', url: 'https://jobradar.shagunlabs.com/', w: 1000, h: 600,
    outro: { recap: 'live career feeds, a match score for every opening, salary and a 360° company view, tailored resumes and cover letters, an interview prep coach for every job, a voice resume studio and a job assistant you can talk to', chips: ['Live career feeds', 'Match score on every job', 'Salary and CTC', '360° company view', 'Tailored resume and cover letter', 'Interview prep coach', 'Voice resume studio', 'Voice job assistant'] },
    init: function (app) {
      app.innerHTML =
        '<div class="jr-auth" data-k="auth">' +
          '<aside class="jr-sl"><img class="on" src="/assets/jr-login-1.jpg" alt="" width="560" height="560"><img src="/assets/jr-login-2.jpg" alt="" width="560" height="560"><div class="jr-dots"><i class="on"></i><i></i></div></aside>' +
          '<main><div class="jr-ah"><div class="jr-brand"><i>◎</i>Job Radar</div><p>Smarter matches for senior roles, powered by AI.</p></div><div class="jr-card" data-k="emailcard"><div class="jr-tabs"><b class="on">Sign in</b><b>Create account</b></div><h2>Welcome back</h2><p>Enter your email and we will send you a 6-digit code.</p>' +
          '<div class="jr-oa"><span><i class="g">G</i>Continue with Google</span><span><i class="ms"><u></u><u></u><u></u><u></u></i>Continue with Microsoft</span><span><i class="li">in</i>Continue with LinkedIn</span><div class="or"><span>or continue with an email code</span></div></div>' +
          '<label>Email</label><div class="jr-in" data-k="email"></div><button class="jr-go" data-k="send">Send me a code</button><small>No passwords. Sign in with Google, Microsoft, LinkedIn or a one-time email code.</small></div>' +
          '<div class="jr-card" data-k="codecard" hidden><div class="jr-mail">✉</div><h2>Check your email</h2><p>We sent a 6-digit code to <b>you@example.com</b>. It expires in 10 minutes.</p><div class="jr-otp">' +
          '<i></i><i></i><i></i><i></i><i></i><i></i></div><button class="jr-go" data-k="verify">Verify and continue</button></div></main></div>' +
        '<div class="jr-onb" data-k="onb" hidden><div class="onb-h"><div class="jr-brand sm"><i>◎</i>Job Radar</div><span>Set-up · step <b data-k="ostep">1</b> of 2</span></div><div class="onb-b">' +
          '<div data-k="o1"><h1>Let’s build your radar</h1><p>Upload your resume. Job Radar reads it to find your career tracks, skills and seniority, so the openings fit you.</p>' +
          '<div class="drop" data-k="drop"><i>⇪</i><b>Drop your resume here</b><span>PDF or Word, or choose a file</span></div>' +
          '<div class="ofile" data-k="file" hidden><i>PDF</i><div><b>Resume.pdf</b><small data-k="fst">Reading your resume…</small><em><u data-k="fbar"></u></em></div></div>' +
          '<div class="found" data-k="found"><h4>What we found</h4><div class="fr"><span>Seniority</span><b>VP / Director level · 18 years</b></div><div class="fr"><span>Core skills</span><b><s>Product strategy</s><s>Enterprise platforms</s><s>ERP</s><s>Roadmaps</s><s>Stakeholders</s></b></div><div class="fr"><span>Suggested tracks</span><b><s>Product Leadership</s><s>Enterprise Platforms</s><s>ERP Transformation</s></b></div></div>' +
          '<button class="jr-go ob" data-k="ocont" disabled>Continue</button></div>' +
          '<div data-k="o2" hidden><h1>Confirm your tracks and preferences</h1><p>Switch tracks on or off, then tell us where you want to work. You can change all of this later.</p>' +
          '<h4>Career tracks</h4><div class="otr"><span class="t on">Product Leadership</span><span class="t on">Enterprise Platforms</span><span class="t" data-k="tr3">ERP Transformation</span></div>' +
          '<h4>Preferred locations</h4><div class="otr"><span class="t on">Mumbai</span><span class="t on">Bengaluru</span><span class="t" data-k="loc3">Remote</span></div>' +
          '<h4>Seniority</h4><div class="otr"><span class="t">Director</span><span class="t on">VP</span><span class="t">Head</span></div>' +
          '<button class="jr-go ob" data-k="obuild">Build my radar</button></div></div></div>' +
        '<div class="jr-app" data-k="app" data-th="night" hidden>' +
          '<header><div class="jr-brand sm"><i>◎</i>Job Radar</div><nav><a class="on" data-k="navhome">Home</a><a data-k="navtracker">Tracker</a><a>History</a><a>Insights</a><a>Profile</a></nav><span class="av me">VK</span></header>' +
          '<section class="jr-home" data-k="home">' +
            '<div class="jr-hero" data-k="hero"><div><small>Good evening, Vijay</small><h1>The right role is looking for someone like you.</h1><p>Fresh openings from the last 7 days, scored against your resume.</p><div class="hb"><b data-k="herobtn">✦ See My Best Match</b><b class="alt" data-k="vrbtn">🎙 Voice Resume</b><b class="alt">⚙ Search Strategy</b><b class="alt" data-k="addcobtn">＋ Target Company</b></div></div><div class="hk5"><img src="/assets/jr-hero-photo.jpg?v=2" alt="" width="104" height="104"><div class="hk"><div><b data-k="hk1">0</b><span>Fresh Openings</span></div><div><b data-k="hk2">0</b><span>Strong Matches</span></div><div><b data-k="hk3">0%</b><span>Average Fit</span></div></div></div></div>' +
            '<div class="jr-tick"><i></i><b>Market Pulse</b><span>JOB MARKET NEWS</span><em>Sample headline: AI product roles keep growing across India’s tech hubs</em><s>‹ ›</s></div>' +
            '<div data-k="note"></div>' +
            '<div class="jr-tb1"><div class="jr-seg"><b class="on" data-k="tAll">All <s>38</s></b><b data-k="tApply">Apply <s>20</s></b><b>Worth a Look <s>12</s></b><b>Saved <s data-k="savedn">0</s></b><b>Skipped <s>0</s></b></div><em></em><b class="jr-rf" data-k="refresh"><i>⟳</i><span data-k="rflbl">Refresh</span></b></div>' +
            '<div class="jr-bar"><div class="jr-q">Search   ( / )</div><div class="jr-sel">All Platforms</div><div class="jr-sel">Best Match</div><em></em><div class="jr-x">Share</div><div class="jr-x">Export Excel</div></div>' +
            '<div class="jr-pills"><b class="on" data-k="p0">All Tracks (38)</b><b data-k="p1">Product Leadership (27)</b><b>Enterprise Platforms (13)</b><b>ERP Transformation (6)</b><span data-k="cnt">38 openings</span></div>' +
            '<div class="jr-th"><span>Match</span><span>Role &amp; Company</span><span>Location</span><span>Salary / CTC</span><span>Company</span><span></span></div>' +
            '<div class="jr-rows" data-k="rows">' + JOBS.map(jrRow).join('') + '</div>' +
          '</section>' +
          '<section class="jr-tracker" data-k="tracker" hidden><h1>Application Tracker</h1><p>Saved roles and applications in one place.</p><div class="jr-tt"><b class="on">Saved (<span data-k="tsaved">0</span>)</b><b>Applied (0)</b><b>Dismissed (0)</b></div><div data-k="tlist"></div></section>' +
          '<aside class="jr-pn" data-k="panel"><div class="pn-h"><span>‹ ›  1 of 6</span><span>✕</span></div><div class="pn-top">' + ringSvg(96) + '<div><h2>Vice President, Product Management</h2><p><b>Northwind Labs</b> · San Francisco, CA · Hybrid</p></div></div>' +
            '<div class="pn-acts"><span class="pn-ap" data-k="pnapply">Open listing ↗</span><span data-k="pnsave">☆ Save</span><span>✓ Applied</span><span>Not interested</span></div>' +
            '<div class="pn-sc" data-k="pnbody">' +
            '<h3>Why it fits</h3><p>Senior product leadership across enterprise platforms matches the scope, seniority and domain of this role.</p>' +
            '<h3>Score breakdown</h3><div class="fit"><div><span>Seniority</span><i><u style="width:95%"></u></i><b>95</b></div><div><span>Expertise</span><i><u style="width:92%"></u></i><b>92</b></div><div><span>Domain</span><i><u style="width:88%"></u></i><b>88</b></div><div><span>Skills</span><i><u style="width:90%"></u></i><b>90</b></div><div><span>Leadership</span><i><u style="width:94%"></u></i><b>94</b></div><div><span>Location</span><i><u style="width:100%"></u></i><b>100</b></div></div>' +
            '<h3>Pay &amp; company</h3><div class="payb"><b>₹47L + var</b><s class="t-posted">Posted</s></div><div class="chips"><span>★ 4.2 Reviews</span><span>▣ Life at Northwind Labs</span><span>▦ About the Company</span></div>' +
            '<h3>Reach out</h3><p class="mu">A short, polite message to a real person gets more replies than a blind application.</p><div class="chips"><span>Recruiters ↗</span><span>Product Leaders ↗</span><span>My 1st-Degree Connections ↗</span></div><div class="msg" data-k="msg">Hi, I’m Vijay Kumar, Senior Advisor, Product Management. I noticed the VP, Product Management opening at Northwind Labs. I have 22 years of experience in product leadership and enterprise platforms, and I believe my background is a strong fit. Could you tell me how the process works?</div>' +
            '<h3>Application Toolkit</h3><p class="mu">Build a resume, cover letter, or 15-minute interview prep from your profile for this job.</p><div class="tk"><button data-k="tkats">Generate ATS Resume</button><button>Generate Executive Resume</button><button>Generate Tailored Cover Letter</button><button>Generate Full Package</button><button>Prepare for Interview (15 min)</button></div>' +
            '</div></aside>' +
          '<div class="jr-tkov" data-k="tkov"><div class="jr-tkm"><div class="tkh"><b>Application Toolkit</b><span>Northwind Labs · VP, Product Management</span></div>' +
            '<div class="jr-tabs2"><b class="on" data-k="tabRes">Resume</b><b data-k="tabCov">Cover Letter</b><b>Match Report</b></div>' +
            '<div class="tkb"><ul class="tkl" data-k="tkl"><li data-k="l1"><i></i>Reading your profile</li><li data-k="l2"><i></i>Matching it to this job</li><li data-k="l3"><i></i>Checking nothing is invented</li></ul>' +
            '<div class="tkp" data-k="tkp"><div class="tp-h"></div><div class="tp-s w60"></div><div class="tp-s"></div><div class="tp-s w80"></div><div class="tp-t"></div><div class="tp-s"></div><div class="tp-s w70"></div><div class="tp-s w50"></div></div></div>' +
            '<div class="tkb tkcv" data-k="tkcv" hidden><ul class="tkl"><li data-k="c1"><i></i>Reading the job description</li><li data-k="c2"><i></i>Matching it to your experience</li><li data-k="c3"><i></i>Writing in a professional tone</li><li data-k="c4"><i></i>Checking nothing is invented</li></ul><div class="tkp lt" data-k="letter"><pre class="ltx" data-k="ltx"></pre></div></div>' +
            '<div class="tkq" data-k="tkq"><span>✓ Every line comes from your resume</span><span>✓ Job keywords covered</span><span>✓ No gaps or placeholders</span></div>' +
            '<div class="tkf"><span class="tkd" data-k="tkdl">Download</span></div></div></div>' +
          '<aside class="jr-co" data-k="codr"><div class="pn-h"><span><b>Northwind Labs</b> · Company Intelligence</span><span>✕</span></div><div class="co-t"><b class="on" data-k="cotRev">Reviews</b><b data-k="cotLife">Life Here</b></div>' +
            '<div class="co-b" data-k="coRev"><div class="cbx"><h3>Employee reviews</h3><div class="rate"><b>4.2</b><i>★★★★☆</i><span>AmbitionBox 1.2k · Glassdoor 3.9 · Indeed 4.1 · LinkedIn 4.0</span></div><div class="pcx ok"><b>Top 3 things people like</b><span>Smart, supportive colleagues <u>AmbitionBox ↗</u> · Strong pay and benefits <u>Indeed ↗</u> · Real ownership of work <u>Glassdoor ↗</u></span></div><div class="pcx bad"><b>Top 3 complaints</b><span>Long hours around launches <u>Glassdoor ↗</u> · Slow promotion cycles <u>AmbitionBox ↗</u> · Frequent reorganisations <u>Indeed ↗</u></span></div><small>Short paraphrased points, each linked to the review page it came from.</small></div><div class="chips"><span>AmbitionBox ↗</span><span>Glassdoor ↗</span><span>Indeed ↗</span><span>LinkedIn ↗</span></div></div>' +
            '<div class="co-b" data-k="coLife" hidden><div class="cbx"><h3>Life at Northwind Labs</h3><div class="gal"><i style="background:linear-gradient(135deg,#3b5bdb,#8fa8ff)">Office</i><i style="background:linear-gradient(135deg,#0f9d8a,#7fd6c8)">Team</i><i style="background:linear-gradient(135deg,#e0662b,#f6b48f)">Events</i><i style="background:linear-gradient(135deg,#7c4dff,#c1a8ff)">Campus</i><i style="background:linear-gradient(135deg,#d6336c,#f5a3bf)">Lounge</i></div><small>Top 5 photos from Wikimedia Commons and the company’s own site, with licence shown. “Show all photos” opens the rest.</small></div><div class="chips"><span>Google Images ↗</span><span>Bing Images ↗</span><span>LinkedIn life page ↗</span></div></div></aside>' +
          '<div class="jr-tkov" data-k="vrov"><div class="jr-tkm"><div class="tkh"><b>Voice Resume</b><span>A 2-minute spoken introduction built only from your own profile.</span></div>' +
            '<div class="vr-s" data-k="vrs"></div><div class="vr-c" data-k="vrc">0 words · about 0:00</div><div class="vr-b"><span data-k="vrlisten">▶ Listen</span><span class="rec" data-k="vrrec">● Record my voice</span></div><div class="vr-w" data-k="vrw" hidden><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="vr-t" data-k="vrt">Stays on your device. Never uploaded.</div></div></div>' +
          '<div class="jr-tkov" data-k="acov"><div class="jr-tkm"><div class="tkh"><b>Add a Target Company</b><span>Paste the official website. We check it is real and look for a public job board.</span></div>' +
            '<div class="ac-f"><div class="ac-i" data-k="acn"><span class="ph">Company name</span></div><div class="ac-i" data-k="acu"><span class="ph">Official website</span></div><b class="chk" data-k="acchk">Check website</b></div><div class="ac-ok" data-k="acok" hidden><b>✓ Real website found</b><span>Zerodha – Home · zerodha.com</span><span>Job board detected with 7 open positions. Openings will be read live every day.</span></div><b class="chk add" data-k="acadd" hidden>Add to my companies</b></div></div>' +
          '<div class="jr-tkov" data-k="thov"><div class="jr-tkm sm"><div class="tkh"><b>Appearance</b><span>Choose a colour theme. It is saved on this device.</span></div><div class="th-g" data-k="thg"><i class="on" data-t="aurora" style="--c:#3b5bdb"><u></u>Aurora</i><i data-t="sunrise" style="--c:#d9622b"><u></u>Sunrise</i><i data-t="emerald" style="--c:#0f9d74" data-k="th-em"><u></u>Emerald</i><i data-t="rose" style="--c:#d6336c"><u></u>Rose</i><i data-t="ocean" style="--c:#0b7fab"><u></u>Ocean</i><i data-t="lavender" style="--c:#7c5cd6"><u></u>Lavender</i></div></div></div>' +
          '<div class="jr-cw"><div class="jr-cwp" data-k="cwp"><div class="cwh"><b>Job Assistant</b><span>⚙</span><span data-k="cwspk">🔊</span><span>✕</span></div><div class="cwl" data-k="cwl"><div class="m a">Hi Vijay. Ask me about your 38 openings or any company in them. Tap the mic to speak.</div></div><div class="cwi"><span data-k="cwin" class="ph">Ask about your jobs or companies</span><b class="mic" data-k="cwmic">🎙</b></div></div><b class="fab" data-k="cwfab">💬 Ask AI</b></div>' +
          '<div class="jr-toast" data-k="toast"></div>' +
        '</div>';
      /* typed email lives in a div, set once */
    },
    steps: [
      { t: 'Sign in with no password', d: 'Use Google, Microsoft, LinkedIn or a one-time email code. Your account stays yours.', ms: 9500,
        n: "Welcome to Job Radar! Signing in is super simple. No passwords. Just use Google, Microsoft, LinkedIn, or a one-time email code, and you're in!",
        run: function (a) {
          var D2 = a;
          return D2.wait(500).then(function () { return D2.click('[data-k=email]'); })
            .then(function () { return D2.type('[data-k=email]', 'you@example.com', 55); })
            .then(function () { return D2.click('[data-k=send]'); })
            .then(function () { a.$('[data-k=emailcard]').hidden = true; a.$('[data-k=codecard]').hidden = false; return D2.wait(500); })
            .then(function () {
              var boxes = a.$$('.jr-otp i'), code = '482917', p = Promise.resolve();
              boxes.forEach(function (b, i) { p = p.then(function () { b.textContent = code[i]; b.classList.add('f'); return D2.wait(170); }); });
              return p;
            })
            .then(function () { return D2.click('[data-k=verify]'); })
            .then(function () { a.$('[data-k=auth]').hidden = true; a.$('[data-k=onb]').hidden = false; return D2.wait(300); });
        } },
      { t: 'Upload your resume', d: 'Job Radar reads it to find your seniority, skills and career tracks. Your file is used only to build your profile.', ms: 10500,
        n: "First, upload your resume. Job Radar reads it, and instantly figures out your seniority, your skills, and the career tracks that suit you. Pretty neat, right?",
        run: function (a) {
          return a.wait(500).then(function () { return a.moveTo('[data-k=drop]'); }).then(function () { return a.wait(500); })
            .then(function () { return a.click('[data-k=drop]'); }).then(function () {
              a.$('[data-k=drop]').hidden = true; a.$('[data-k=file]').hidden = false;
              var bar = a.$('[data-k=fbar]'); void bar.offsetWidth; bar.style.width = '100%'; return a.wait(2000);
            }).then(function () { a.$('[data-k=fst]').textContent = 'Resume read · profile built'; a.$('[data-k=found]').classList.add('show'); return a.wait(1800); })
            .then(function () { a.$('[data-k=ocont]').disabled = false; return a.click('[data-k=ocont]'); })
            .then(function () { a.$('[data-k=o1]').hidden = true; a.$('[data-k=o2]').hidden = false; a.$('[data-k=ostep]').textContent = '2'; return a.wait(400); });
        } },
      { t: 'Confirm your tracks and preferences', d: 'Switch career tracks and locations on or off. The radar is built around your choices.', ms: 8500,
        n: "Now confirm your tracks, and where you'd like to work. Switch things on or off, then hit Build my radar!",
        run: function (a) {
          return a.wait(500).then(function () { return a.click('[data-k=tr3]'); }).then(function () { a.$('[data-k=tr3]').classList.add('on'); return a.wait(500); })
            .then(function () { return a.click('[data-k=loc3]'); }).then(function () { a.$('[data-k=loc3]').classList.add('on'); return a.wait(600); })
            .then(function () { return a.click('[data-k=obuild]'); }).then(function () { a.$('[data-k=onb]').hidden = true; a.$('[data-k=app]').hidden = false; return a.wait(400); });
        } },
      { t: 'Your daily radar', d: 'A warm welcome, and only openings from the last 7 days, scored against your resume.', ms: 9500,
        n: "And here it is, your daily radar! A friendly note on top, because you're talented and we'll do the searching. Only openings from the last seven days are shown, so nothing is stale, and each one is scored against your resume.",
        run: function (a) {
          return a.wait(300).then(function () {
            return Promise.all([a.count('[data-k=hk1]', 38, 900), a.count('[data-k=hk2]', 14, 900), a.count('[data-k=hk3]', 66, 900, function (v) { return v + '%'; })]);
          }).then(function () { return a.moveTo('[data-k=hk2]'); }).then(function () { return a.wait(900); })
            .then(function () { return a.moveTo('[data-k=rows] .jr-r:nth-child(2)'); }).then(function () { return a.wait(700); });
        } },
      { t: 'Salary or CTC on every row', d: 'A posted figure is tagged Posted. When none is listed, you get a researched or approximate CTC, clearly tagged.', ms: 11500,
        n: "Every opening shows its salary or CTC! If the listing posts a figure, it's tagged Posted. If not, Job Radar researches sites like AmbitionBox, or gives an approximate CTC based on the company and role, clearly tagged as an estimate. So you always know what's real!",
        run: function (a) {
          return a.wait(300).then(function () { return a.moveTo('[data-k=rows] .jr-r:nth-child(1) .c-s'); }).then(function () { return a.wait(1500); })
            .then(function () { return a.moveTo('[data-k=rows] .jr-r:nth-child(2) .c-s'); }).then(function () { return a.wait(1800); })
            .then(function () { return a.moveTo('[data-k=rows] .jr-r:nth-child(3) .c-s'); }).then(function () { return a.wait(1500); });
        } },
      { t: 'A 360° view of the company', d: 'Ratings from four review sites, the top 3 likes and top 3 complaints with sources, and the top 5 photos of life there.', ms: 14000,
        n: "Curious about the company? Open it and see ratings from AmbitionBox, Glassdoor, Indeed and LinkedIn, the top three things people like, and the top three complaints, each linked to its source. Then peek at life at the company with the top five photos. Want more? One click opens everything. You never have to leave the app!",
        run: function (a) {
          return a.click('[data-k=rv0]').then(function () { a.$('[data-k=codr]').classList.add('open'); return a.wait(1200); })
            .then(function () { return a.moveTo('.jr-co .rate'); }).then(function () { return a.wait(2200); })
            .then(function () { return a.click('[data-k=cotLife]'); }).then(function () {
              a.$('[data-k=cotRev]').classList.remove('on'); a.$('[data-k=cotLife]').classList.add('on'); a.$('[data-k=coRev]').hidden = true; a.$('[data-k=coLife]').hidden = false; return a.wait(900);
            }).then(function () { return a.moveTo('.jr-co .gal'); }).then(function () { return a.wait(2200); })
            .then(function () { a.$('[data-k=codr]').classList.remove('open'); return a.wait(500); });
        } },
      { t: 'Refresh, and learn while you wait', d: 'Refresh searches company boards now, and Naukri in your own Chrome with the free helper. While it works you see job-market news, skills in demand and free courses.', ms: 14500,
        n: "Press Refresh, and Job Radar searches company job boards right away, and Naukri in your own Chrome, through a free helper extension. And instead of a spinning wheel, you get job market news, the skills your matches ask for most, and free courses. Then the new jobs are ready!",
        run: function (a) {
          var note = a.$('[data-k=note]');
          var slide = function (kind, ic, label, title, meta) { return '<div class="jr-wt"><div class="wh"><i class="sp"></i><b>Searching for new jobs…</b><span>While you wait</span></div><div class="wc k-' + kind + '"><i>' + ic + '</i><div><small>' + label + '</small><b>' + title + '</b><span>' + meta + '</span></div></div></div>'; };
          return a.wait(300).then(function () { return a.click('[data-k=refresh]'); }).then(function () {
            a.$('[data-k=refresh]').classList.add('busy'); a.$('[data-k=rflbl]').textContent = 'Searching…';
            note.innerHTML = slide('news', '📰', 'Job market news', 'AI product roles keep growing across India’s tech hubs', 'Sample headline · 3 h ago · Read →'); return a.wait(2600);
          }).then(function () { note.innerHTML = slide('skill', '✦', 'Skill in demand', 'Generative AI', 'Asked for in 29 of your 38 matches · Learn free →'); return a.wait(2600); })
            .then(function () { note.innerHTML = slide('course', '🎓', 'Free course for you', 'AI Essentials for product leaders', 'Free learning hub · Open →'); return a.wait(2400); })
            .then(function () {
              a.$('[data-k=refresh]').classList.remove('busy'); a.$('[data-k=rflbl]').textContent = 'Refresh';
              note.innerHTML = '<div class="jr-rn"><div class="rh"><b>6 new jobs found.</b><u>Show Them</u></div><div class="rr"><i class="g"></i><b>Company boards and job sites</b><span>no new jobs</span></div><div class="rr"><i class="ok"></i><b>Naukri in your Chrome</b><span>6 new (24 read)</span></div></div>';
              a.$('[data-k=hk1]').textContent = '44'; return a.moveTo('.jr-rn u');
            }).then(function () { return a.wait(1500); }).then(function () { note.innerHTML = ''; return a.wait(200); });
        } },
      { t: 'Filter by career track', d: 'Tracks come from your resume. One click narrows the list, and Apply shows the strongest fits.', ms: 7000,
        n: "Want to focus? Just click a career track, and the list narrows down in a flash. Apply shows only your strongest matches!",
        run: function (a) {
          return a.click('[data-k=p1]').then(function () {
            a.$('[data-k=p0]').classList.remove('on'); a.$('[data-k=p1]').classList.add('on');
            a.$$('.jr-r').forEach(function (r) { r.hidden = r.getAttribute('data-t') !== 'P'; });
            a.$('[data-k=cnt]').textContent = '27 shown of 38'; return a.wait(900);
          }).then(function () { return a.click('[data-k=tApply]'); }).then(function () {
            a.$('[data-k=tAll]').classList.remove('on'); a.$('[data-k=tApply]').classList.add('on'); return a.wait(900);
          });
        } },
      { t: 'Open a job for the full picture', d: 'Why it fits, the score breakdown, pay and company, and a ready-to-edit message to reach a real person.', ms: 10500,
        n: "Open any job to see the whole picture! Why it fits, a score breakdown, pay and company details, and a ready-to-edit message you can send to a recruiter or hiring manager. A real person beats a blind application!",
        run: function (a) {
          return a.click('[data-k=rows] .jr-r:nth-child(1) .c-r').then(function () {
            a.$('[data-k=panel]').classList.add('open'); return a.wait(900);
          }).then(function () { return a.moveTo('.fit'); }).then(function () { return a.wait(500); })
            .then(function () { return a.scroll('[data-k=pnbody]', 150); }).then(function () { return a.moveTo('.msg'); }).then(function () { return a.wait(1400); });
        } },
      { t: 'A tailored resume for this job', d: 'Built from your own profile and matched to the job. Nothing is invented. Preview it, then download.', ms: 10500,
        n: "Now the fun part! One click builds a tailored resume for this exact job, using only your own profile. Nothing is ever made up!",
        run: function (a) {
          return a.scroll('[data-k=pnbody]', 400).then(function () { return a.click('[data-k=tkats]'); }).then(function () {
            a.$('[data-k=tkov]').classList.add('open'); return a.wait(600);
          }).then(function () {
            var p = Promise.resolve();
            ['l1', 'l2', 'l3'].forEach(function (k) { p = p.then(function () { a.$('[data-k=' + k + ']').classList.add('run'); return a.wait(900); }).then(function () { var li = a.$('[data-k=' + k + ']'); li.classList.remove('run'); li.classList.add('ok'); }); });
            return p;
          }).then(function () {
            a.$('[data-k=tkp]').classList.add('show'); return a.wait(700);
          }).then(function () { a.$('[data-k=tkq]').classList.add('show'); a.$('[data-k=tkdl]').classList.add('ready'); return a.wait(1200); });
        } },
      { t: 'Cover letter in one click', d: 'A tailored letter for this job, written from your own experience. Read it, edit it, then download.', ms: 15500,
        n: "And a cover letter too! Job Radar writes a tailored letter from your own experience. Read it, tweak it, and download. Done in seconds!",
        run: function (a) {
          return a.wait(300).then(function () { return a.click('[data-k=tabCov]'); }).then(function () {
            a.$('[data-k=tabRes]').classList.remove('on'); a.$('[data-k=tabCov]').classList.add('on');
            a.$$('.jr-tkm > .tkb').forEach(function (n) { if (!n.classList.contains('tkcv')) n.hidden = true; }); a.$('[data-k=tkcv]').hidden = false;
            a.$('[data-k=tkq]').classList.remove('show'); a.$('[data-k=tkdl]').classList.remove('ready'); return a.wait(500);
          }).then(function () {
            var p = Promise.resolve();
            ['c1', 'c2', 'c3', 'c4'].forEach(function (k) { p = p.then(function () { a.$('[data-k=' + k + ']').classList.add('run'); return a.wait(800); }).then(function () { var li = a.$('[data-k=' + k + ']'); li.classList.remove('run'); li.classList.add('ok'); }); });
            return p;
          }).then(function () { a.$('[data-k=letter]').classList.add('show'); return a.type('[data-k=ltx]', 'Dear Hiring Team at Northwind Labs,\n\nI am applying for the Vice President, Product Management role. I have led enterprise platform products across several regions, and the scope you describe, from platform strategy to delivery with global teams, is close to the work I do today.\n\nI own a roadmap used in many countries and work daily with engineering, finance and operations to ship on time. I would bring the same discipline to Northwind Labs.\n\nI would welcome a conversation about how I can help.\n\nSincerely,\nSample Candidate', 9); })
            .then(function () { a.$('[data-k=tkq]').classList.add('show'); a.$('[data-k=tkdl]').classList.add('ready'); return a.wait(800); })
            .then(function () { return a.click('[data-k=tkdl]'); }).then(function () { return a.wait(900); });
        } },
      { t: 'Apply on the employer’s site, then track it', d: 'Job Radar never sends your resume. You apply on the employer’s own site and keep notes in the tracker.', ms: 9500,
        n: "When you're ready, apply on the employer's own site. Job Radar never sends your resume for you. Then save the role, and track it all in one place. Happy hunting!",
        run: function (a) {
          return a.wait(200).then(function () { a.$('[data-k=tkov]').classList.remove('open'); return a.click('[data-k=pnapply]'); }).then(function () {
            var t = a.$('[data-k=toast]'); t.textContent = 'Opening the employer’s own site. Job Radar never sends your resume.'; t.classList.add('show'); return a.wait(1700);
          }).then(function () { a.$('[data-k=toast]').classList.remove('show'); return a.click('[data-k=pnsave]'); }).then(function () {
            a.$('[data-k=pnsave]').textContent = '★ Saved'; a.$('[data-k=pnsave]').classList.add('on'); a.$('[data-k=savedn]').textContent = '1'; return a.wait(500);
          }).then(function () { a.$('[data-k=panel]').classList.remove('open'); return a.click('[data-k=navtracker]'); }).then(function () {
            a.$('[data-k=home]').hidden = true; a.$('[data-k=tracker]').hidden = false; a.$('[data-k=navhome]').classList.remove('on'); a.$('[data-k=navtracker]').classList.add('on');
            a.$('[data-k=tsaved]').textContent = '1';
            a.$('[data-k=tlist]').innerHTML = '<div class="trow"><i class="lg" style="background:#2457d6">N</i><div><b>Vice President, Product Management</b><small>Northwind Labs · LinkedIn · San Francisco, CA</small></div><a>Open ↗</a><a class="ivb" data-k="ivbtn">🎤 Prepare for interview</a><span class="tsel">Saved ▾</span></div>';
            return a.wait(1200);
          });
        } },
      { t: 'Prepare for the interview', d: 'A 15-minute practice session for this job and company across 9 interview styles, as a narrated video coach or a study guide.', ms: 17500,
        n: "Got the interview? Press Prepare for interview! Job Radar studies the job, the company's verified facts and your own profile, then builds a practice session of up to fifteen minutes across nine interview styles, from role fit and strategy to STAR stories and bar-raiser curveballs. Watch it as a narrated video coach with model answers and diagrams, pause to practise your own answer, or switch to a study guide you can download.",
        run: function (a) {
          var ov = el('div', 'iv-ov'); ov.setAttribute('data-k', 'ivov');
          ov.innerHTML = '<div class="iv-dlg"><div class="iv-h"><div><small>INTERVIEW PREP STUDIO</small><b>Vice President, Product Management · Northwind Labs</b></div><div class="iv-mode"><span class="on" data-k="ivvid">▶ Video coach</span><span data-k="ivgd">☰ Study guide</span></div><span class="iv-x">✕</span></div>' +
            '<div class="iv-snap"><span>HQ San Francisco</span><span>1,200 people</span><span>Enterprise SaaS</span><span>★ 4.2 reviews</span><span>15 min · 9 variations</span></div>' +
            '<div class="iv-vars">' + ['Role Fit', 'Strategy', 'Architecture', 'AI &amp; Data', 'Leadership', 'Execution', 'Company', 'STAR Stories', 'Bar-Raiser'].map(function (v, i) { return '<span data-k="iv' + i + '"' + (i === 0 ? ' class="on"' : '') + '>' + (i + 1) + ' ' + v + '</span>'; }).join('') + '</div>' +
            '<div class="iv-body"><div class="iv-vid" data-k="ivv"><div class="iv-coach"><i class="iv-ring"></i><span>AI</span><div class="iv-wave"><b></b><b></b><b></b><b></b><b></b><b></b><b></b></div></div>' +
              '<div class="iv-card"><small>QUESTION · ROLE FIT</small><b>Why Northwind Labs, and what would your first 90 days look like?</b><small class="g">WHAT YOU CAN SAY</small><p data-k="ivsay"></p></div>' +
              '<div class="iv-tl"><div data-k="ivb0"><i>30</i><span>Listen: top customers and platform leads</span></div><div data-k="ivb1"><i>60</i><span>Agree one north-star metric</span></div><div data-k="ivb2"><i>90</i><span>Ship a visible win, set the 2-year roadmap</span></div></div>' +
              '<div class="iv-cap" data-k="ivcap"></div><div class="iv-bar"><span>▶</span><span>Question 1 of 18</span><i><u data-k="ivpr"></u></i><span>1:05 / 15:00</span><span>1×</span><span>CC</span></div><div class="iv-pause" data-k="ivp">⏸ Pause to practice · <b data-k="ivpt">0:45</b></div></div>' +
            '<div class="iv-guide" data-k="ivg" hidden><div class="iv-q"><b>1 · Role Fit: Why Northwind Labs, and your first 90 days?</b><p>Lead with their platform scale, then a 30-60-90 plan anchored on one north-star metric. Proof point: the global platform programme across 30 countries.</p><small>Watch out: do not promise a re-org in month one.</small></div><div class="iv-q"><b>2 · Strategy: Build or buy the analytics layer?</b><p>Frame by time-to-value, differentiation and total cost over two years.</p></div><div class="iv-q"><b>Smart questions to ask them</b><p>What would make this hire a success in 12 months? Where does the platform roadmap feel most at risk?</p></div><div class="iv-dl"><span>Copy</span><span class="pri" data-k="ivdl">Download .txt</span></div></div></div></div>';
          a.root.appendChild(ov);
          var say = 'In my first 30 days I would listen: meet your top customers and the platform leads. By day 60, agree on one north-star metric. By day 90, ship one visible win and set the two-year roadmap.';
          function close() { ov.remove(); return Promise.resolve(); }
          if (a.instant) return close();
          return a.click('[data-k=ivbtn]').then(function () { ov.classList.add('open'); return a.wait(900); })
            .then(function () { var k = 1; function chip() { if (k > 8) return Promise.resolve(); a.$('[data-k=iv' + k + ']').classList.add('lit'); k++; return a.wait(110).then(chip); } return chip(); })
            .then(function () { a.$('[data-k=ivv]').classList.add('talk'); a.$('[data-k=ivpr]').style.width = '7%'; a.$('[data-k=ivcap]').textContent = 'Why Northwind Labs, and what would your first 90 days look like?'; return a.wait(900); })
            .then(function () { return a.type('[data-k=ivsay]', say, 22); })
            .then(function () { var k = 0; function beat() { if (k > 2) return Promise.resolve(); a.$('[data-k=ivb' + k + ']').classList.add('on'); a.$('[data-k=ivcap]').textContent = ['Listen first: your top customers and platform leads.', 'Agree on one north-star metric.', 'Ship a visible win and set the two-year roadmap.'][k]; k++; return a.wait(800).then(beat); } return beat(); })
            .then(function () { a.$('[data-k=ivv]').classList.remove('talk'); a.$('[data-k=ivp]').classList.add('on'); return a.count('[data-k=ivpt]', 42, 900, function (v) { return '0:' + String(45 - Math.round(v * 3 / 42)).padStart(2, '0'); }); })
            .then(function () { return a.click('[data-k=ivgd]'); }).then(function () { a.$('[data-k=ivvid]').classList.remove('on'); a.$('[data-k=ivgd]').classList.add('on'); a.$('[data-k=ivv]').hidden = true; a.$('[data-k=ivg]').hidden = false; return a.wait(1200); })
            .then(function () { return a.click('[data-k=ivdl]'); }).then(function () { return a.wait(900); }).then(function () { ov.classList.remove('open'); return a.wait(400); }).then(close);
        } },
      { t: 'Your 2-minute voice resume studio', d: 'Record 2-3 samples so it learns your pace and phrasing, get a script from your profile, record it paragraph by paragraph, then share it with a cover letter.', ms: 15500,
        n: "Want to stand out? Open the voice resume studio! Record two or three short samples and it learns how you speak. It writes a two-minute script from your own profile, you record it one paragraph at a time, and it joins them into one clean file in your real voice. Then share it with a cover letter by WhatsApp or email. Your audio stays on your device until you press share!",
        run: function (a) {
          var script = 'Hello, I\u2019m Vijay Kumar. I\u2019m a Senior Advisor, Product Management. I bring 22 years of experience across enterprise software and media, with real depth in product leadership and enterprise platforms. Most recently I led a global platform programme across 30 countries. I\u2019m looking for VP of Product roles. Thank you for listening.';
          return a.wait(200).then(function () {
            a.$('[data-k=tracker]').hidden = true; a.$('[data-k=home]').hidden = false; a.$('[data-k=navtracker]').classList.remove('on'); a.$('[data-k=navhome]').classList.add('on'); return a.click('[data-k=vrbtn]');
          }).then(function () { a.$('[data-k=vrov]').classList.add('open'); return a.wait(500); })
            .then(function () { return a.type('[data-k=vrs]', script, 18); })
            .then(function () { a.$('[data-k=vrc]').textContent = '47 words \u00b7 about 0:20 \u00b7 fits in 2:00'; return a.wait(500); })
            .then(function () { return a.click('[data-k=vrrec]'); }).then(function () {
              a.$('[data-k=vrrec]').textContent = '\u25a0 Stop'; a.$('[data-k=vrw]').hidden = false; a.$('[data-k=vrt]').textContent = 'Recording\u2026 it stops by itself at 2:00'; return a.wait(2600);
            }).then(function () { a.$('[data-k=vrw]').hidden = true; a.$('[data-k=vrrec]').textContent = '\u25cf Record again'; a.$('[data-k=vrt]').textContent = 'Recorded on this device only. Download it before closing.'; return a.wait(1000); })
            .then(function () { a.$('[data-k=vrov]').classList.remove('open'); return a.wait(300); });
        } },
      { t: 'Add your own target companies', d: 'Paste the official website. Job Radar checks it is real and finds the public job board.', ms: 12500,
        n: "Dream company not on the list? Add it! Type the name, paste the official website, and Job Radar checks that it's real and belongs to that company, then finds its job board so new openings appear automatically.",
        run: function (a) {
          return a.click('[data-k=addcobtn]').then(function () { a.$('[data-k=acov]').classList.add('open'); return a.wait(500); })
            .then(function () { return a.type('[data-k=acn]', 'Zerodha', 60); }).then(function () { return a.type('[data-k=acu]', 'https://zerodha.com', 40); })
            .then(function () { return a.click('[data-k=acchk]'); }).then(function () { a.$('[data-k=acok]').hidden = false; a.$('[data-k=acadd]').hidden = false; return a.wait(1800); })
            .then(function () { return a.click('[data-k=acadd]'); }).then(function () { var t = a.$('[data-k=toast]'); t.textContent = 'Zerodha added. It is included in your next search.'; t.classList.add('show'); return a.wait(1500); })
            .then(function () { a.$('[data-k=toast]').classList.remove('show'); a.$('[data-k=acov]').classList.remove('open'); return a.wait(300); });
        } },
      { t: 'Ask the Job Assistant, by voice', d: 'Type or speak a question about your jobs and companies. It answers from your own list, out loud if you like.', ms: 13500,
        n: "Got a question? Ask the Job Assistant. Type it, or just tap the mic and speak. It knows every job and company in your list, so ask about reviews, pay, or which role fits you best, and it can answer out loud too!",
        run: function (a) {
          var log = a.$('[data-k=cwl]'), inp = a.$('[data-k=cwin]');
          return a.wait(300).then(function () { return a.click('[data-k=cwfab]'); }).then(function () { a.$('[data-k=cwp]').classList.add('open'); return a.wait(700); })
            .then(function () { return a.click('[data-k=cwmic]'); }).then(function () { a.$('[data-k=cwmic]').classList.add('on'); inp.classList.remove('ph'); inp.textContent = ''; return a.type('[data-k=cwin]', 'What do employees say about Northwind Labs?', 38); })
            .then(function () { a.$('[data-k=cwmic]').classList.remove('on'); log.insertAdjacentHTML('beforeend', '<div class="m u">What do employees say about Northwind Labs?</div><div class="m a typ"><i></i><i></i><i></i></div>'); log.scrollTop = log.scrollHeight; inp.textContent = 'Ask about your jobs or companies'; inp.classList.add('ph'); return a.wait(1300); })
            .then(function () { var t = a.$('.jr-cwp .typ'); if (t) t.remove(); log.insertAdjacentHTML('beforeend', '<div class="m a">Northwind Labs is rated 4.2 out of 5. People like smart colleagues and strong pay. The main complaint is long hours around launches.<span class="oj">Open: VP, Product Management</span></div>'); log.scrollTop = log.scrollHeight; a.$('[data-k=cwspk]').classList.add('on'); return a.wait(2600); })
            .then(function () { a.$('[data-k=cwspk]').classList.remove('on'); a.$('[data-k=cwp]').classList.remove('open'); return a.wait(400); });
        } },
      { t: 'Make it yours with a theme', d: 'Pick a colour theme and row spacing. It is saved on your device.', ms: 8500,
        n: "And make it yours! Pick a colour theme you like, and the whole app changes. Calm greens, warm sunrise, soft lavender, and more!",
        run: function (a) {
          return a.click('.jr-app .av').then(function () { a.$('[data-k=thov]').classList.add('open'); return a.wait(900); })
            .then(function () { return a.click('[data-k=th-em]'); }).then(function () {
              a.$$('[data-k=thg] i').forEach(function (i) { i.classList.remove('on'); }); a.$('[data-k=th-em]').classList.add('on'); a.$('[data-k=app]').setAttribute('data-th', 'emerald'); return a.wait(1500);
            }).then(function () { a.$('[data-k=thov]').classList.remove('open'); return a.wait(1500); });
        } }
    ]
  };

  /* =====================================================================
     PROMPTCRAFT
     ===================================================================== */
  var PC_TASK = 'Review a vendor contract renewal and flag risky data and liability clauses.';
  var PC_PROMPT = 'Task to perform:\nConduct a legal and compliance review of a vendor contract renewal to find and rate high-risk clauses on data protection and financial liability.\n\nRequirements:\n*  Identify clauses on data ownership, usage rights and third-party sharing.\n*  Check breach-notification timelines, remediation duties and audit rights.\n*  Evaluate indemnification, liability caps and exclusions.\n*  Rate each clause Low, Medium, High or Critical, with a one-line rationale.\n\nFormat:\n*  A table: [Section Reference], [Clause Summary], [Risk Level], [Risk Analysis].\n*  A short executive summary of the top five exposures.\n*  Tone: professional and objective.';
  var PC_TOOLS = [['chatgpt', 'ChatGPT', 'Industry-leading conversational AI', 'Conversational · Popular · OpenAI', 1], ['gemini', 'Google Gemini', 'Advanced reasoning and multimodal capabilities', 'Multimodal · Advanced · Google'], ['claude', 'Anthropic Claude', 'Constitutional AI with safety focus', 'Safe · Contextual · Anthropic'], ['perp', 'Perplexity AI', 'Search-enhanced AI with citations', 'Search · Citations · Real-time']];
  var pcScene = {
    id: 'pc', music: 'tech', title: 'PromptCraft', host: 'promptcraft.shagunlabs.com', url: 'https://promptcraft.shagunlabs.com/', w: 1000, h: 600,
    outro: { recap: 'rough ideas turned into structured prompts, a quality score with tips, the best AI tool picked for each task, one-click copy and open, and four languages', chips: ['Ideas to structured prompts', 'Voice input', 'Quality score with tips', 'Best AI tool picked for you', 'One-click copy and open', 'Saved history', 'Four languages'] },
    init: function (app) {
      app.innerHTML =
        '<header class="pc-h"><div class="pc-logo"><b>PromptCraft</b><span>STUDIO</span></div><p>Transform ideas into optimized AI prompts with intelligent tool recommendations.</p><nav><a>History</a><a>About</a><a data-k="settings">Settings</a></nav></header>' +
        '<div class="pc-flow"><span>1. Type or speak</span>→<span>2. Prepare prompt <kbd>Alt+P</kbd></span>→<span>3. Open AI tool <kbd>Alt+T</kbd></span>→<span>Paste</span></div>' +
        '<div class="pc-scroll" data-k="scroll"><div class="pc-in">' +
          '<section class="pc-card"><h2><i>1</i>Describe Your Task</h2><div class="pc-ta" data-k="task"><span class="ph">What would you like the AI to help you with?</span></div><div class="pc-row"><div class="pc-btns"><span>Maximize</span><span>🎤 Voice</span><span>Clear</span></div><small data-k="cc">0/5000</small></div>' +
          '<div class="pc-act"><button class="pc-prep" data-k="prep">Prepare Prompt</button></div></section>' +
          '<section class="pc-card" data-k="gen"><h2><i>2</i>Generated Prompt</h2><p class="psub">Optimized for maximum AI performance and clarity</p><div class="pc-out" data-k="out"><span class="ph">Your prompt will appear here.</span><div class="pc-tb" data-k="tb"><span>🔊</span><span>⧉</span><span>⭳</span><span>⛶</span><span class="scb" data-k="score">📈 <b data-k="sbadge">44/50</b></span></div></div>' +
          '<div class="pc-why" data-k="why"><em>Why ChatGPT?</em><p>Best for structured prompts and business strategy documents</p><small>Detected: <b>business analysis</b> (strong match)</small></div></section>' +
          '<section class="pc-card"><h2><i>3</i>Deploy to AI</h2><p class="psub" data-k="depsub">Generate a prompt first to see AI platform options.</p><div class="pc-hint" data-k="hint" hidden>Click any AI tool to copy the prompt and open the platform</div>' +
          '<div class="pc-plat" data-k="plat">' + PC_TOOLS.map(function (t) { return '<div class="pt' + (t[4] ? ' best' : '') + '" data-k="p-' + t[0] + '"><i>' + t[1][0] + '</i><div><b>' + t[1] + (t[4] ? '<u>Best Match</u>' : '') + '</b><small>' + t[2] + '</small><em>' + t[3] + '</em></div></div>'; }).join('') + '<small class="more">+ Perplexity, DeepSeek, Microsoft Copilot and Grok are listed too</small></div></section>' +
        '</div></div>' +
        '<footer class="pc-st"><span><i class="ok"></i>Status: Online</span><span>AI Model: Gemini 3 Flash</span><span>Theme: Dark</span><span>Language: English</span></footer>' +
        '<div class="pc-ov" data-k="scoreov"><div class="pc-dlg"><h2>Prompt Quality Score</h2><div class="big"><b data-k="sn">0</b><span>/50</span></div><p class="vg">Very good prompt! Minor improvements could make it even better.</p>' +
          '<h4>Detailed Breakdown</h4><div class="bd"><div><span>Clarity &amp; Intent</span><i><u data-k="b1" style="width:0"></u></i><em>20/20</em></div><div><span>Structure</span><i><u data-k="b2" style="width:0"></u></i><em>15/15</em></div><div><span>Context &amp; Role</span><i><u data-k="b3" style="width:0"></u></i><em>9/15</em></div></div>' +
          '<h4>Improvement Suggestions</h4><ul><li>Consider adding edge case handling</li><li>Specify the level of detail needed in the response</li><li>Consider adding quality criteria for the output</li></ul><div class="pc-dbt"><span data-k="sclose">Close</span></div></div></div>' +
        '<div class="pc-ov" data-k="setov"><div class="pc-dlg wide"><h2>Settings &amp; Preferences</h2><h4>Language &amp; Localization</h4><div class="pc-set"><label>Interface Language</label><div class="sel" data-k="lang">English ▾</div></div>' +
          '<div class="pc-langs" data-k="langs"><span>English</span><span>Hindi</span><span>Telugu</span><span>Kannada</span></div>' +
          '<h4>AI Model Preferences</h4><div class="pc-set"><label>Default AI Model</label><div class="sel" data-k="mdl">Gemini 3 Flash ▾</div></div><div class="pc-set"><label>Prompt Generation Style</label><div class="sel" data-k="sty">Detailed &amp; Structured ▾</div></div><div class="pc-dbt"><span>Cancel</span><span class="pri">Save Changes</span></div></div></div>' +
        '<div class="pc-ovt" data-k="ai"><div class="pc-win"><div class="pw-tabs"><span class="pw-t">ChatGPT</span><span class="pw-plus">+</span></div><div class="pw-bar"><i>🔒</i>chatgpt.com</div><div class="pw-body"><h3>What can I help with?</h3><div class="pw-box"><pre class="pw-tx" data-k="pwtx"></pre><span class="pw-ph" data-k="pwph">Ask anything</span><b class="pw-send" data-k="pwsend">↑</b></div><div class="pw-done" data-k="pwdone">✓ Prompt pasted. Just press Enter!</div></div></div><div class="pc-kc" data-k="kc"><kbd>Ctrl</kbd><span>+</span><kbd>V</kbd><small>or right-click → Paste</small></div></div>' +
        '<div class="pc-toast" data-k="toast"></div>';
    },
    steps: [
      { t: 'Describe your task', d: 'Type it in plain words, or speak it with voice input.', ms: 7500,
        n: 'Welcome to Prompt Craft! Just describe what you need, in plain words, or speak it using voice input.',
        run: function (a) {
          return a.wait(400).then(function () { return a.click('[data-k=task]'); }).then(function () {
            var task = a.$('[data-k=task]'); task.innerHTML = '<span class="tx"></span>';
            var tx = task.firstChild; a.onType = function (v) { a.$('[data-k=cc]').textContent = v.length + '/5000'; };
            return a.type(tx, PC_TASK, 32);
          }).then(function () { a.onType = null; return a.wait(500); });
        } },
      { t: 'Prepare the prompt', d: 'One click, or Alt+P, turns it into a structured prompt with a quality score on top.', ms: 9500,
        n: 'Now press Prepare Prompt, or hit Alt P. Boom! Your idea becomes a clear, structured prompt, with the task, the requirements and the format, and a quality score right on top!',
        run: function (a) {
          return a.click('[data-k=prep]').then(function () { return a.scroll('[data-k=scroll]', 260); }).then(function () {
            var out = a.$('[data-k=out]'); out.insertAdjacentHTML('afterbegin', '<div class="shim" data-k="shim"></div>'); a.$('[data-k=out] .ph').textContent = 'Preparing your prompt…'; return a.wait(1200);
          }).then(function () {
            var out = a.$('[data-k=out]'); a.$('[data-k=shim]').remove(); var ph = a.$('[data-k=out] .ph'); if (ph) ph.remove();
            out.insertAdjacentHTML('afterbegin', '<pre class="tx"></pre>'); return a.type(out.firstChild, PC_PROMPT, 9);
          }).then(function () { a.$('[data-k=tb]').classList.add('show'); return a.wait(500); });
        } },
      { t: 'Score the prompt', d: 'See a quality score with a breakdown and tips to improve it.', ms: 10000,
        n: 'Curious how good it is? Tap the score! You get a breakdown for clarity, structure and context, plus handy tips to make it even better.',
        run: function (a) {
          return a.click('[data-k=score]').then(function () { a.$('[data-k=scoreov]').classList.add('open'); return a.wait(700); })
            .then(function () {
              a.$('[data-k=b1]').style.width = '100%'; a.$('[data-k=b2]').style.width = '100%'; a.$('[data-k=b3]').style.width = '60%';
              return a.count('[data-k=sn]', 44, 1000);
            }).then(function () { return a.wait(1800); }).then(function () { return a.click('[data-k=sclose]'); })
            .then(function () { a.$('[data-k=scoreov]').classList.remove('open'); return a.wait(500); });
        } },
      { t: 'It picks the best AI tool for you', d: 'PromptCraft reads your prompt and puts the best AI tool on top, with the reason why.', ms: 9500,
        n: 'Here is the clever part! Prompt Craft studies your prompt, and automatically picks the best A I tool for the job. It puts that tool right on top, with the reason why. No guessing!',
        run: function (a) {
          return a.scroll('[data-k=scroll]', 560).then(function () {
            a.$('[data-k=why]').classList.add('show'); a.$('[data-k=depsub]').textContent = 'Select a platform to launch your prompt'; a.$('[data-k=hint]').hidden = false; a.$('[data-k=plat]').classList.add('on'); return a.wait(900);
          }).then(function () { return a.moveTo('[data-k=why]'); }).then(function () { return a.wait(1500); })
            .then(function () { return a.moveTo('[data-k=p-chatgpt]'); }).then(function () { return a.wait(1500); });
        } },
      { t: 'Click, paste, done', d: 'One click copies the prompt and opens the tool. Press Ctrl+V (or right-click, Paste) and you are done.', ms: 15000,
        n: 'Just click it! Prompt Craft copies your prompt and opens the tool in a new tab. Then simply press Control V, or right click and paste, and you are done!',
        run: function (a) {
          return a.click('[data-k=p-chatgpt]').then(function () {
            var t = a.$('[data-k=toast]'); t.textContent = 'Prompt copied. Opening ChatGPT…'; t.classList.add('show'); return a.wait(1200);
          }).then(function () { a.$('[data-k=toast]').classList.remove('show'); a.$('[data-k=ai]').classList.add('open'); return a.wait(1700); })
            .then(function () { a.$('[data-k=kc]').classList.add('show'); return a.wait(1100); })
            .then(function () {
              a.$('[data-k=kc]').classList.add('press'); return a.wait(400);
            }).then(function () {
              a.$('[data-k=pwph]').hidden = true; a.$('[data-k=pwtx]').textContent = PC_PROMPT.split('\n').slice(0, 5).join('\n') + '\n…';
              a.$('[data-k=pwsend]').classList.add('on'); a.$('[data-k=kc]').classList.remove('press'); return a.wait(600);
            }).then(function () { a.$('[data-k=pwdone]').classList.add('show'); return a.wait(1800); });
        } },
      { t: 'Save it, and make it yours', d: 'Saved prompts go to your history. Choose English, Hindi, Telugu or Kannada, plus your default model and style.', ms: 12500,
        n: 'Save your favourites to your history, and make the app truly yours! Switch the language to English, Hindi, Telugu or Kannada, and choose your default model and prompt style. Happy prompting!',
        run: function (a) {
          return a.wait(200).then(function () { a.$('[data-k=ai]').classList.remove('open'); a.$('[data-k=kc]').classList.remove('show'); return a.scroll('[data-k=scroll]', 0); })
            .then(function () { return a.wait(500); }).then(function () { return a.click('[data-k=settings]'); }).then(function () {
              a.$('[data-k=setov]').classList.add('open'); return a.wait(800);
            }).then(function () { return a.click('[data-k=lang]'); }).then(function () { a.$('[data-k=langs]').classList.add('open'); return a.wait(1800); })
            .then(function () { return a.moveTo('[data-k=mdl]'); }).then(function () { return a.wait(1000); });
        } }
    ]
  };

  /* =====================================================================
     AI TUTOR FOR KIDS
     ===================================================================== */
  var TU_SUBJ = ['Math Explorer', 'Reading Champion', 'Science Detective', 'Homework Hero', 'Social Studies', 'Art and Craft', 'Moral Science'];
  var TU_THEMES = [['Rainbow Magic', 'Colorful pastel learning with a cheerful glow.', '#f472b6,#a78bfa,#38bdf8'], ['Nature Garden', 'Mint, green, and sky blue for calm learning.', '#34d399,#86efac,#7dd3fc'], ['Space Adventure', 'Stars, deep blue, and a friendly galaxy glow.', '#6366f1,#1e3a8a,#a78bfa'], ['Candy Classroom', 'Peach, pink, and sunny candy-bright colors.', '#fdba74,#f9a8d4,#fde68a']];
  function houses(sel) {
    var H = ['Thousands', 'Hundreds', 'Tens', 'Ones'], x = '<div class="hs" data-k="' + sel + '">';
    x += '<div class="hr hh">' + H.map(function (n) { return '<span>' + n + '<br>House</span>'; }).join('') + '</div>';
    x += '<div class="hr cy"><em>Carry Backpack</em>' + [0, 1, 2, 3].map(function (i) { return '<span data-c="' + i + '"></span>'; }).join('') + '</div>';
    x += '<div class="hr n1" data-n="1">' + [0, 1, 2, 3].map(function (i) { return '<span data-d="' + i + '"></span>'; }).join('') + '</div>';
    x += '<div class="hr n2" data-n="2"><b>+</b>' + [0, 1, 2, 3].map(function (i) { return '<span data-d="' + i + '"></span>'; }).join('') + '</div><div class="ln"></div>';
    x += '<div class="hr rs">' + [0, 1, 2, 3].map(function (i) { return '<span data-r="' + i + '"></span>'; }).join('') + '</div></div>';
    return x;
  }
  function setNums(a, n1, n2) {
    var d1 = String(n1).split(''), d2 = String(n2).split('');
    a.$$('[data-k=hs] .n1 [data-d]').forEach(function (e, i) { e.textContent = d1[i]; });
    a.$$('[data-k=hs] .n2 [data-d]').forEach(function (e, i) { e.textContent = d2[i]; });
    a.$$('[data-k=hs] .cy [data-c], [data-k=hs] .rs [data-r]').forEach(function (e) { e.textContent = ''; e.className = ''; });
  }
  function solve(a, res, carries, says, say) {   /* animates ones → thousands */
    var p = Promise.resolve();
    [3, 2, 1, 0].forEach(function (col, k) {
      p = p.then(function () {
        a.$$('[data-k=hs] [data-d="' + col + '"]').forEach(function (e) { e.classList.add('hl'); });
        say.innerHTML = says[k]; return a.wait(1500);
      }).then(function () {
        var r = a.$('[data-k=hs] [data-r="' + col + '"]'); r.textContent = res[k]; r.classList.add('ok');
        if (carries[k]) { var c = a.$('[data-k=hs] [data-c="' + (col - 1) + '"]'); if (c) { c.textContent = carries[k]; c.classList.add('ok'); } }
        a.$$('[data-k=hs] [data-d="' + col + '"]').forEach(function (e) { e.classList.remove('hl'); }); return a.wait(900);
      });
    });
    return p;
  }
  var tuScene = {
    id: 'tu', music: 'kids', title: 'AI Tutor for Kids', host: 'tutor.shagunlabs.com', url: 'https://tutor.shagunlabs.com/', w: 1000, h: 600,
    outro: { recap: 'questions asked by typing, voice or a photo of homework, step-by-step lessons, practice with gentle hints, and progress reports for parents', chips: ['Ask by typing, voice or photo', 'Homework and book pages', 'Step-by-step lessons', 'Practice with gentle hints', 'Friendly Indian voices', 'Parent progress reports'] },
    init: function (app) {
      app.innerHTML =
        '<div class="tu-reg" data-k="reg"><div class="tu-regc"><div class="tu-moon">☾</div><h1>Welcome to Luna Didi</h1><p>Let’s set up your learning home.</p>' +
          '<label>Child Name *</label><div class="tu-in" data-k="cn"></div><div class="two"><div><label>Class *</label><div class="tu-in" data-k="cl"></div></div><div><label>School Name <small>optional</small></label><div class="tu-in"></div></div></div>' +
          '<label>What name would you like Luna Didi to call you?</label><div class="tu-names"><div class="tu-in" data-k="n1"></div><div class="tu-in ph">Name 2</div><div class="tu-in ph">Name 3</div><div class="tu-in ph">Name 4</div></div>' +
          '<button class="tu-go" data-k="register">Register</button><a class="tu-alt">Login if already registered</a></div></div>' +
        '<div class="tu-app" data-k="app" hidden><header><div class="tu-who"><i>☾</i><div><b>Luna Didi</b><small>Learning Buddy</small></div></div><div class="tu-hr"><span class="chip" data-k="themeb">🎨 Theme</span><span class="chip" data-k="voiceb">🔊 <u data-k="voicet">Indian English Didi</u> ▾</span><span class="chip" data-k="progb">📈 Progress</span><span class="hi">Hello, Aarav!</span></div></header>' +
          '<div class="tu-sub"><small>Choose a subject</small>' + TU_SUBJ.map(function (n, i) { return '<span' + (i === 0 ? ' class="on"' : '') + '>' + n + '</span>'; }).join('') + '</div>' +
          '<div class="tu-chat" data-k="chat"></div>' +
          '<div class="tu-bar"><span class="tic" data-k="addws" title="Add Worksheet">📄</span><span class="tic" title="Add School Books">📚</span><div class="tu-ask" data-k="ask"><span class="ph">Ask me anything…</span></div><span class="tic mic" data-k="mic" title="Speak">🎤</span><span class="snd" data-k="send">➤</span></div>' +
          '<div class="tu-pop" data-k="themepop">' + TU_THEMES.map(function (t, i) { return '<div class="th" data-k="th' + i + '"><i style="background:linear-gradient(135deg,' + t[2] + ')"></i><div><b>' + t[0] + '</b><small>' + t[1] + '</small></div></div>'; }).join('') + '</div>' +
          '<div class="tu-pop vo" data-k="voicepop"><div class="th on"><div><b>Indian English Didi</b><small>Cute Indian English Lady</small></div></div><div class="th" data-k="vo1"><div><b>Hindi-English</b><small>Hindi Female Teacher</small></div></div><div class="th"><div><b>Playful Buddy</b><small>Soft English Teacher</small></div></div></div>' +
          '<div class="tu-mod" data-k="wsmod"><div class="tu-mc"><h2>Add Worksheet</h2><p>Choose photos or gallery pages. Luna can read them together.</p><div class="up" data-k="upbtn">Upload from Gallery <small>Multiple images</small></div><div class="pv" data-k="pv" hidden><div class="paper"><b>Big Addition</b><span>2768 + 1457 = ?</span></div><div class="paper"><b>Page 2</b><span>Practice sums</span></div></div><div class="rd" data-k="rd" hidden>Luna is reading the worksheet carefully…<br><small>One tiny step at a time.</small></div><div class="up pri" data-k="analyze">Analyze all pages</div></div></div>' +
          '<div class="tu-mis" data-k="mis"><div class="mh"><b data-k="mt">Big Addition Mission</b><span>This looks big, but we will solve it house by house.</span></div><div class="mb"><div class="ws"><small>Worksheet</small><div data-k="wsq">2768 + 1457</div></div>' + houses('hs') + '</div><div class="say" data-k="say"></div></div>' +
          '<div class="tu-mod" data-k="progmod"><div class="tu-mc wide"><h2>Progress Report</h2><p>See recent learning activity, strengths, and weekly plan.</p><div class="tiles"><div><b>42 min</b><span>Total learning time</span></div><div><b>18</b><span>Questions solved</span></div><div><b>3</b><span>Subjects Practiced</span></div><div><b>2</b><span>Questions solved after re-explanation</span></div></div>' +
            '<div class="cols"><div><h4>Recent Worksheets</h4><p>Big Addition Mission</p><h4>Growing areas</h4><p>Carrying in the tens and hundreds houses</p></div><div><h4>Suggested activities</h4><p>Use objects, drawings, or finger counting if the idea feels tricky.</p><h4>Concepts to revise</h4><p>Place value houses</p></div></div><div class="plan"><b>Recommended practice plan</b><span>Solve one round without hints, then celebrate the result.</span></div></div></div>' +
        '</div>';
    },
    steps: [
      { t: 'Set up a learning home', d: 'A parent adds the child’s name, class and the names Luna Didi should call them.', ms: 8500,
        n: "Meet Luna Didi, a friendly learning buddy for kids! A parent sets up the child's name, class, and the names Luna should call them.",
        run: function (a) {
          return a.wait(400).then(function () { return a.click('[data-k=cn]'); }).then(function () { return a.type('[data-k=cn]', 'Aarav', 70); })
            .then(function () { return a.click('[data-k=cl]'); }).then(function () { return a.type('[data-k=cl]', 'Class 3', 70); })
            .then(function () { return a.click('[data-k=n1]'); }).then(function () { return a.type('[data-k=n1]', 'Aarav', 70); })
            .then(function () { return a.click('[data-k=register]'); }).then(function () { a.$('[data-k=reg]').hidden = true; a.$('[data-k=app]').hidden = false; return a.wait(500); });
        } },
      { t: 'Pick a theme and Luna’s voice', d: 'Choose a colourful look, and a teaching voice such as Indian English Didi or Hindi-English.', ms: 11000,
        n: "Make it fun! Pick a colourful theme, and choose Luna's voice, like Indian English Didi, or Hindi English.",
        run: function (a) {
          var app = a.$('[data-k=app]');
          return a.click('[data-k=themeb]').then(function () { a.$('[data-k=themepop]').classList.add('open'); return a.wait(900); })
            .then(function () { return a.click('[data-k=th2]'); }).then(function () { app.classList.add('th-space'); a.$('[data-k=themepop]').classList.remove('open'); return a.wait(1100); })
            .then(function () { return a.click('[data-k=voiceb]'); }).then(function () { a.$('[data-k=voicepop]').classList.add('open'); return a.wait(900); })
            .then(function () { return a.click('[data-k=vo1]'); }).then(function () { a.$('[data-k=voicet]').textContent = 'Hindi-English'; a.$('[data-k=voicepop]').classList.remove('open'); return a.wait(800); });
        } },
      { t: 'Ask by typing', d: 'Luna answers in simple words and adds an idea to remember.', ms: 9500,
        n: "Kids can type any question, like, what is the capital of Japan? And Luna answers in simple words, with a little idea to remember!",
        run: function (a) {
          var chat = a.$('[data-k=chat]');
          return a.click('[data-k=ask]').then(function () { a.$('[data-k=ask]').innerHTML = '<span class="tx"></span>'; return a.type(a.$('[data-k=ask] .tx'), 'What is the capital of Japan?', 45); })
            .then(function () { return a.click('[data-k=send]'); }).then(function () {
              chat.insertAdjacentHTML('beforeend', '<div class="m you"><small>Aarav asks</small>What is the capital of Japan?</div>'); a.$('[data-k=ask]').innerHTML = '<span class="ph">Ask me anything…</span>';
              chat.insertAdjacentHTML('beforeend', '<div class="m luna typ" data-k="typ"><i></i><i></i><i></i></div>'); return a.wait(1100);
            }).then(function () {
              var t = a.$('[data-k=typ]'); t.className = 'm luna'; t.innerHTML = '<small>Luna answers</small>The capital of Japan is <b>Tokyo</b>.<div class="idea"><span>💡 Idea to remember</span>Tokyo is a city you can find on a map.</div>'; return a.wait(900);
            });
        } },
      { t: 'Ask by voice', d: 'Kids who cannot type yet can simply speak, and Luna answers in simple words.', ms: 10000,
        n: "Can't type yet? No problem! Just tap the mic and ask out loud. Luna listens, and explains it nice and simple!",
        run: function (a) {
          var chat = a.$('[data-k=chat]');
          return a.click('[data-k=mic]').then(function () {
            a.$('[data-k=mic]').classList.add('on'); a.$('[data-k=ask]').innerHTML = '<span class="wave"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><span class="lis">Listening…</span>'; return a.wait(1400);
          }).then(function () { a.$('[data-k=ask]').innerHTML = '<span class="tx"></span>'; return a.type(a.$('[data-k=ask] .tx'), 'Why is the sky blue?', 55); })
            .then(function () { a.$('[data-k=mic]').classList.remove('on'); return a.wait(400); }).then(function () { return a.click('[data-k=send]'); }).then(function () {
              chat.insertAdjacentHTML('beforeend', '<div class="m you"><small>Aarav asks</small>Why is the sky blue?</div>'); a.$('[data-k=ask]').innerHTML = '<span class="ph">Ask me anything…</span>';
              chat.insertAdjacentHTML('beforeend', '<div class="m luna typ" data-k="typ2"><i></i><i></i><i></i></div>'); chat.scrollTop = chat.scrollHeight; return a.wait(1100);
            }).then(function () {
              var t = a.$('[data-k=typ2]'); t.className = 'm luna'; t.innerHTML = '<small>Luna answers</small>Sunlight is made of many colours. Blue light bounces around the sky the most, so we see a blue sky.<div class="idea"><span>💡 Idea to remember</span>Sunlight, air, and tiny particles.</div>'; chat.scrollTop = chat.scrollHeight; return a.wait(900);
            });
        } },
      { t: 'Add a worksheet or school book pages', d: 'Pick several photos from the gallery. Luna reads all the pages together and starts a mission from them.', ms: 11000,
        n: "Got homework? Add a worksheet, or school book pages, right from the gallery. Luna reads all the pages together, carefully, one tiny step at a time.",
        run: function (a) {
          return a.click('[data-k=addws]').then(function () { a.$('[data-k=wsmod]').classList.add('open'); return a.wait(800); })
            .then(function () { return a.click('[data-k=upbtn]'); }).then(function () { a.$('[data-k=pv]').hidden = false; return a.wait(1100); })
            .then(function () { return a.click('[data-k=analyze]'); }).then(function () { a.$('[data-k=pv]').hidden = true; a.$('[data-k=rd]').hidden = false; return a.wait(1700); })
            .then(function () { a.$('[data-k=wsmod]').classList.remove('open'); return a.wait(300); });
        } },
      { t: 'Luna teaches it house by house', d: 'Big sums are broken into tiny steps: the ones house, the carry backpack, then tens, hundreds and thousands.', ms: 17000,
        n: "Then Luna teaches it, house by house! Ones house, the carry backpack, tens, hundreds and thousands. Big sums feel easy. Bahut badhiya, great job!",
        run: function (a) {
          var mis = a.$('[data-k=mis]'), say = a.$('[data-k=say]');
          mis.classList.add('open'); setNums(a, 2768, 1457); say.textContent = 'Let’s add the numbers one house at a time.';
          return a.wait(1200).then(function () {
            return solve(a, [5, 2, 2, 4], [1, 1, 1, 0], [
              'First we look at the <b>Ones House</b>. Ones are the last digits. 8 + 7 = 15. Write 5, and put 1 in the <b>Carry Backpack</b>.',
              'Bahut badhiya! Now the <b>Tens House</b>. 6 + 5 + 1 carried = 12. Write 2, carry 1.',
              'Next, the <b>Hundreds House</b>. 7 + 4 + 1 carried = 12. Write 2, carry 1.',
              'Last, the <b>Thousands House</b>. 2 + 1 + 1 carried = 4.'], say);
          }).then(function () { say.innerHTML = 'Great job! 2768 + 1457 = <b>4225</b>.'; return a.wait(1200); });
        } },
      { t: 'Practice a similar question', d: 'After the lesson Luna gives a fresh question. Right answers get a cheer; mistakes get a gentle hint.', ms: 11000,
        n: "After the lesson, Luna gives a fresh practice question. Get it right, and there's a big cheer! Need help? Luna gives a gentle hint.",
        run: function (a) {
          var say = a.$('[data-k=say]');
          return a.wait(300).then(function () {
            a.$('[data-k=mt]').textContent = 'Practice time'; a.$('[data-k=wsq]').textContent = '1386 + 2547'; setNums(a, 1386, 2547);
            say.textContent = 'Great! Now your turn. Try this similar one.'; return a.wait(1600);
          }).then(function () {
            var ans = [3, 9, 3, 3], p = Promise.resolve();
            [3, 2, 1, 0].forEach(function (col, k) { p = p.then(function () { return a.wait(650); }).then(function () { var r = a.$('[data-k=hs] [data-r="' + col + '"]'); r.textContent = ans[3 - k]; r.classList.add('ok'); }); });
            return p;
          }).then(function () { say.innerHTML = 'Great thinking. You got it right! 🎉 Here is a new similar question.'; return a.wait(1500); });
        } },
      { t: 'See progress and plan the week', d: 'A parent-friendly report shows time spent, questions solved, growing areas and what to practise next.', ms: 11500,
        n: "Parents will love this! The progress report shows learning time, questions solved, growing areas, and a simple practice plan for the week. Learning made joyful!",
        run: function (a) {
          return a.wait(300).then(function () { a.$('[data-k=mis]').classList.remove('open'); return a.click('[data-k=progb]'); })
            .then(function () { a.$('[data-k=progmod]').classList.add('open'); return a.wait(900); })
            .then(function () { return a.moveTo('.tiles'); }).then(function () { return a.wait(1400); })
            .then(function () { return a.moveTo('.plan'); }).then(function () { return a.wait(1400); });
        } }
    ]
  };

  D.register('jobradar', jrScene);
  D.register('promptcraft', pcScene);
  D.register('tutor', tuScene);
})();
