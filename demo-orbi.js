/* Orbi scene for the "Watch Overview" player. All names and data below are sample data (a fictional school).
   The scene carries its own styles inside the player, so it looks the same on shagunlabs.com and on the portfolio. */
(function () {
  'use strict';
  var D = window.__slDemo; if (!D) return;

  var CSS = '' +
    '.ob{position:absolute;inset:0;display:flex;background:#eef5f4;color:#10302e;font:13px/1.45 Inter,system-ui,sans-serif;text-align:left;overflow:hidden}' +
    '.ob-root{position:absolute;inset:0;color:#10302e;font:13px/1.45 Inter,system-ui,sans-serif;text-align:left;letter-spacing:normal}.ob-root h1,.ob-root h2,.ob-root h3,.ob-root h4,.ob-root p{color:inherit;font-family:inherit;text-shadow:none;background:none;-webkit-text-fill-color:currentColor}' +
    '.ob-root svg{width:16px;height:16px;flex:none}.ob-root b{font-weight:600}.ob-root small{color:#5b7472;font-size:11.5px}.ob-hero small,.ob-ph-hero small{color:#bfe6e1}.ob-side small,.ob-who small{color:#9cc7c2}' +
    '.ob-side{width:196px;flex:none;background:linear-gradient(180deg,#0f4f4b,#0b3b39);color:#d7ecea;padding:16px 12px;display:flex;flex-direction:column;gap:3px}' +
    '.ob-logo{display:flex;align-items:center;gap:9px;margin:0 4px 2px}.ob-logo b{font-size:19px;color:#fff;letter-spacing:-.3px}' +
    '.ob-mk{width:30px;height:30px;border-radius:9px;background:#13857a;display:grid;place-items:center;position:relative}.ob-mk:after{content:"";position:absolute;right:5px;top:5px;width:6px;height:6px;border-radius:50%;background:#ff7a59}' +
    '.ob-mk svg{color:#fff;width:18px;height:18px}.ob-sch{font-size:11px;color:#9cc7c2;margin:0 4px 10px}' +
    '.ob-nav a{display:flex;align-items:center;gap:9px;padding:7px 9px;border-radius:9px;color:#cfe5e2;font-size:12.5px}.ob-nav a.on{background:rgba(255,255,255,.13);color:#fff;font-weight:600}' +
    '.ob-nav a em{margin-left:auto;font-style:normal;background:#ff7a59;color:#fff;border-radius:10px;padding:0 7px;font-size:10.5px;font-weight:700}' +
    '.ob-who{margin-top:auto;background:rgba(255,255,255,.08);border-radius:11px;padding:9px 10px;display:flex;gap:9px;align-items:center}.ob-who i{width:28px;height:28px;border-radius:50%;background:#e8a87c;color:#3b2414;display:grid;place-items:center;font-style:normal;font-weight:700;font-size:11px}.ob-who small{color:#9cc7c2;display:block}' +
    '.ob-main{flex:1;min-width:0;padding:20px 24px;overflow:hidden;position:relative}.ob-h1{font-size:23px;font-weight:700;letter-spacing:-.4px;margin:0 0 2px}.ob-sub{color:#5b7472;margin:0 0 14px}' +
    '.ob-card{background:#fff;border-radius:16px;box-shadow:0 1px 2px rgba(16,48,46,.06),0 6px 18px rgba(16,48,46,.05);padding:14px 16px}' +
    '.ob-hero{background:linear-gradient(120deg,#16867b,#0e5c57);color:#fff;border-radius:18px;padding:18px 22px;margin-bottom:12px}.ob-hero small{color:#bfe6e1}.ob-hero h2{font-size:22px;margin:3px 0 4px;letter-spacing:-.4px;line-height:1.2}' +
    '.ob-kp{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:10px}.ob-kp .ob-card{display:flex;gap:11px;align-items:center;padding:12px 14px}.ob-kp i{width:36px;height:36px;border-radius:11px;background:#ff8a6b;color:#fff;display:grid;place-items:center}.ob-kp b{font-size:21px;display:block;line-height:1.1}' +
    '.ob-row{display:grid;grid-template-columns:1.25fr 1fr;gap:10px}' +
    '.ob-pill{display:inline-flex;align-items:center;gap:5px;border-radius:20px;padding:2px 9px;font-size:11px;font-weight:600;border:1px solid}.ob-pill:before{content:"";width:6px;height:6px;border-radius:50%;background:currentColor}' +
    '.ob-hi{color:#c8233f;background:#fdecef;border-color:#f6c4cd}.ob-mo{color:#a85b00;background:#fff5e2;border-color:#f6dca8}.ob-lo{color:#0f7b52;background:#e6f7ef;border-color:#b6e5cf}.ob-st{color:#5b3fd1;background:#f0edff;border-color:#d8d0fb}.ob-st:before{display:none}' +
    '.ob-tbl{width:100%;border-collapse:collapse;font-size:12px}.ob-tbl th{font-size:10.5px;color:#6b8482;text-align:left;font-weight:600;letter-spacing:.3px;padding:6px 8px;text-transform:uppercase}.ob-tbl td{padding:8px;border-top:1px solid #e7efee;vertical-align:top}.ob-tbl small{display:block}' +
    '.ob-tbl tr.nw td{background:#fff8f2;animation:obin .5s ease-out}@keyframes obin{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}' +
    '.ob-btn{display:inline-flex;align-items:center;gap:6px;border-radius:10px;padding:8px 13px;font-weight:600;font-size:12.5px;border:1px solid #d5e3e1;background:#fff;color:#10302e;cursor:default}.ob-btn.pri{background:#13857a;border-color:#13857a;color:#fff}.ob-btn.off{opacity:.45}' +
    '.ob-toast{position:absolute;left:50%;bottom:16px;transform:translate(-50%,20px);background:#0f2b29;color:#fff;padding:9px 14px;border-radius:11px;display:flex;gap:8px;align-items:center;font-size:12px;opacity:0;transition:.3s;z-index:5;white-space:nowrap}.ob-toast.on{opacity:1;transform:translate(-50%,0)}.ob-toast svg{color:#47d6a0}' +
    /* student phone */
    '.ob-stu{position:absolute;inset:0;display:flex;gap:34px;align-items:center;justify-content:center;background:radial-gradient(circle at 80% 10%,#b9efe5,transparent 45%),linear-gradient(160deg,#e9f7f4,#dcefee)}' +
    '.ob-ph{width:300px;height:560px;border-radius:38px;background:#0f1a22;padding:9px;box-shadow:0 20px 50px rgba(10,50,46,.25);flex:none}.ob-scr{width:100%;height:100%;border-radius:30px;background:#f3faf8;overflow:hidden;position:relative;display:flex;flex-direction:column}' +
    '.ob-pt{display:flex;align-items:center;gap:7px;padding:14px 14px 8px}.ob-pt b{font-size:16px}.ob-pt .ob-mk{width:24px;height:24px;border-radius:7px}.ob-pt .ob-mk svg{width:14px;height:14px}' +
    '.ob-help{margin-left:auto;color:#c8233f;border:1px solid #f6c4cd;background:#fdecef;border-radius:20px;padding:2px 9px;font-size:11px;font-weight:600}.ob-av{width:26px;height:26px;border-radius:50%;background:#6d5ce8;color:#fff;font-size:10px;font-weight:700;display:grid;place-items:center}' +
    '.ob-pb{flex:1;padding:4px 14px;overflow:hidden;position:relative}.ob-ph-hero{background:linear-gradient(150deg,#16867b,#0e4f4b);border-radius:20px;color:#fff;padding:18px}.ob-ph-hero small{color:#bfe6e1}.ob-ph-hero h3{font-size:21px;line-height:1.2;margin:4px 0 6px}.ob-ph-hero p{color:#cdeae6;font-size:12px;margin:0 0 12px}' +
    '.ob-ph-hero .ob-btn{background:rgba(255,255,255,.92);border:0}.ob-strk{margin:12px 2px;color:#4b6866;font-size:12px}' +
    '.ob-tabs{display:flex;justify-content:space-around;padding:8px 6px 12px;border-top:1px solid #e3eeec;background:#fff}.ob-tabs span{font-size:10px;color:#6b8482;display:flex;flex-direction:column;align-items:center;gap:2px;padding:4px 8px;border-radius:10px}.ob-tabs span.on{background:#13857a;color:#fff}' +
    '.ob-prog{height:5px;border-radius:5px;background:#e1ecea;margin:8px 0 12px;overflow:hidden}.ob-prog i{display:block;height:100%;background:#13857a;border-radius:5px;transition:width .4s}' +
    '.ob-q{font-size:17px;font-weight:700;text-align:center;margin:6px 0 14px;line-height:1.25}.ob-faces{display:grid;grid-template-columns:repeat(4,1fr);gap:10px 4px;text-align:center}' +
    '.ob-face{display:flex;flex-direction:column;align-items:center;gap:3px;font-size:10.5px;color:#4b6866;border-radius:12px;padding:5px 0}.ob-face i{font-style:normal;font-size:30px;line-height:1;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:#fff;box-shadow:0 0 0 2px #dbe8e6}' +
    '.ob-face.on{background:#e3f4f1}.ob-face.on i{box-shadow:0 0 0 3px #13857a}' +
    '.ob-ta{background:#fff;border:1px solid #d5e3e1;border-radius:14px;min-height:118px;padding:10px 12px;font-size:12.5px;color:#10302e}' +
    '.ob-done{position:absolute;inset:0;background:#f3faf8;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;opacity:0;transition:.4s}.ob-done.in{opacity:1}.ob-done i{font-style:normal;font-size:44px}.ob-done h3{margin:8px 0 4px;font-size:19px}' +
    '.ob-bts{width:330px;flex:none}.ob-bts .ob-card{margin-bottom:10px;opacity:.35;transition:.4s}.ob-bts .ob-card.in{opacity:1;transform:none}.ob-bts h4{margin:0 0 8px;font-size:11px;letter-spacing:.6px;text-transform:uppercase;color:#13857a}' +
    '.ob-score{font-size:30px;font-weight:700;letter-spacing:-.5px}.ob-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.ob-chips span{background:#eef5f4;border-radius:8px;padding:3px 8px;font-size:11.5px}' +
    /* case page */
    '.ob-stage{display:flex;gap:4px;margin:0 0 12px}.ob-stage span{flex:1;font-size:10.5px;font-weight:600;color:#7a918f;background:#e3edec;border-radius:8px;padding:5px 8px;text-align:center;transition:.3s}.ob-stage span.dn{background:#cfece7;color:#0e5c57}.ob-stage span.cur{background:#13857a;color:#fff}' +
    '.ob-two{display:grid;grid-template-columns:1fr 1fr;gap:10px}.ob-lbl{font-size:10.5px;text-transform:uppercase;letter-spacing:.5px;color:#6b8482;font-weight:600;margin-bottom:6px}' +
    '.ob-ans{display:grid;grid-template-columns:1fr auto;gap:5px 10px;font-size:12px}.ob-ans span:nth-child(2n){font-size:16px}' +
    '.ob-seg{display:flex;gap:6px;margin:4px 0 10px}.ob-seg span{border:1px solid #d5e3e1;border-radius:9px;padding:5px 11px;font-size:12px;font-weight:600;color:#4b6866}.ob-seg span.on.h{background:#c8233f;border-color:#c8233f;color:#fff}.ob-seg span.on.m{background:#d68a00;border-color:#d68a00;color:#fff}' +
    '.ob-in{border:1px solid #d5e3e1;border-radius:10px;padding:8px 10px;min-height:52px;font-size:12px;background:#fbfdfd}' +
    '.ob-qb label{display:flex;gap:8px;align-items:flex-start;padding:6px 0;border-top:1px solid #edf3f2;font-size:12px}.ob-qb label:first-child{border-top:0}.ob-qb i{width:15px;height:15px;border-radius:4px;border:1.5px solid #a9bfbd;flex:none;margin-top:1px;display:grid;place-items:center;font-style:normal;font-size:10px;color:#fff}.ob-qb label.on i{background:#13857a;border-color:#13857a}' +
    /* consent */
    '.ob-cons{position:absolute;inset:0;background:linear-gradient(160deg,#eef7f6,#e1efed);display:flex;align-items:center;justify-content:center}.ob-cons .ob-card{width:520px;padding:22px 26px}.ob-cons h2{margin:6px 0 4px;font-size:21px}' +
    '.ob-msg{background:#f2f8f7;border-left:3px solid #13857a;border-radius:8px;padding:9px 12px;margin:10px 0;font-size:12.5px}.ob-rcpt{margin-top:12px;border:1px dashed #9fd3cb;border-radius:12px;padding:10px 12px;display:none;font-size:12px}.ob-rcpt.in{display:block;animation:obin .4s}' +
    /* chat */
    '.ob-msgs{display:flex;flex-direction:column;gap:8px;padding-top:6px}.ob-b{max-width:82%;border-radius:14px;padding:8px 11px;font-size:12px;animation:obin .35s}.ob-b.me{align-self:flex-end;background:#13857a;color:#fff;border-bottom-right-radius:4px}.ob-b.ai{background:#fff;border:1px solid #e1ecea;border-bottom-left-radius:4px}' +
    '.ob-b.live{background:#e7f7f2;border:1px solid #bfe7dc}.ob-cin{display:flex;gap:6px;padding:8px 12px;border-top:1px solid #e3eeec;background:#fff}.ob-cin span{flex:1;border:1px solid #d5e3e1;border-radius:18px;padding:6px 11px;font-size:12px;color:#10302e;min-height:30px}' +
    '.ob-ctab{display:flex;margin:0 14px 6px;background:#fff;border-radius:12px;padding:3px}.ob-ctab span{flex:1;text-align:center;font-size:11px;font-weight:600;padding:6px;border-radius:9px;color:#4b6866}.ob-ctab span.on{background:#13857a;color:#fff}' +
    '.ob-alert{background:#fff;border-radius:14px;box-shadow:0 10px 30px rgba(16,48,46,.12);padding:12px 14px;border-left:4px solid #c8233f;opacity:0;transform:translateY(8px);transition:.4s}.ob-alert.in{opacity:1;transform:none}' +
    /* analysis */
    '.ob-bars{display:flex;flex-direction:column;gap:8px}.ob-bar{display:grid;grid-template-columns:150px 1fr 30px;align-items:center;gap:8px;font-size:11.5px}.ob-bar span:first-child{text-align:right;color:#4b6866}.ob-bar i{display:block;height:12px;border-radius:7px;width:0;transition:width .9s cubic-bezier(.3,.7,.3,1)}' +
    '.ob-ax.drawn .ob-bar i{width:var(--w)}.ob-tabs2{display:flex;gap:4px;margin-bottom:10px}.ob-tabs2 span{padding:5px 11px;border-radius:9px;font-size:12px;color:#4b6866}.ob-tabs2 span.on{background:#13857a;color:#fff;font-weight:600}' +
    '.ob-spark path{fill:none;stroke-width:2.2;stroke-linecap:round;stroke-dasharray:600;stroke-dashoffset:600;transition:stroke-dashoffset 1.4s ease-out}.ob-ax.drawn .ob-spark path{stroke-dashoffset:0}';
  CSS += '' +
    '.ob-root svg.ob-fc{width:118px;height:118px}.ob-cam{height:150px;border-radius:18px;background:linear-gradient(160deg,#d8eeea,#aed8d1);display:grid;place-items:center;position:relative;overflow:hidden;margin:6px 0 8px}.ob-camh{display:flex;gap:6px;align-items:center;color:#4b6866;font-size:12px}' +
    '.ob-scan{position:absolute;left:0;right:0;height:3px;background:#13857a;box-shadow:0 0 14px #13857a;top:0;animation:obscan 1.1s linear infinite}@keyframes obscan{to{top:100%}}' +
    '.ob-cb{display:flex;gap:8px;align-items:flex-start;font-size:11.5px;color:#33504e}.ob-cb i{width:15px;height:15px;border-radius:4px;border:1.5px solid #a9bfbd;flex:none;margin-top:1px;display:grid;place-items:center;font-style:normal;font-size:10px;color:#fff}.ob-cb.on i{background:#13857a;border-color:#13857a}' +
    '.ob-sfb{display:flex;flex-wrap:wrap;gap:6px;margin-top:9px}.ob-sfb .ob-btn{padding:6px 9px;font-size:11.5px}.ob-res{background:#fff;border-radius:14px;padding:10px 12px;border:1px solid #e1ecea;margin-top:9px;display:none}.ob-res.in{display:block;animation:obin .4s}' +
    '.ob-link{color:#c8233f;font-size:11.5px;text-decoration:underline}.ob-ul{margin:0;padding:0;list-style:none;font-size:12px}.ob-ul li{display:flex;gap:7px;padding:3px 0}.ob-ul li svg{color:#13857a;margin-top:2px}' +
    '.ob-hc{background:#fff;border-radius:14px;padding:9px 11px;margin-bottom:8px;border:1px solid #e1ecea;font-size:11.5px}.ob-hc .ob-ans{font-size:11px;gap:2px 8px;margin:6px 0}.ob-hc .ob-ans span:nth-child(2n){font-size:11px}.ob-hh{display:flex;justify-content:space-between;align-items:baseline}' +
    '.ob-sm{display:flex;align-items:center;gap:6px;border-top:1px solid #edf3f2;padding-top:6px;margin-top:6px}.ob-sm .ob-link{margin-left:auto}' +
    '.ob-qr{display:flex;flex-wrap:wrap;gap:5px;margin-top:2px}.ob-qr span{border:1px solid #bfe0da;background:#fff;color:#0e5c57;border-radius:14px;padding:3px 9px;font-size:11px}.ob-qr span.on{background:#13857a;color:#fff}' +
    '.ob-mic{display:none;align-items:center;gap:6px;font-size:11px;color:#13857a;font-weight:600}.ob-mic.in{display:flex}.ob-mic i{width:9px;height:9px;border-radius:50%;background:#e5484d;animation:obp 1s infinite}@keyframes obp{50%{opacity:.25}}' +
    '.ob-chd{display:flex;align-items:center;gap:8px;background:#fff;border-radius:12px;padding:7px 9px;margin-bottom:4px}.ob-chd .ob-btn{margin-left:auto;padding:5px 8px;font-size:11px}' +
    '.ob-inc{position:absolute;left:12px;right:12px;top:54px;background:#fff;border-radius:18px;box-shadow:0 16px 40px rgba(0,0,0,.28);padding:14px;text-align:center;transform:translateY(-16px);opacity:0;transition:.4s;z-index:3}.ob-inc.in{opacity:1;transform:none}' +
    '.ob-call{position:absolute;inset:0;background:#0d1c22;display:flex;flex-direction:column;opacity:0;transition:.45s;z-index:4;color:#fff}.ob-call.in{opacity:1}.ob-call small{color:#a9c9c5}' +
    '.ob-rv{flex:1;display:grid;place-items:center;background:radial-gradient(circle at 50% 42%,#2f6c66,#0d1c22 75%);position:relative}.ob-rv svg.ob-fc{width:170px;height:170px}' +
    '.ob-self{position:absolute;right:10px;top:50px;width:78px;height:104px;border-radius:12px;background:linear-gradient(160deg,#7c6cf0,#3b2f96);display:grid;place-items:center;border:2px solid rgba(255,255,255,.55)}.ob-self svg.ob-fc{width:66px;height:66px}' +
    '.ob-ctop{position:absolute;left:0;right:0;top:0;padding:14px;display:flex;justify-content:space-between;align-items:flex-start}.ob-rec{background:rgba(255,255,255,.14);border-radius:10px;padding:2px 8px;font-size:10.5px}' +
    '.ob-ctl{display:flex;justify-content:center;gap:14px;padding:12px 0 18px}.ob-ctl span{width:42px;height:42px;border-radius:50%;background:rgba(255,255,255,.16);display:grid;place-items:center;color:#fff}.ob-ctl span.end{background:#e5484d}' +
    '.ob-doc{position:absolute;inset:0;background:#eef5f4;display:flex;flex-direction:column}.ob-dtop{display:flex;align-items:center;gap:10px;padding:12px 22px;background:linear-gradient(90deg,#0f4f4b,#0b3b39);color:#fff}.ob-dtop b{font-size:17px}.ob-dtop small{color:#9cc7c2}' +
    '.ob-dbody{flex:1;display:grid;grid-template-columns:250px 1fr;gap:12px;padding:16px 22px;min-height:0}.ob-dl>div{padding:9px 11px;border-radius:11px;margin-bottom:7px;background:#fff;border:1px solid #e1ecea}.ob-dl>div.on{border-color:#13857a;box-shadow:0 0 0 1px #13857a}.ob-dl small{display:block}' +
    '.ob-sts{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 10px}.ob-sts span{border:1px solid #d5e3e1;border-radius:9px;padding:5px 10px;font-size:11.5px;font-weight:600;color:#4b6866;transition:.25s}.ob-sts span.on{background:#13857a;color:#fff;border-color:#13857a}.ob-sts span.bad.on{background:#c8233f;border-color:#c8233f}' +
    '.ob-file{display:none;align-items:center;gap:6px;border:1px dashed #9fd3cb;border-radius:10px;padding:5px 9px;font-size:11.5px;margin-top:8px;width:max-content}.ob-file.in{display:flex;animation:obin .35s}' +
    '.ob-tl>div{display:flex;gap:9px;font-size:12px;padding:6px 0;border-top:1px solid #edf3f2;animation:obin .4s}.ob-tl>div:first-child{border-top:0}.ob-tl b{min-width:118px}';


  var IC = {
    smile: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
    chart: '<path d="M4 19V5M4 19h16M8 15l3-4 3 2 5-6"/>', clip: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 11h6M9 15h4"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>', steth: '<path d="M6 3v6a4 4 0 0 0 8 0V3M10 13v3a4 4 0 0 0 8 0v-2"/><circle cx="18" cy="12" r="2"/>',
    cap: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>', users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14.5a5 5 0 0 1 4.5 5"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
    ok: '<path d="m5 12 5 5 9-10"/>', mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>', arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    home: '<path d="M4 11 12 4l8 7v9H4z"/>', journey: '<path d="M4 19V5M4 19h16M8 15l3-4 3 2 5-6"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3z"/>', end: '<path d="M3 14c5-5 13-5 18 0l-2 3-4-1v-3a10 10 0 0 0-6 0v3l-4 1z"/>',
    cam: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>', file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    heart: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>', lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', send: '<path d="m4 12 16-8-6 16-2-7z"/>'
  };
  function ic(k) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IC[k] + '</svg>'; }
  var MARK = '<span class="ob-mk">' + ic('smile') + '</span>';
  var FACES = [['😄', 'Great'], ['🙂', 'Happy'], ['😐', 'Okay'], ['😟', 'Worried'], ['😢', 'Sad'], ['😫', 'Stressed'], ['😠', 'Angry'], ['😣', 'Very upset']];
  var QS = [['How are you feeling today?', 5], ['How did you sleep last night?', 4], ['How are things with your friends?', 1], ['How is schoolwork feeling?', 5], ['How are things at home?', 2]];
  var CONCERN = 'Exams next week and I can\'t sleep. I keep thinking I will fail.';
  var NAV = [['dash', 'grid', 'Dashboard'], ['all', 'clip', 'All check-ins'], ['l1', 'clip', 'First-level review', '1'], ['l2', 'chat', 'Second-level counselling'], ['ref', 'steth', 'Referrals'], ['tr', 'heart', 'Treatment & recovery'], ['chat', 'chat', 'Student chat'], ['stu', 'cap', 'Students'], ['ax', 'chart', 'Analysis'], ['set', 'gear', 'Settings']];
  var STAGES = ['Check-in', 'First-level review', 'Counselling', 'Parent consent', 'Referred', 'Recovered'];
  /* illustrated faces (no real people) */
  function face(sk, hr, m) {
    return '<svg class="ob-fc" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="64" r="38" fill="' + sk + '"/><path d="M21 62c-2-30 17-44 39-44s41 14 39 44c-8-14-22-20-39-20s-31 6-39 20z" fill="' + hr + '"/>' +
      '<circle cx="46" cy="67" r="4" fill="#2a1a12"/><circle cx="74" cy="67" r="4" fill="#2a1a12"/><circle cx="38" cy="80" r="5" fill="#f19a8b" opacity=".45"/><circle cx="82" cy="80" r="5" fill="#f19a8b" opacity=".45"/>' +
      (m === 'w' ? '<path d="M39 57l13 3M81 57l-13 3" stroke="#2a1a12" stroke-width="3" stroke-linecap="round"/><path d="M50 88q10-6 20 0" stroke="#2a1a12" stroke-width="3" fill="none" stroke-linecap="round"/>'
        : '<path d="M46 83q14 12 28 0" stroke="#2a1a12" stroke-width="3" fill="none" stroke-linecap="round"/>') + '</svg>';
  }
  var NORA = function (m) { return face('#c98d64', '#2b1d16', m); }, SARA = function () { return face('#e8b48f', '#5a3522', 's'); };

  function url(a, h) { var d = a.root.closest && a.root.closest('.dm'); var u = d && d.querySelector('.dm-url'); if (u) u.textContent = h; }
  function toast(a, txt) { var t = a.$('[data-k=toast]'); t.innerHTML = ic('ok') + '<span>' + txt + '</span>'; t.classList.remove('on'); void t.offsetWidth; t.classList.add('on'); }
  function shell(a, html) { a.$('[data-k=toast]').classList.remove('on'); a.$('[data-k=stage]').innerHTML = html; }
  function staff(a, k, title, sub, body) {
    url(a, 'orbi.shagunlabs.com/staff');
    shell(a, '<div class="ob"><aside class="ob-side"><div class="ob-logo">' + MARK + '<b>orbi</b></div><div class="ob-sch">Greenfield School</div><nav class="ob-nav">' +
      NAV.map(function (n) { return '<a class="' + (n[0] === k ? 'on' : '') + '" data-n="' + n[0] + '">' + ic(n[1]) + n[2] + (n[3] ? '<em>' + n[3] + '</em>' : '') + '</a>'; }).join('') +
      '</nav><div class="ob-who"><i>SR</i><div><b>Ms. Sara Rao</b><small>Wellbeing lead</small></div></div></aside><section class="ob-main"><h1 class="ob-h1">' + title + '</h1><p class="ob-sub">' + sub + '</p>' + body + '</section></div>');
  }
  function phone(body, tab, side) {
    return '<div class="ob-stu"><div class="ob-ph"><div class="ob-scr"><div class="ob-pt">' + MARK + '<b>orbi</b><span class="ob-help">Help</span><span class="ob-av">NS</span></div><div class="ob-pb" data-k="pb">' + body + '</div>' +
      '<div class="ob-tabs">' + [['home', 'Home'], ['smile', 'Check in'], ['clock', 'History'], ['chat', 'Chat'], ['journey', 'Journey']].map(function (t) { return '<span class="' + (t[1] === tab ? 'on' : '') + '">' + ic(t[0]) + t[1] + '</span>'; }).join('') + '</div></div></div>' + (side || '') + '</div>';
  }
  function student(a, body, tab, side) { url(a, 'orbi.shagunlabs.com/me'); shell(a, phone(body, tab, side)); }
  function stage(n) { return '<div class="ob-stage">' + STAGES.map(function (s, i) { return '<span class="' + (i < n ? 'dn' : i === n ? 'cur' : '') + '">' + (i < n ? '✓ ' : '') + s + '</span>'; }).join('') + '</div>'; }
  function qView(i) {
    return '<small>Question ' + (i + 1) + ' of 5</small><div class="ob-prog"><i style="width:' + (i * 20) + '%" data-k="prog"></i></div><div class="ob-q">' + QS[i][0] + '</div><div class="ob-faces">' +
      FACES.map(function (f, j) { return '<span class="ob-face" data-k="f' + j + '"><i>' + f[0] + '</i>' + f[1] + '</span>'; }).join('') + '</div>';
  }
  var BTS = '<div class="ob-bts"><div class="ob-card" data-k="b1"><h4>Behind the scenes · staff only</h4><div style="display:flex;align-items:baseline;gap:10px"><span class="ob-score" data-k="score">0</span><small>/100 wellbeing</small><span class="ob-pill ob-hi" style="margin-left:auto">High risk</span></div>' +
    '<small>Worked out by Orbi from the five answers and the words in the note.</small><div class="ob-chips"><span>Exam stress</span><span>Sleep problems</span><span>Anxiety and worry</span></div></div>' +
    '<div class="ob-card" data-k="b2"><h4>Sent automatically</h4><div style="display:flex;gap:8px;align-items:center">' + ic('mail') + '<span>Email to the first-level counsellors with a link to the case and the selfie mood hint</span></div></div></div>';
  function side(k, h, items) { return '<div class="ob-bts"><div class="ob-card" data-k="' + k + '"><h4>' + h + '</h4><ul class="ob-ul">' + items.map(function (x) { return '<li>' + ic('ok') + '<span>' + x + '</span></li>'; }).join('') + '</ul></div></div>'; }
  function add(a, k, c) { var e = a.$('[data-k=' + k + ']'); if (e) e.classList.add(c || 'in'); }
  function tickCb(a, k) { return a.click('[data-k=' + k + ']').then(function () { var l = a.$('[data-k=' + k + ']'); l.classList.add('on'); l.querySelector('i').textContent = '✓'; return a.wait(220); }); }

  var scene = {
    id: 'ob', music: 'calm', title: 'Orbi', host: 'orbi.shagunlabs.com', url: 'https://orbi.shagunlabs.com/', w: 1000, h: 600,
    outro: { recap: 'an optional selfie mood check, a one-minute daily check-in with smileys, a check-in history for every student, an automatic risk score, first-level review with other assessments, second-level counselling with a question bank, parent consent by email, doctor referrals with treatment and recovery tracking, an AI wellbeing buddy with voice, live chat and video calls with counsellors, and analysis by issue, grade and time', chips: ['Selfie mood, optional', 'One-minute check-in', 'Check-in history', 'Automatic risk score', 'Two-level counselling', 'Other assessments', 'Parent consent', 'Doctor portal and recovery', 'AI buddy with voice', 'Live chat and video calls', 'Analysis and CSV export'] },
    init: function (app) {
      app.innerHTML = '<style>' + CSS + '</style><div data-k="stage" class="ob-root"></div><div class="ob-toast" data-k="toast"></div>';
    },
    steps: [
      { t: 'A one-minute daily check-in', d: 'Students sign in with Google or an email code and see a calm, friendly home.', ms: 7000,
        n: 'Meet Orbi, a student wellbeing portal for schools. Students sign in with Google or a one-time email code, on any phone or laptop. Every day, Orbi asks one simple thing: how are you today? A check-in takes about a minute.',
        run: function (a) {
          student(a, '<div class="ob-ph-hero"><small>Good morning</small><h3>Nora, how are you today?</h3><p>A one-minute check-in helps your counsellors look out for you.</p><span class="ob-btn" data-k="start">Start today\'s check-in ' + ic('arrow') + '</span></div><p class="ob-strk">🔥 4 check-ins in a row. Nice going!</p>' +
            '<div class="ob-card" style="padding:10px 12px;margin-bottom:8px"><small>Your last check-in</small><div>Monday · feeling <b>Okay</b> 😐</div></div><div class="ob-card" style="padding:10px 12px;display:flex;gap:8px;align-items:center">' + ic('cam') + '<div><b>Selfie mood</b><small style="display:block">Let Orbi read your mood from a selfie</small></div></div>', 'Home');
          return a.wait(700).then(function () { return a.moveTo('[data-k=start]'); }).then(function () { return a.wait(1400); });
        } },
      { t: 'Selfie mood, first and optional', d: 'Step 1 of the check-in: an AI mood hint from a selfie. The photo is never stored, and students can skip or delete it.', ms: 11000,
        n: 'The check-in can start with an optional selfie. The student agrees, takes a selfie or chooses a photo, or simply skips. Orbi\'s AI reads the expression and gives a gentle hint: you look a little worried. The photo itself is never stored, the hint never changes the risk level, and students can delete any reading.',
        run: function (a) {
          student(a, '<small>Step 1 · optional</small><div class="ob-q" style="margin:2px 0 4px">First, a quick selfie?</div><div class="ob-cam" data-k="cam"><span class="ob-camh">' + ic('cam') + 'Camera preview</span></div>' +
            '<label class="ob-cb" data-k="ok"><i></i>I agree to Orbi reading my mood from this photo. The photo is not saved.</label>' +
            '<div class="ob-sfb" data-k="btns"><span class="ob-btn pri" data-k="snap">' + ic('cam') + ' Take a selfie</span><span class="ob-btn">Choose a photo</span><span class="ob-btn">Skip</span></div>' +
            '<div class="ob-res" data-k="res"><b>😟 You look worried.</b><div style="font-size:12px;margin:3px 0 5px">You look a little worried today. That is okay, and thank you for sharing.</div><small>AI hint, not a diagnosis · photo not stored</small>' +
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px"><span class="ob-link">Delete this selfie mood</span><span class="ob-btn pri">Next ' + ic('arrow') + '</span></div></div>', 'Check in',
            side('s1', 'Private by design', ['Only with the student\'s consent, and it can be skipped', 'The photo is read once and never stored', 'An AI hint, not a diagnosis. It never changes the risk', 'Students can delete any reading', 'Turned on or off by the school in Settings']));
          return a.wait(500).then(function () { return tickCb(a, 'ok'); }).then(function () { return a.click('[data-k=snap]'); })
            .then(function () { a.$('[data-k=cam]').innerHTML = NORA('w') + '<span class="ob-scan"></span>'; add(a, 's1'); return a.wait(1500); })
            .then(function () { var s = a.$('.ob-scan'); if (s) s.remove(); a.$('[data-k=btns]').style.display = 'none'; add(a, 'res'); return a.wait(2200); });
        } },
      { t: 'Five questions, tap a face', d: 'Smileys instead of forms, so even young children can answer.', ms: 9500,
        n: 'Then five quick questions, each answered with a face. Great, happy, okay, worried, sad, stressed. It works for a seven-year-old and for a senior student alike. Here, Nora is feeling stressed, slept badly, and is worried about schoolwork.',
        run: function (a) {
          student(a, qView(0), 'Check in');
          var i = 0;
          function one() {
            if (i > 4) return Promise.resolve();
            a.$('[data-k=pb]').innerHTML = qView(i);
            var pick = QS[i][1];
            return a.wait(350).then(function () { return a.click('[data-k=f' + pick + ']'); }).then(function () { a.$('[data-k=f' + pick + ']').classList.add('on'); a.$('[data-k=prog]').style.width = ((i + 1) * 20) + '%'; i++; return a.wait(450); }).then(one);
          }
          return one();
        } },
      { t: 'Say what is on your mind', d: 'An optional note. Orbi scores the answers and the words, and alerts the right people.', ms: 11000,
        n: 'Then an optional note, in the student\'s own words. Behind the scenes, Orbi works out a wellbeing score and a risk level from the answers and from the words in the note, like exams and sleep. A high or moderate result emails the first-level counsellors straight away, with a link to the case.',
        run: function (a) {
          student(a, '<small>Last step</small><div class="ob-prog"><i style="width:100%"></i></div><div class="ob-q">Anything on your mind?</div><div class="ob-ta" data-k="ta"></div><div style="margin-top:12px;text-align:right"><span class="ob-btn pri" data-k="send">Send to my counsellors</span></div>' +
            '<div class="ob-done" data-k="done"><i>💚</i><h3>Thank you, Nora</h3><small>Your counsellors will look at this today. If you need someone now, tap Help.</small></div>', 'Check in', BTS);
          return a.type('[data-k=ta]', CONCERN, 26).then(function () { return a.click('[data-k=send]'); })
            .then(function () { add(a, 'done'); add(a, 'b1'); return a.count('[data-k=score]', 34, 700); })
            .then(function () { return a.wait(600); }).then(function () { add(a, 'b2'); return a.wait(1500); });
        } },
      { t: 'Every check-in, kept for the student', d: 'History shows the day, date and time, the check-in number, every answer and the selfie mood.', ms: 9500,
        n: 'Students can look back, too. History lists every check-in with the day, date and time, which check-in it was, the wellbeing score, each question with the answer given, what they wrote, and the selfie mood. Any selfie mood can be deleted, right here.',
        run: function (a) {
          var ans = function (p) { return '<div class="ob-ans">' + QS.map(function (q, i) { return '<span>' + q[0] + '</span><span>' + FACES[p[i]][0] + ' ' + FACES[p[i]][1] + '</span>'; }).join('') + '</div>'; };
          student(a, '<div class="ob-q" style="text-align:left;font-size:16px;margin:2px 0 8px">Check-in history</div>' +
            '<div class="ob-hc"><div class="ob-hh"><b>Tuesday, 23 Dec · 08:12</b><span class="ob-pill ob-hi">34</span></div><small>Check-in 12 of 12</small>' + ans(QS.map(function (q) { return q[1]; })) +
            '<small>What I wrote: “' + CONCERN + '”</small><div class="ob-sm">😟 <span>Selfie mood: <b>Worried</b></span><span class="ob-link">Delete</span></div></div>' +
            '<div class="ob-hc" data-k="h2"><div class="ob-hh"><b>Monday, 22 Dec · 07:58</b><span class="ob-pill ob-mo">58</span></div><small>Check-in 11 of 12</small><div class="ob-sm" data-k="sm2">🙂 <span>Selfie mood: <b>Happy</b></span><span class="ob-link" data-k="del">Delete</span></div></div>', 'History',
            side('s1', 'Check-in history', ['Day, date and time of every check-in', 'Check-in number, like 12 of 12', 'Each question with the answer given', 'What the student wrote', 'Selfie moods, which students can delete']));
          return a.wait(600).then(function () { add(a, 's1'); return a.click('[data-k=del]'); })
            .then(function () { a.$('[data-k=sm2]').innerHTML = '<small>Selfie mood deleted. The photo was never kept.</small>'; toast(a, 'Selfie mood deleted'); return a.wait(2200); });
        } },
      { t: 'The counsellor\'s dashboard', d: 'Check-ins, average wellbeing, open cases and what needs attention first.', ms: 8500,
        n: 'Now the counsellor\'s side. The menu follows the process, from all check-ins to first-level review, second-level counselling, referrals, and treatment and recovery. The dashboard shows check-ins, average wellbeing and open cases, and Nora\'s check-in arrives at the top.',
        run: function (a) {
          staff(a, 'dash', 'Dashboard', 'Greenfield School · last 30 days',
            '<div class="ob-hero"><small>Good morning, Sara</small><h2><span data-k="ci">0</span> check-ins this month. Average wellbeing is <span data-k="avg">0</span>/100.</h2><small>21 were high risk · 18 cases are open</small></div>' +
            '<div class="ob-kp"><div class="ob-card"><i>' + ic('clip') + '</i><div><b data-k="k1">0</b><small>First-level review</small></div></div><div class="ob-card"><i>' + ic('chat') + '</i><div><b>9</b><small>Second-level counselling</small></div></div><div class="ob-card"><i>' + ic('heart') + '</i><div><b>5</b><small>In treatment</small></div></div></div>' +
            '<div class="ob-card" style="padding:8px 8px 2px"><table class="ob-tbl"><tr><th>Student</th><th>Submitted</th><th>System</th><th>Stage</th></tr><tbody data-k="rows">' +
            '<tr><td><b>Omar Haddad</b><small>Grade 7 A</small></td><td>Yesterday, 14:10</td><td><span class="ob-pill ob-mo">Moderate</span></td><td><span class="ob-pill ob-st">First-level review</span></td></tr>' +
            '<tr><td><b>Lily Chen</b><small>Grade 11 C</small></td><td>Yesterday, 09:32</td><td><span class="ob-pill ob-lo">Low</span></td><td><span class="ob-pill ob-st">Closed</span></td></tr></tbody></table></div>');
          return a.count('[data-k=ci]', 412, 800).then(function () { return a.count('[data-k=avg]', 71, 500); }).then(function () { return a.count('[data-k=k1]', 6, 400); })
            .then(function () { a.$('[data-k=rows]').insertAdjacentHTML('afterbegin', '<tr class="nw" data-k="nora"><td><b>Nora Shah</b><small>Grade 9 B · “Exams next week and I can\'t sleep…”</small></td><td>Today, 08:12</td><td><span class="ob-pill ob-hi">High</span></td><td><span class="ob-pill ob-st">First-level review</span></td></tr>'); a.$('[data-k=k1]').textContent = '7'; return a.wait(600); })
            .then(function () { return a.moveTo('[data-k=nora]'); }).then(function () { return a.wait(1200); });
        } },
      { t: 'First-level review', d: 'System assessment, the selfie hint and other tests, then the counsellor\'s own view. All are kept.', ms: 11000,
        n: 'A first-level counsellor opens the case. Orbi\'s system assessment and the selfie mood hint sit next to Other assessment, where the counsellor ticks the tests they used, like SCARED or exam stress. Their own risk level and comment are kept separately, and moderate or high cases move to second-level counselling, with an email to that team.',
        run: function (a) {
          staff(a, 'l1', 'Nora Shah · Grade 9 B', 'Check-in 12 · today at 08:12', stage(1) +
            '<div class="ob-two"><div class="ob-card"><div class="ob-lbl">System assessment</div><span class="ob-pill ob-hi">High risk</span> <small>score 34 · exam stress, sleep</small><div style="font-size:18px;letter-spacing:4px;margin:6px 0 0">' + QS.map(function (q) { return FACES[q[1]][0]; }).join('') + '</div>' +
            '<div class="ob-msg" style="margin:6px 0 8px">“' + CONCERN + '”</div><div class="ob-lbl">Selfie mood · AI hint, not a diagnosis</div><div>😟 <b>Worried</b> <small>· 78% sure · photo not stored</small></div></div>' +
            '<div class="ob-card ob-qb"><div class="ob-lbl">Other assessment · tests done</div>' + ['SCARED', 'Exam stress', 'Sleep problems', 'YP-CORE', 'Self-esteem'].map(function (q, i) { return '<label data-k="t' + i + '"><i></i>' + q + '</label>'; }).join('') + '<small>+ Add a new test type</small></div></div>' +
            '<div class="ob-card" style="margin-top:10px"><div class="ob-lbl">Counsellor assessment</div><div style="display:flex;gap:12px;align-items:center"><div class="ob-seg" style="margin:0"><span>Low</span><span class="m">Moderate</span><span class="h" data-k="rh">High</span></div><div class="ob-in" data-k="cm" style="flex:1;min-height:34px"></div><span class="ob-btn pri" data-k="save">Save and send on</span></div></div>');
          return a.wait(400).then(function () { return tickCb(a, 't0'); }).then(function () { return tickCb(a, 't1'); }).then(function () { return tickCb(a, 't2'); })
            .then(function () { return a.click('[data-k=rh]'); }).then(function () { add(a, 'rh', 'on'); return a.type('[data-k=cm]', 'Exam anxiety, three weeks of poor sleep. Call today.', 26); })
            .then(function () { return a.click('[data-k=save]'); }).then(function () { a.$$('.ob-stage span').forEach(function (s, i) { s.className = i < 2 ? 'dn' : i === 2 ? 'cur' : ''; }); toast(a, 'Saved. Second-level counsellors were emailed'); return a.wait(1800); });
        } },
      { t: 'Second-level counselling', d: 'A call with questions from the school\'s question bank, notes and a new risk level.', ms: 10500,
        n: 'A second-level counsellor calls Nora. They pick questions from the school\'s own question bank, record notes, and set a new risk level. If the risk is still high, one click sends a consent link to the parent and the student, with a message for the parents.',
        run: function (a) {
          staff(a, 'l2', 'Counselling session', 'Nora Shah · Grade 9 B · phone call', stage(2) +
            '<div class="ob-two"><div class="ob-card ob-qb"><div class="ob-lbl">Question bank</div>' +
            ['Have you felt like this for more than two weeks?', 'Do you have someone you can talk to at home?', 'Have you had thoughts of hurting yourself?', 'What usually helps you relax?'].map(function (q, i) { return '<label data-k="q' + i + '"><i></i>' + q + '</label>'; }).join('') + '</div>' +
            '<div class="ob-card"><div class="ob-lbl">Session notes</div><div class="ob-in" data-k="nt"></div><div class="ob-lbl" style="margin-top:10px">New risk</div><div class="ob-seg"><span>Low</span><span class="m">Moderate</span><span class="h" data-k="nh">High</span></div>' +
            '<span class="ob-btn pri" data-k="ask">' + ic('mail') + ' Ask parent for consent</span></div></div>');
          return a.wait(300).then(function () { return tickCb(a, 'q0'); }).then(function () { return tickCb(a, 'q1'); }).then(function () { return tickCb(a, 'q3'); })
            .then(function () { return a.type('[data-k=nt]', 'Not sleeping for 3 weeks. Talks to her aunt. Suggest a doctor visit.', 24); })
            .then(function () { return a.click('[data-k=nh]'); }).then(function () { add(a, 'nh', 'on'); return a.click('[data-k=ask]'); })
            .then(function () { a.$$('.ob-stage span').forEach(function (s, i) { s.className = i < 3 ? 'dn' : i === 3 ? 'cur' : ''; }); toast(a, 'Consent link emailed to the parent and to Nora'); return a.wait(1800); });
        } },
      { t: 'Parent consent, then a doctor', d: 'Parents read the counsellor\'s message and give consent online. The case is referred.', ms: 10500,
        n: 'The parent opens the link on their phone, reads the counsellor\'s message and the school\'s contact details, and gives consent, with a printable receipt. Back at school, the counsellor refers Nora to an outside doctor from the school\'s own list, and every step is recorded.',
        run: function (a) {
          url(a, 'orbi.shagunlabs.com/consent/…');
          shell(a, '<div class="ob-cons"><div class="ob-card"><span style="display:flex;gap:8px;align-items:center">' + MARK + '<b>Greenfield School · Wellbeing team</b></span><h2>Consent for Nora Shah</h2><small>Requested by Ms. Sara Rao, Wellbeing lead</small>' +
            '<div class="ob-msg"><b>Message for parents.</b> Nora has been finding exams very stressful and is not sleeping well. We would like her to see a specialist. Please call us on 04 000 0000 with any questions.</div>' +
            '<div style="display:flex;gap:8px"><span class="ob-btn pri" data-k="yes">I give consent</span><span class="ob-btn">I do not consent</span></div><div class="ob-rcpt" data-k="rc">✓ Consent recorded today at 18:40 · <u>Print receipt</u></div></div></div>');
          return a.wait(900).then(function () { return a.click('[data-k=yes]'); }).then(function () { add(a, 'rc'); return a.wait(1500); })
            .then(function () {
              staff(a, 'ref', 'Refer to an outside doctor', 'Nora Shah · consent granted by parent', stage(4) +
                '<div class="ob-card" style="padding:8px 8px 2px"><table class="ob-tbl"><tr><th>Doctor</th><th>Specialties</th><th></th></tr>' +
                '<tr data-k="d0"><td><b>Dr. Leila Nasser</b><small>Al Noor Clinic</small></td><td>Child and adolescent psychiatry, sleep</td><td><span class="ob-btn pri" data-k="ref">Refer</span></td></tr>' +
                '<tr><td><b>Dr. Omar Aziz</b><small>Lakeside Medical</small></td><td>Clinical psychology, anxiety</td><td><span class="ob-btn">Refer</span></td></tr></table></div>');
              return a.wait(700);
            }).then(function () { return a.click('[data-k=ref]'); })
            .then(function () { a.$$('.ob-stage span').forEach(function (s, i) { s.className = i < 5 ? 'dn' : ''; }); a.$('[data-k=ref]').textContent = 'Referred'; add(a, 'ref', 'off'); toast(a, 'Referred to Dr. Leila Nasser. Parent informed'); return a.wait(1800); });
        } },
      { t: 'Treatment and recovery', d: 'The doctor posts progress and reports in their own portal, until recovery closes the cycle.', ms: 12000,
        n: 'The outside doctor signs in with an email code to their own portal, and sees only the students referred to them. They post progress, from initial and in progress to recovering, recovered eighty percent, and fully recovered, or not improving, with notes and a report. Counsellors see every update, and full recovery closes the cycle, with its length recorded.',
        run: function (a) {
          url(a, 'orbi.shagunlabs.com/doctor');
          var ST = [['Initial'], ['In progress'], ['Recovering'], ['Recovered 80%'], ['Fully recovered'], ['Not improving', 'bad']];
          shell(a, '<div class="ob-doc"><div class="ob-dtop">' + MARK + '<b>orbi</b><span>Doctor portal</span><span style="margin-left:auto;text-align:right">Dr. Leila Nasser<small style="display:block">Al Noor Clinic</small></span></div><div class="ob-dbody">' +
            '<div class="ob-dl"><div class="ob-lbl">My referred students</div><div class="on"><b>Nora Shah</b><small>Grade 9 B · Greenfield School</small><span class="ob-pill ob-st" data-k="cur">In progress</span></div><div><b>Omar Haddad</b><small>Grade 7 A</small><span class="ob-pill ob-st">Recovering</span></div><div><b>Lily Chen</b><small>Grade 11 C</small><span class="ob-pill ob-lo">Fully recovered</span></div></div>' +
            '<div class="ob-card"><div class="ob-lbl">Treatment progress · Nora Shah</div><div class="ob-sts">' + ST.map(function (s, i) { return '<span data-k="st' + i + '" class="' + (s[1] || '') + (i === 1 ? ' on' : '') + '">' + s[0] + '</span>'; }).join('') + '</div>' +
            '<div class="ob-in" data-k="dn" style="min-height:40px"></div><div style="display:flex;gap:8px;align-items:center;margin-top:8px"><span class="ob-btn" data-k="att">' + ic('file') + ' Attach report</span><span class="ob-file" data-k="fl">' + ic('file') + ' sleep-review.pdf</span><span class="ob-btn pri" data-k="post" style="margin-left:auto">Post update</span></div>' +
            '<div class="ob-lbl" style="margin-top:12px">Updates</div><div class="ob-tl" data-k="tl"><div><b>8 Dec · In progress</b><span>Weekly sessions started. Sleep routine plan.</span></div><div><b>2 Dec · Initial</b><span>First visit. Exam anxiety and insomnia.</span></div></div></div></div></div>');
          var pick = function (i) { a.$$('.ob-sts span').forEach(function (s, j) { s.classList.toggle('on', j === i); }); };
          return a.wait(500).then(function () { return a.click('[data-k=st3]'); }).then(function () { pick(3); return a.type('[data-k=dn]', 'Sleeping 7 hours most nights. Calmer before tests.', 24); })
            .then(function () { return a.click('[data-k=att]'); }).then(function () { add(a, 'fl'); return a.click('[data-k=post]'); })
            .then(function () { a.$('[data-k=tl]').insertAdjacentHTML('afterbegin', '<div><b>20 Dec · Recovered 80%</b><span>Sleeping 7 hours most nights. Calmer before tests. 📎 Report</span></div>'); a.$('[data-k=cur]').textContent = 'Recovered 80%'; return a.wait(800); })
            .then(function () { return a.click('[data-k=st4]'); }).then(function () { pick(4); return a.click('[data-k=post]'); })
            .then(function () { a.$('[data-k=tl]').insertAdjacentHTML('afterbegin', '<div><b>23 Dec · Fully recovered</b><span>Discharged. Follow-up at school if needed.</span></div>'); a.$('[data-k=cur]').className = 'ob-pill ob-lo'; a.$('[data-k=cur]').textContent = 'Fully recovered'; toast(a, 'Recovered. Cycle closed after 24 days, counsellors informed'); return a.wait(2000); });
        } },
      { t: 'An AI buddy, by text or voice', d: 'Students talk to Orbi any time, with quick replies and voice. Worrying words alert the counsellors.', ms: 11000,
        n: 'Between check-ins, students can talk to Orbi, an AI wellbeing buddy. They can tap a quick reply, type, or just talk, with voice replies in Talk mode. Worrying words raise an urgent safety alert for the counsellors, and a Help button is always one tap away.',
        run: function (a) {
          student(a, '<div class="ob-ctab"><span class="on">Chat with Orbi</span><span>Chat with a counsellor ●</span></div><div class="ob-msgs" data-k="ms"><div class="ob-b ai">Hi Nora! I\'m Orbi. Tell me how you\'re feeling, or tap the mic to talk.</div>' +
            '<div class="ob-qr" data-k="qr"><span>I feel stressed</span><span>Help me sleep</span><span>Talk to someone</span></div><div class="ob-mic" data-k="mic"><i></i>Listening… Talk mode is on</div></div>', 'Chat',
            '<div class="ob-bts"><div class="ob-alert" data-k="al"><b style="color:#c8233f">Safety alert · Student chat</b><div style="margin-top:4px">Nora Shah, Grade 9 B, may need support now.</div><small>Emailed to the wellbeing team · 18:52</small></div></div>');
          var ms = a.$('[data-k=ms]');
          return a.wait(700).then(function () { add(a, 'mic'); return a.wait(500); })
            .then(function () { ms.insertAdjacentHTML('beforeend', '<div class="ob-b me" data-k="me"></div>'); return a.type('[data-k=me]', 'I can\'t stop worrying about exams. I feel like giving up.', 26); })
            .then(function () { a.$('[data-k=mic]').classList.remove('in'); a.$('[data-k=qr]').style.display = 'none'; return a.wait(600); })
            .then(function () { ms.insertAdjacentHTML('beforeend', '<div class="ob-b ai">That sounds really heavy, and I\'m glad you told me. You don\'t have to handle this alone. A counsellor can talk with you now.</div>'); add(a, 'al'); return a.wait(900); })
            .then(function () { ms.insertAdjacentHTML('beforeend', '<div class="ob-b live"><b>Ms. Sara Rao is online now.</b> Would you like to chat with her?<div style="margin-top:6px"><span class="ob-btn pri" data-k="live">Yes, chat live</span></div></div>'); return a.wait(600); })
            .then(function () { return a.click('[data-k=live]'); }).then(function () { return a.wait(1000); });
        } },
      { t: 'Live chat and video calls', d: 'Counsellors chat with students in real time and start a private video call with one tap.', ms: 12500,
        n: 'With a counsellor, the chat is live, and counsellors can start a chat with any student. Either side can start a video call with one tap, inside Orbi, on a phone or a laptop. Nora accepts the call. It is a private, peer to peer call, nothing is recorded, and the call is noted in the chat.',
        run: function (a) {
          student(a, '<div class="ob-ctab"><span>Chat with Orbi</span><span class="on">Chat with a counsellor</span></div><div class="ob-chd"><span class="ob-av" style="background:#e8a87c;color:#3b2414">SR</span><div><b>Ms. Sara Rao</b><small style="display:block;color:#0f7b52">● Online now</small></div><span class="ob-btn">' + ic('video') + ' Video call</span></div>' +
            '<div class="ob-msgs" data-k="ms"><div class="ob-b ai">Hi Nora, I saw your message. I\'m here. How are you feeling right now?</div></div>', 'Chat',
            side('s1', 'Video calls inside Orbi', ['One-tap video call from the chat', 'Works on phones and laptops', 'Private, peer to peer. Nothing is recorded', 'Mute, camera off, switch camera', 'Missed and ended calls noted in the chat']));
          a.$('.ob-scr').insertAdjacentHTML('beforeend', '<div class="ob-inc" data-k="inc"><span class="ob-av" style="width:44px;height:44px;margin:0 auto 6px;background:#e8a87c;color:#3b2414;font-size:14px">SR</span><b>Ms. Sara Rao is calling</b><small style="display:block;margin-bottom:10px">Video call · Greenfield School</small>' +
            '<div style="display:flex;gap:8px;justify-content:center"><span class="ob-btn">Decline</span><span class="ob-btn pri" data-k="acc">' + ic('video') + ' Accept</span></div></div>' +
            '<div class="ob-call" data-k="call"><div class="ob-rv">' + SARA() + '<div class="ob-ctop"><div><b>Ms. Sara Rao</b><small style="display:block" data-k="tm">00:00</small></div><span class="ob-rec">' + ic('lock') + ' Nothing is recorded</span></div><div class="ob-self">' + NORA('s') + '</div></div>' +
            '<div class="ob-ctl"><span>' + ic('mic') + '</span><span>' + ic('video') + '</span><span class="end">' + ic('end') + '</span></div></div>');
          var ms = a.$('[data-k=ms]');
          return a.wait(500).then(function () { ms.insertAdjacentHTML('beforeend', '<div class="ob-b me" data-k="me"></div>'); return a.type('[data-k=me]', 'A bit better. Can we talk?', 30); })
            .then(function () { return a.wait(500); }).then(function () { ms.insertAdjacentHTML('beforeend', '<div class="ob-b ai">Of course. I\'ll video call you now.</div>'); add(a, 's1'); return a.wait(700); })
            .then(function () { add(a, 'inc'); return a.wait(900); }).then(function () { return a.click('[data-k=acc]'); })
            .then(function () { a.$('[data-k=inc]').classList.remove('in'); add(a, 'call'); var n = 0, tm = a.$('[data-k=tm]'); return a.wait(700).then(function () { tm.textContent = '00:0' + (++n); return a.wait(700); }).then(function () { tm.textContent = '00:0' + (++n); return a.wait(700); }).then(function () { tm.textContent = '00:0' + (++n); return a.wait(700); }); })
            .then(function () { return a.wait(1200); });
        } },
      { t: 'See the whole school', d: 'Top issues, wellbeing over time, treatment and recovery, by date range and grade, with CSV export.', ms: 9500,
        n: 'Finally, Analysis. Pick a term and a grade, and see what is worrying students most, how wellbeing is changing, how quickly the team responds, and how many students are in treatment or have recovered. Export any tab to a spreadsheet, or print it for the school leadership.',
        run: function (a) {
          var IS = [['Exam stress', 92, '#7c5cf0'], ['Sleep problems', 74, '#13857a'], ['Friendships', 61, '#2f80ed'], ['Anxiety and worry', 55, '#e0457b'], ['Cyberbullying', 33, '#f2994a'], ['Grief and loss', 18, '#6b7c7a']];
          staff(a, 'ax', 'Analysis', 'How students are feeling, what is worrying them, and how quickly the team responds.',
            '<div class="ob-tabs2"><span>Overview</span><span class="on">Issues</span><span>Students</span><span>Grades</span><span>Counselling</span><span>Treatment &amp; recovery</span><span style="margin-left:auto" class="ob-btn">Export CSV</span></div>' +
            '<div class="ob-row ob-ax" data-k="ax"><div class="ob-card"><div class="ob-lbl">Top wellbeing issues</div><div class="ob-bars">' + IS.map(function (x) { return '<div class="ob-bar"><span>' + x[0] + '</span><i style="--w:' + x[1] + '%;background:' + x[2] + '"></i><b>' + Math.round(x[1] / 2) + '</b></div>'; }).join('') + '</div></div>' +
            '<div class="ob-card"><div class="ob-lbl">Average wellbeing · this term</div><div style="display:flex;align-items:baseline;gap:8px"><span class="ob-score" data-k="aw">0</span><small>/100 · up 6 on last term</small></div>' +
            '<svg class="ob-spark" viewBox="0 0 300 90" style="width:100%;height:80px"><path d="M5 70 L40 62 L75 66 L110 50 L145 54 L180 40 L215 44 L250 30 L295 24" stroke="#13857a"/><path d="M5 80 L40 78 L75 74 L110 76 L145 70 L180 72 L215 66 L250 68 L295 62" stroke="#e0457b" opacity=".7"/></svg>' +
            '<div class="ob-lbl" style="margin-top:6px">Treatment &amp; recovery</div><div class="ob-chips"><span><b>5</b> in treatment</span><span><b>11</b> recovered</span><span>Average cycle <b>26 days</b></span><span>First review in 3.2 h</span></div></div></div>');
          return a.wait(300).then(function () { add(a, 'ax', 'drawn'); return a.count('[data-k=aw]', 71, 900); }).then(function () { return a.wait(1800); });
        } }
    ]
  };
  D.register('orbi', scene);
})();
