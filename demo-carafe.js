/* Carafe scene for the "Watch Overview" player. All data below is sample data (a fictional restaurant). */
(function () {
  'use strict';
  var D = window.__slDemo; if (!D) return;

  var IC = {
    db: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    rc: '<path d="M6 2h12v20l-3-2-3 2-3-2-3 2z"/><path d="M9 7h6M9 11h6M9 15h4"/>',
    tr: '<path d="M3 7h11v9H3z"/><path d="M14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/>',
    co: '<circle cx="12" cy="12" r="9"/><path d="M15 9.5a3 3 0 0 0-3-1.5c-1.7 0-3 .9-3 2s1.3 1.6 3 2 3 .9 3 2-1.3 2-3 2a3 3 0 0 1-3-1.5M12 6v2M12 16v2"/>',
    ly: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    cl: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 11h6M9 15h4"/>',
    wa: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M16 12h2M3 10h18"/>',
    ch: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    sp: '<path d="M12 3l1.8 4.7 4.7 1.8-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/>',
    ok: '<path d="m5 12 5 5 9-10"/>', cam: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>'
  };
  function ic(k) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IC[k] + '</svg>'; }
  var NAV = [['home', 'db', 'Home'], ['pos', 'co', 'POS billing'], ['pur', 'rc', 'Purchase'], ['stk', 'ly', 'Stock ledger'], ['pay', 'wa', 'Payments'], ['acc', 'cl', 'Users and access'], ['ax', 'ch', 'Business analysis']];
  var CARDS = [['db', 'Masters', 'Items, vendors, locations', '#0c7566', '17 items · 14 vendors'], ['rc', 'Purchase', 'Goods in from vendors', '#1f7a5a', '52 this month · ₹50.3K'], ['tr', 'Transfers', 'Out, in transit, received', '#2f6fd6', '1 in transit'], ['co', 'POS and sales', 'Bill, kitchen tickets, day close', '#d9731a', '₹17.6K billed today'],
    ['ly', 'Stock ledger', 'On hand by location', '#46586a', '9 at reorder level'], ['cl', 'Physical inventory', 'Count, audit, approve', '#0b7285', '1 count open'], ['wa', 'Payments', 'Vendor dues and approvals', '#8a4fd1', '1 waiting for you'], ['ch', 'Profit and loss', 'Income minus costs', '#c2255c', 'Profit ₹9.4L this month']];
  var MENU = [['Butter Chicken', 460, '🍗'], ['Butter Naan', 70, '🫓'], ['Paneer Tikka', 380, '🧀'], ['Veg Biryani', 340, '🍚'], ['Mojito', 420, '🍹'], ['Kingfisher 650ml', 320, '🍺'], ['Blended Scotch 60ml', 520, '🥃'], ['Fresh Lime Soda', 120, '🥤']];
  function rs(n) { return '₹' + Math.round(n).toLocaleString('en-IN'); }

  function view(a, k, html) {
    a.$$('.cf-nav a').forEach(function (x) { x.classList.toggle('on', x.getAttribute('data-n') === k); });
    var t = { home: 'Home', pos: 'POS billing', pur: 'Purchase', stk: 'Stock ledger', pay: 'Payments', acc: 'Users and access', ax: 'Business analysis' }[k];
    a.$('[data-k=title]').textContent = t; a.$('[data-k=toast]').classList.remove('on'); var m = a.$('[data-k=main]'); m.innerHTML = html; m.scrollTop = 0; a.root.scrollTop = 0; var mm = a.$('.cf-main'); if (mm) mm.scrollTop = 0;
  }
  function toast(a, txt) { var t = a.$('[data-k=toast]'); t.innerHTML = ic('ok') + '<span>' + txt + '</span>'; t.classList.remove('on'); void t.offsetWidth; t.classList.add('on'); }

  /* ---------- screens ---------- */
  var HOME = '<div class="cf-hero"><div><small>GOOD EVENING</small><h2>Signature Restaurant and Bar</h2><p>Restaurant and bar · 2 outlets · Mumbai, Bengaluru</p></div><span class="cf-date">Thu, 17 Dec</span></div>' +
    '<div class="cf-todo"><b>NEEDS YOU</b><span>1 payment to approve</span><span>1 transfer to receive</span><span>1 stock count to approve</span></div>' +
    '<h3 class="cf-h3">Your workspace</h3><div class="cf-cards">' + CARDS.map(function (c, i) { return '<div class="cf-card" data-k="c' + i + '" style="--c:' + c[3] + '"><span class="cf-ci">' + ic(c[0]) + '</span><b>' + c[1] + '</b><small>' + c[2] + '</small><em>' + c[4] + '</em></div>'; }).join('') + '</div>';
  var POS = '<div class="cf-pos"><div class="cf-menu"><div class="cf-tabs"><span class="on">All</span><span>Mains</span><span>Breads</span><span>Cocktails</span><span>Beer</span><span>Whisky</span></div><div class="cf-tiles">' +
    MENU.map(function (m, i) { return '<div class="cf-tile" data-k="m' + i + '"><i>' + m[2] + '</i><b>' + m[0] + '</b><small>' + rs(m[1]) + '</small></div>'; }).join('') + '</div></div>' +
    '<div class="cf-bill"><div class="cf-bh"><b>Table T4</b><small>Rahul (waiter)</small></div><div class="cf-lines" data-k="lines"><p class="cf-empty">Tap items to add them</p></div><div class="cf-tot"><span>Items <b data-k="items">0</b></span><strong data-k="tot">₹0</strong></div><small class="cf-tax" data-k="tax">Includes tax ₹0</small><div class="cf-ba"><span>Send to kitchen</span><span class="pri" data-k="pay">Bill and pay</span></div><div class="cf-bb"><span>Hold</span><span>Move table</span><span>Split bill</span></div></div></div>' +
    '<div class="cf-ov" data-k="ask"><div class="cf-dlg"><span class="cf-di">' + ic('co') + '</span><h3>Bill T4 and take payment?</h3><div class="cf-dr big"><span>Bill total</span><b>₹1,340</b></div><div class="cf-dr"><span>Paid by</span><b>UPI ₹1,340</b></div><div class="cf-dr"><span>Guest WhatsApp</span><b data-k="ph"></b></div><div class="cf-dr"><span>Bill sent by</span><b>WhatsApp and email</b></div><div class="cf-db"><span>Go back</span><span class="pri" data-k="yes">Yes, bill it</span></div></div></div>';
  var PUR = '<div class="cf-ph"><small>2 · PURCHASE</small><h2>Goods in from vendors</h2></div><div class="cf-pur"><div class="cf-shot" data-k="shot"><div class="cf-paper"><b>M.M. CHICKEN SHOP</b><span>Bill No 2569 · 17/12</span><i></i><i></i><i></i><span>Chicken 10 kg ......... 2,600</span><span>Mutton 2 kg .......... 1,700</span><i></i><b>Total 4,300</b></div><div class="cf-scan" data-k="scan"></div></div>' +
    '<div class="cf-form"><div class="cf-ai" data-k="ai">' + ic('cam') + ' Take or pick a bill photo and the lines are read for you.</div><div class="cf-f2"><label>Vendor<div class="cf-in" data-k="ven"></div></label><label>Bill number<div class="cf-in" data-k="bno"></div></label></div>' +
    '<table class="cf-t"><thead><tr><th>Item</th><th>Qty</th><th>Rate</th><th>Lot barcode</th><th class="r">Amount</th></tr></thead><tbody data-k="pl"><tr><td colspan="5" class="cf-empty">No lines yet</td></tr></tbody></table>' +
    '<div class="cf-fb"><span>Cancel</span><span class="pri off" data-k="save">Save purchase</span></div></div></div>';
  var LOCS = ['Mira Road', 'Indiranagar', 'Warehouse', 'In transit'];
  var STK = [['Chicken', '18.5 kg', '12 kg', '0', '-', 'OK'], ['Kingfisher 650ml', '8 bottles', '6 bottles', '31 bottles', '24 bottles', 'Low'], ['Paneer', '2 kg', '1.6 kg', '0', '-', 'Order now'], ['Blended Scotch', '6.6 l', '4.2 l', '18 l', '-', 'OK'], ['Basmati rice', '1.6 kg', '11.2 kg', '0', '-', 'Low']];
  var STKH = '<div class="cf-ph"><small>STOCK LEDGER</small><h2>What is where, and why</h2></div><div class="cf-k4"><div><small>Stock value</small><b>₹49,089</b></div><div><small>In transit</small><b data-k="tr">1 transfer</b></div><div><small>At reorder level</small><b class="w">9</b></div><div><small>Below zero</small><b>0</b></div></div>' +
    '<table class="cf-t"><thead><tr><th>Item</th>' + LOCS.map(function (l) { return '<th>' + l + '</th>'; }).join('') + '<th>Status</th></tr></thead><tbody>' + STK.map(function (r, i) { return '<tr data-k="s' + i + '"><td><b>' + r[0] + '</b></td><td>' + r[1] + '</td><td data-k="s' + i + 'b">' + r[2] + '</td><td>' + r[3] + '</td><td data-k="s' + i + 't" class="acc">' + r[4] + '</td><td><span class="cf-pill ' + (r[5] === 'OK' ? 'g' : r[5] === 'Low' ? 'w' : 'b') + '">' + r[5] + '</span></td></tr>'; }).join('') + '</tbody></table>' +
    '<div class="cf-trf" data-k="trf"><b>Warehouse</b><span>→</span><b>Indiranagar</b><small>TR-0412 · 24 bottles Kingfisher 650ml · sent by Rahul</small><span class="cf-pill a" data-k="trs">In transit</span><span class="cf-btn" data-k="rcv">Receive</span></div>';
  var PAYH = '<div class="cf-ph"><small>5 · PAYMENTS</small><h2>What you owe, and who approves it</h2></div><div class="cf-k4"><div><small>Owed to vendors</small><b>₹1,42,380</b></div><div><small>Past payment terms</small><b class="b">₹13,420</b></div><div><small>Consignment owed</small><b>₹18,200</b></div><div><small>Waiting for you</small><b class="w" data-k="wait">1</b></div></div>' +
    '<div class="cf-payc"><div><small>PY-0089 · requested by Anita, today 4:12 pm</small><h3>Sula Distributors <span>₹38,267</span></h3><small>Bank transfer · Finance, Admin and Owner lane</small></div><span class="cf-pill w" data-k="pst">Waiting for Finance</span>' +
    '<div class="cf-steps">' + ['Requested', 'Finance', 'Admin', 'Owner', 'Paid'].map(function (s, i) { return '<div class="' + (i === 0 ? 'done' : '') + '" data-k="p' + i + '"><i>' + (i === 0 ? '✓' : i + 1) + '</i><span>' + s + '</span></div>'; }).join('') + '</div><div class="cf-pa"><span>Reject</span><span class="pri" data-k="appr">Approve</span></div></div>';
  var CTRL = '<div class="cf-ph"><small>CONTROL</small><h2>Rights, history and audited counts</h2></div><div class="cf-ctl">' +
    '<div class="cf-cc"><b>Users and access</b><small>Tick what each role can do</small><table class="cf-t"><thead><tr><th>Right</th><th>Manager</th><th>Cashier</th></tr></thead><tbody>' +
    [['Cancel or reverse a bill', 1, 0], ['Give discounts up to their limit', 1, 0], ['See purchase history', 1, 0], ['Approve a stock count', 1, 0]].map(function (r, i) { return '<tr><td>' + r[0] + '</td><td><span class="cf-tg' + (r[1] ? ' on' : '') + '"></span></td><td><span class="cf-tg" data-k="t' + i + '"></span></td></tr>'; }).join('') +
    '</tbody></table><div class="cf-dl"><span>Priya (cashier) discount limit</span><b data-k="dl">None</b></div></div>' +
    '<div class="cf-cc"><b>History</b><small>Every change, with who and when</small><ul class="cf-hl" data-k="hl"></ul></div>' +
    '<div class="cf-cc wide"><div class="cf-cnt"><div><b>Physical count PI-0007 · Mira Road</b><small>Counted by Ravi · audited by Anita</small></div><span><small>Paneer</small><b class="b">0.5 kg short</b></span><span><small>Scotch</small><b class="g">120 ml extra</b></span><span><small>Net variance</small><b class="b">−₹160</b></span><span class="cf-pill w" data-k="cst">Waiting for owner</span><span class="cf-btn pri" data-k="capp">Approve</span></div></div></div>';
  var HIST = [['Approved stock count PI-0007', 'You · just now'], ['Changed menu item Mojito (price ₹380 → ₹420)', 'Anita · 10:42 am'], ['Cancelled bill MR-4189: wrong table', 'Anita · 9:15 pm yesterday'], ['Received transfer TR-0412 at Indiranagar', 'Rahul · 7:02 pm yesterday']];
  var DAYS = [42, 38, 51, 47, 66, 88, 79, 45, 41, 55, 52, 71, 92, 84, 48, 44, 58, 56, 74, 97, 90];
  function chart() {
    var W = 560, H = 150, n = DAYS.length + 7, mx = 110, X = function (i) { return 30 + (W - 40) * i / (n - 1); }, Y = function (v) { return 10 + (H - 30) * (1 - v / mx); };
    var d = DAYS.map(function (v, i) { return (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1); }).join(' '), f = [92, 50, 46, 60, 58, 78, 100], fd = 'M' + X(DAYS.length - 1) + ' ' + Y(DAYS[DAYS.length - 1]) + f.map(function (v, i) { return ' L' + X(DAYS.length + i).toFixed(1) + ' ' + Y(v).toFixed(1); }).join('');
    var band = 'M' + X(DAYS.length - 1) + ' ' + Y(DAYS[DAYS.length - 1]) + f.map(function (v, i) { return ' L' + X(DAYS.length + i).toFixed(1) + ' ' + Y(v + 12).toFixed(1); }).join('') + f.slice().reverse().map(function (v, i) { return ' L' + X(DAYS.length + 6 - i).toFixed(1) + ' ' + Y(Math.max(0, v - 12)).toFixed(1); }).join('') + 'z';
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" class="cf-svg"><rect x="' + X(DAYS.length - 1) + '" y="8" width="' + (W - 10 - X(DAYS.length - 1)) + '" height="' + (H - 26) + '" fill="#f1f4f7"/><text x="' + (X(DAYS.length - 1) + 6) + '" y="22" class="cf-st">Forecast</text>' +
      [0, 1, 2, 3].map(function (k) { var y = Y(k * 35); return '<line x1="30" x2="' + (W - 10) + '" y1="' + y + '" y2="' + y + '" stroke="#e4e9ee"/>'; }).join('') +
      '<path d="' + d + ' L' + X(DAYS.length - 1) + ' ' + Y(0) + ' L30 ' + Y(0) + 'z" fill="rgba(37,125,224,.12)" class="cf-fill"/><path d="' + d + '" fill="none" stroke="#257de0" stroke-width="2.2" class="cf-line" pathLength="1"/>' +
      '<path d="' + band + '" fill="rgba(37,125,224,.13)" class="cf-fc"/><path d="' + fd + '" fill="none" stroke="#257de0" stroke-width="2" stroke-dasharray="5 4" class="cf-fc"/><circle cx="' + X(19) + '" cy="' + Y(97) + '" r="5" fill="#fff" stroke="#f47230" stroke-width="2.5" class="cf-fc"/></svg>';
  }
  var AX = '<div class="cf-axh"><small>' + ic('sp') + ' BUSINESS ANALYSIS</small><h2>See what drives your business</h2><div class="cf-subj"><span class="on">Whole business</span><span>Outlet</span><span>Vendor</span><span>Stock item</span><span>Menu item</span><span>Staff</span></div><div class="cf-per"><span>7 days</span><span class="on">30 days</span><span>90 days</span><span>This month</span><span>Custom</span></div></div>' +
    '<div class="cf-axk"><div><small>Net sales</small><b data-k="k1">₹0</b><em class="up">▲ 18%</em></div><div><small>Gross profit</small><b data-k="k2">₹0</b><em class="up">▲ 21%</em></div><div><small>Average bill</small><b data-k="k3">₹0</b><em class="up">▲ 6%</em></div><div><small>Food and drink cost</small><b data-k="k4">0%</b><em>healthy</em></div></div>' +
    '<div class="cf-axg"><div class="cf-axc" data-k="chart"><b>Sales, day by day, with a 7-day forecast</b>' + chart() + '</div><div class="cf-axf"><b>' + ic('sp') + ' What the numbers say</b>' +
    [['g', 'Sales up 18%', 'Against the previous 30 days.'], ['i', 'Saturday is your strongest day', '28% above an average day. Plan staff and prep.'], ['g', '7 star dishes', 'Butter Chicken and Blended Scotch lead on profit and volume.'], ['w', '1 unusual day', 'Sales on 4 Dec were far from the normal pattern.']].map(function (f, i) { return '<div class="cf-fi ' + f[0] + '" data-k="f' + i + '"><i></i><div><b>' + f[1] + '</b><small>' + f[2] + '</small></div></div>'; }).join('') + '</div></div>';

  var scene = {
    id: 'cf', music: 'lounge', title: 'Carafe', host: 'carafe.shagunlabs.com', url: 'https://carafe.shagunlabs.com/', w: 1000, h: 600,
    outro: { recap: 'a touch-friendly POS with bills on WhatsApp, purchases read from a bill photo with lot barcodes and consignment stock, stock across every outlet and warehouse, audited physical counts, vendor payments with approvals, rights and a full history for every role, and business analysis with forecasts', chips: ['Touch POS, bills on WhatsApp', 'Bills read from a photo', 'Lot barcodes and consignment', 'Stock across outlets', 'Audited physical counts', 'Payments with approvals', 'Rights and full history', 'Forecasts and insights'] },
    init: function (app) {
      app.innerHTML = '<div class="cf-app"><aside class="cf-side"><div class="cf-logo"><span>🍷</span><div><b>Carafe</b><small>Signature Restaurant and Bar</small></div></div><nav class="cf-nav">' +
        NAV.map(function (n) { return '<a data-n="' + n[0] + '">' + ic(n[1]) + n[2] + '</a>'; }).join('') + '</nav><div class="cf-who"><b>Owner</b><small>All outlets</small></div></aside>' +
        '<section class="cf-main"><header class="cf-top"><span class="cf-back">← Back</span><b data-k="title">Home</b><span class="cf-sel">All outlets ▾</span><span class="cf-out">Sign out</span></header><div class="cf-body" data-k="main"></div></section><div class="cf-toast" data-k="toast"></div></div>';
    },
    steps: [
      { t: 'One home for the whole business', d: 'Every workspace on one screen, with what needs you at the top.', ms: 7500,
        n: 'Welcome to Carafe! It runs a restaurant and bar from one screen. Billing, purchases, stock, payments and profit, all connected, with whatever needs you right at the top.',
        run: function (a) {
          view(a, 'home', HOME); a.$$('.cf-card').forEach(function (c) { c.classList.add('in'); });
          return a.wait(600).then(function () { return a.moveTo('[data-k=c1]'); }).then(function () { return a.wait(900); })
            .then(function () { return a.moveTo('[data-k=c3]'); }).then(function () { return a.wait(900); }).then(function () { return a.moveTo('[data-k=c7]'); }).then(function () { return a.wait(1200); });
        } },
      { t: 'Bill at the table', d: 'Tap items on a touch-friendly POS. Kitchen and bar get their tickets.', ms: 9000,
        n: 'Now the POS, built for touch screens. Tap Butter Chicken, two Butter Naans, a Mojito and a beer. The bill builds itself with tax included, the kitchen and bar get their own tickets, and you can hold, move or split a bill at any time.',
        run: function (a) {
          return a.click('[data-k=c3]').then(function () { view(a, 'pos', POS); return a.wait(500); }).then(function () {
            var cart = [], add = function (i, q) { return a.click('[data-k=m' + i + ']').then(function () {
              var m = MENU[i], ex = cart.filter(function (c) { return c[0] === i; })[0]; if (ex) ex[1] += q; else cart.push([i, q]);
              a.$('[data-k=lines]').innerHTML = cart.map(function (c) { var mm = MENU[c[0]]; return '<div class="cf-ln"><div><b>' + mm[0] + '</b><small>' + rs(mm[1]) + '</small></div><span class="cf-q"><i>−</i>' + c[1] + '<i>+</i></span><b>' + rs(mm[1] * c[1]) + '</b></div>'; }).join('');
              var tot = cart.reduce(function (s, c) { return s + MENU[c[0]][1] * c[1]; }, 0), n = cart.reduce(function (s, c) { return s + c[1]; }, 0);
              a.$('[data-k=items]').textContent = n; a.$('[data-k=tot]').textContent = rs(tot); a.$('[data-k=tax]').textContent = 'Includes tax ' + rs(tot * 5 / 105); return a.wait(250); }); };
            return add(0, 1).then(function () { return add(1, 1); }).then(function () { return add(1, 1); }).then(function () { return add(4, 1); }).then(function () { return add(5, 1); }).then(function () { return a.wait(700); });
          });
        } },
      { t: 'Take payment, send the bill', d: 'A clear confirm, then the bill goes to the guest on WhatsApp or email.', ms: 9000,
        n: 'Bill and pay. Carafe shows a clear summary before anything is saved. Add the guest\'s number, and the bill goes straight to WhatsApp or email. Discounts follow each person\'s own limit.',
        run: function (a) {
          if (!a.$('.cf-pos')) { view(a, 'pos', POS); }
          return a.click('[data-k=pay]').then(function () { a.$('[data-k=ask]').classList.add('open'); return a.wait(600); })
            .then(function () { return a.type('[data-k=ph]', '98200 12345', 60); }).then(function () { return a.wait(500); }).then(function () { return a.click('[data-k=yes]'); })
            .then(function () { a.$('[data-k=ask]').classList.remove('open'); toast(a, 'Paid. Bill sent to the guest on WhatsApp'); return a.wait(2200); });
        } },
      { t: 'Purchases from a bill photo', d: 'Snap the vendor bill. Lines are read for you, each lot gets its own barcode.', ms: 10500,
        n: 'Goods arrive. Snap the vendor\'s bill, and Carafe reads it for you. Vendor, bill number and every line, filled in. Save stays locked until the reading is done, and every lot gets its own barcode, so you know what you paid for each batch.',
        run: function (a) {
          view(a, 'pur', PUR);
          return a.click('[data-k=ai]').then(function () { a.$('[data-k=shot]').classList.add('in'); a.$('[data-k=scan]').classList.add('on'); a.$('[data-k=ai]').innerHTML = '<span class="cf-spin"></span> Reading the bill. Save waits until it is done.'; return a.wait(1800); })
            .then(function () { a.$('[data-k=scan]').classList.remove('on'); return a.type('[data-k=ven]', 'M.M. Chicken Shop', 30); }).then(function () { return a.type('[data-k=bno]', '2569', 60); })
            .then(function () {
              a.$('[data-k=pl]').innerHTML = '<tr class="nw"><td><b>Chicken</b></td><td>10 kg</td><td>₹260</td><td class="mono">CHK-261217-01</td><td class="r">₹2,600</td></tr><tr class="nw"><td><b>Mutton</b> <span class="cf-pill a">New item</span></td><td>2 kg</td><td>₹850</td><td class="mono">MUT-261217-01</td><td class="r">₹1,700</td></tr>';
              a.$('[data-k=ai]').innerHTML = ic('ok') + ' Read 2 lines. 1 new item will be added to Masters when you save.'; a.$('[data-k=ai]').classList.add('ok'); a.$('[data-k=save]').classList.remove('off'); return a.wait(900);
            }).then(function () { return a.click('[data-k=save]'); }).then(function () { toast(a, 'Saved. Stock went up at Mira Road'); return a.wait(1800); });
        } },
      { t: 'Stock everywhere, nothing lost', d: 'Every outlet and warehouse, stock in transit, and what to reorder.', ms: 9500,
        n: 'The stock ledger shows what is where: every outlet, the warehouse, and stock on the road. A transfer stays in transit until the other side receives it, so nothing quietly disappears. Low items are flagged before you run out.',
        run: function (a) {
          view(a, 'stk', STKH);
          return a.wait(500).then(function () { return a.moveTo('[data-k=s2]'); }).then(function () { return a.wait(900); }).then(function () { return a.moveTo('[data-k=trf]'); }).then(function () { return a.wait(600); }).then(function () { return a.click('[data-k=rcv]'); })
            .then(function () { a.$('[data-k=trs]').className = 'cf-pill g'; a.$('[data-k=trs]').textContent = 'Received'; a.$('[data-k=rcv]').remove(); a.$('[data-k=s1b]').textContent = '30 bottles'; a.$('[data-k=s1t]').textContent = '-'; a.$('[data-k=tr]').textContent = 'None'; a.$('[data-k=s1]').classList.add('hl'); toast(a, 'Received at Indiranagar. Stock moved'); return a.wait(1800); });
        } },
      { t: 'Payments with approvals', d: 'Each payment follows its approval lane, recorded with who and when.', ms: 8500,
        n: 'Vendor payments follow approval lanes. Small amounts go through quickly. Bigger ones move from Finance, to Admin, to the Owner, and every step is recorded with who approved it and when.',
        run: function (a) {
          view(a, 'pay', PAYH); var i = 1, lab = ['Waiting for Admin', 'Waiting for Owner', 'Approved, to be paid'];
          function next() { return a.click('[data-k=appr]').then(function () { var s = a.$('[data-k=p' + i + ']'); s.classList.add('done'); s.querySelector('i').textContent = '✓'; a.$('[data-k=pst]').textContent = lab[i - 1]; if (i === 3) { a.$('[data-k=pst]').className = 'cf-pill g'; a.$('[data-k=wait]').textContent = '0'; } i++; return a.wait(500); }); }
          return a.wait(400).then(next).then(next).then(next).then(function () { toast(a, 'Approved by Finance, Admin and Owner'); return a.wait(1500); });
        } },
      { t: 'Rights, history and audited counts', d: 'Rights for every role, a discount limit per person, every change recorded, and stock adjusted only after the owner approves.', ms: 11500,
        n: 'You stay in control. Decide what each role can do, and set a discount limit for each person. Every change is recorded with who did it and when. Physical stock counts are audited, and stock changes only after the owner approves.',
        run: function (a) {
          view(a, 'acc', CTRL);
          var hl = a.$('[data-k=hl]'); HIST.slice(1).forEach(function (h) { hl.insertAdjacentHTML('beforeend', '<li><i></i><div><b>' + h[0] + '</b><small>' + h[1] + '</small></div></li>'); });
          return a.wait(400).then(function () { return a.click('[data-k=t1]'); }).then(function () { a.$('[data-k=t1]').classList.add('on'); a.$('[data-k=dl]').textContent = 'Up to 5% or ₹200'; return a.wait(700); })
            .then(function () { return a.click('[data-k=capp]'); }).then(function () { a.$('[data-k=cst]').className = 'cf-pill g'; a.$('[data-k=cst]').textContent = 'Stock adjusted'; a.$('[data-k=capp]').remove(); hl.insertAdjacentHTML('afterbegin', '<li class="nw"><i></i><div><b>' + HIST[0][0] + '</b><small>' + HIST[0][1] + '</small></div></li>'); toast(a, 'Approved. Stock adjusted and recorded'); return a.wait(2200); });
        } },
      { t: 'Business analysis', d: 'Forecasts, unusual days and plain-language findings for any period.', ms: 11000,
        n: 'And finally, Business analysis. Pick the whole business, a vendor, a dish or a person, and any period. Carafe works out the numbers, forecasts the next seven days, flags unusual days, and tells you in plain words what is going on.',
        run: function (a) {
          view(a, 'ax', AX);
          return a.wait(400).then(function () { return a.count('[data-k=k1]', 1490116, 900, rs); }).then(function () { return a.count('[data-k=k2]', 1124638, 600, rs); }).then(function () { return a.count('[data-k=k3]', 1436, 500, rs); })
            .then(function () { return a.count('[data-k=k4]', 25, 400, function (v) { return v + '%'; }); })
            .then(function () { a.$('[data-k=chart]').classList.add('drawn'); return a.wait(1400); })
            .then(function () { var k = 0; function one() { if (k > 3) return Promise.resolve(); a.$('[data-k=f' + k + ']').classList.add('in'); k++; return a.wait(550).then(one); } return one(); })
            .then(function () { return a.moveTo('[data-k=f1]'); }).then(function () { return a.wait(1600); });
        } }
    ]
  };
  D.register('carafe', scene);
})();
