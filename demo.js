/* Shagun Labs: "Watch Overview" player.
   A modal with an automated, replayable walkthrough of each product. Pure HTML/CSS/JS, no network, no tracking.
   Each scene is a list of steps; any step can be jumped to, because the player rebuilds the scene and fast-forwards. */
(function () {
  'use strict';
  var CANCEL = { cancel: true };
  var REDUCED = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  var SCENES = {};
  var P = null; /* active player */

  function el(t, c, h) { var n = document.createElement(t); if (c) n.className = c; if (h != null) n.innerHTML = h; return n; }
  function $(root, s) { return root.querySelector(s); }
  function $$(root, s) { return Array.prototype.slice.call(root.querySelectorAll(s)); }

  /* ---------- scene API handed to every step ---------- */
  function mkApi(tok, instant) {
    var api = {
      instant: instant, root: P.app,
      $: function (s) { return $(P.app, s); },
      $$: function (s) { return $$(P.app, s); },
      wait: function (ms) {
        if (!P || tok !== P.token) return Promise.reject(CANCEL);
        if (api.instant) return Promise.resolve();
        P.acc += ms;
        paintProgress();
        return new Promise(function (res, rej) {
          setTimeout(function () {
            if (!P || tok !== P.token) return rej(CANCEL);
            (function gate() {
              if (!P || tok !== P.token) return rej(CANCEL);
              if (P.paused) { P.resume = gate; return; }
              res();
            })();
          }, ms / P.speed);
        });
      },
      moveTo: function (target, dx, dy) {
        var t = typeof target === 'string' ? $(P.app, target) : target;
        if (!t) return Promise.resolve();
        var ar = P.app.getBoundingClientRect(), r = t.getBoundingClientRect(), s = P.scale || 1;
        var x = (r.left - ar.left) / s + r.width / 2 + (dx || 0), y = (r.top - ar.top) / s + r.height / 2 + (dy || 0);
        P.cursor.style.transition = (api.instant || REDUCED) ? 'none' : 'left .6s cubic-bezier(.4,0,.2,1), top .6s cubic-bezier(.4,0,.2,1)';
        P.cursor.style.left = x + 'px'; P.cursor.style.top = y + 'px';
        P.cursor.hidden = false;
        return api.wait(REDUCED ? 0 : 650);
      },
      click: function (target) {
        var t = typeof target === 'string' ? $(P.app, target) : target;
        return api.moveTo(t).then(function () {
          if (!api.instant) {
            P.cursor.classList.remove('dm-clk'); void P.cursor.offsetWidth; P.cursor.classList.add('dm-clk');
            if (t) { t.classList.add('dm-press'); setTimeout(function () { t.classList.remove('dm-press'); }, 220); }
          }
          return api.wait(260);
        });
      },
      type: function (target, text, speed) {
        var t = typeof target === 'string' ? $(P.app, target) : target;
        var set = function (v) { if ('value' in t && t.tagName !== 'DIV' && t.tagName !== 'SPAN') t.value = v; else t.textContent = v; if (api.onType) api.onType(v); };
        if (api.instant || REDUCED) { set(text); return Promise.resolve(); }
        t.classList.add('dm-typing');
        var i = 0, per = speed || 34;
        return new Promise(function (res, rej) {
          (function tick() {
            if (!P || P.token !== tok) { t.classList.remove('dm-typing'); return rej(CANCEL); }
            if (P.paused) { P.resume = tick; return; }
            i++; set(text.slice(0, i));
            if (i >= text.length) { t.classList.remove('dm-typing'); return res(); }
            P.acc += per; paintProgress();
            setTimeout(tick, per / P.speed);
          })();
        });
      },
      scroll: function (box, top) {
        var b = typeof box === 'string' ? $(P.app, box) : box;
        if (api.instant || REDUCED) { b.scrollTop = top; return Promise.resolve(); }
        b.scrollTo({ top: top, behavior: 'smooth' });
        return api.wait(650);
      },
      count: function (target, to, ms, fmt) {
        var t = typeof target === 'string' ? $(P.app, target) : target, f = fmt || function (v) { return v; };
        if (api.instant || REDUCED) { t.textContent = f(to); return Promise.resolve(); }
        var steps = 14, i = 0;
        return new Promise(function (res, rej) {
          (function tick() {
            if (!P || P.token !== tok) return rej(CANCEL);
            if (P.paused) { P.resume = tick; return; }
            i++; t.textContent = f(Math.round(to * i / steps));
            if (i >= steps) return res();
            P.acc += ms / steps; paintProgress();
            setTimeout(tick, ms / steps / P.speed);
          })();
        });
      }
    };
    return api;
  }


  /* ---------- sound: enthusiastic narration + generated background music (no audio files) ---------- */
  var AU = (function () {
    var started = false, ctx, master, lp, timer, step = 0, speaking = false, voice = null, queue = 0, style = 'calm', KEY = 'sl-demo-snd', sayId = 0, speakUntil = 0, pausedAt = 0;
    var synth = window.speechSynthesis;
    function isOn() { try { return localStorage.getItem(KEY) !== '0'; } catch (e) { return true; } }
    function setOn(v) { try { localStorage.setItem(KEY, v ? '1' : '0'); } catch (e) {} }
    /* the overview narrator is fixed: UK English, female, normal speed. It does not follow the chat assistant's voice settings. */
    var FEMALE = /female|libby|sonia|hazel|maisie|susan|serena|kate|martha|fiona|stephanie|emma|amy|mia|olivia|ava|bella|abbie|hollie|aria|jenny|zira|samantha/i, MALE = /\bmale\b|george|ryan|thomas|daniel|oliver|arthur|alfie|elliot|noah|ethan|guy|david|mark|james|brian/i;
    function pick() {
      if (!synth) return { v: null, note: '' };
      var vs = synth.getVoices() || [], best = null, bs = -1;
      vs.forEach(function (v) {
        var l = String(v.lang || '').replace('_', '-').toLowerCase(), sc = 0;
        if (l.indexOf('en-gb') === 0) sc += 20; else if (l.indexOf('en') === 0) sc += 4; else return;
        if (FEMALE.test(v.name)) sc += 12; else if (MALE.test(v.name)) sc -= 12;
        if (/natural|online|neural/i.test(v.name)) sc += 4; else if (!v.localService) sc += 1;
        if (sc > bs) { bs = sc; best = v; }
      });
      return { v: best, note: '' };
    }
    function cfg() { return { r: 1 }; }
    function say_(t) { var x = window.__slVoice ? window.__slVoice.speakable(t) : t; return x.replace(/résumé/g, 'resume').replace(/\bresume\b/gi, 'résumé').replace(/PromptCraft/g, 'Prompt Craft'); }
    function duck(on) { if (master) master.gain.setTargetAtTime(on ? 0.22 : 1, ctx.currentTime, 0.25); if (hatBus) hatBus.gain.setTargetAtTime(on ? 0.22 : 1, ctx.currentTime, 0.25); }
    /* ----- music: three little generators, all quiet ----- */
    function tone(f, t, dur, type, vol, dest) {
      var o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(0.04, dur / 3)); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
      o.connect(g); g.connect(dest || master); o.start(t); o.stop(t + dur + 0.05);
    }
    function pad(f, t, dur, vol) {
      [f / 2, f].forEach(function (ff, k) {
        var o = ctx.createOscillator(), g = ctx.createGain(); o.type = k ? 'triangle' : 'sine'; o.frequency.value = ff; o.detune.value = (k ? 5 : -4);
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + dur * 0.3); g.gain.linearRampToValueAtTime(0, t + dur);
        o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05);
      });
    }
    var N = { C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392, A4: 440, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880, C6: 1046.5 };
    var PENTA = [N.C5, N.D5, N.E5, N.G5, N.A5, N.C6, N.A5, N.G5, N.E5, N.D5];
    var CHORDS = {
      calm: [[261.63, 329.63, 392, 493.88], [220, 261.63, 329.63, 392], [174.61, 220, 261.63, 329.63], [196, 246.94, 293.66, 392]],
      tech: [[220, 261.63, 329.63], [174.61, 220, 261.63], [261.63, 329.63, 392], [196, 246.94, 293.66]],
      kids: [[261.63, 329.63, 392], [349.23, 440, 523.25], [392, 493.88, 587.33], [261.63, 329.63, 392]],
      /* Job Radar: hopeful, forward-moving piano pulse (I-V-vi-IV) */
      career: [[261.63, 329.63, 392], [196, 246.94, 293.66], [220, 261.63, 329.63], [174.61, 220, 261.63]],
      /* Carafe: late-evening restaurant lounge, jazz seventh chords with walking bass and brushes */
      lounge: [[293.66, 349.23, 440, 523.25], [196, 246.94, 349.23, 440], [261.63, 329.63, 392, 493.88], [220, 277.18, 329.63, 392]],
      /* Saarthi Yoga: soft bells and flute-like notes on the raga Bhupali scale (Sa Re Ga Pa Dha) */
      /* FixMyNaam: warm plucked strings that climb one step at a time, with a light wooden tap */
      steps: [[293.66, 369.99, 440], [246.94, 293.66, 369.99], [196, 246.94, 293.66], [220, 277.18, 329.63]],
      yoga: [[261.63, 392, 523.25], [261.63, 329.63, 440], [220, 329.63, 440], [196, 293.66, 392]]
    };
    var CYCLE = { calm: 4000, tech: 4000, kids: 2400, career: 2400, lounge: 3200, yoga: 6000, steps: 3200 };
    var hatBus = null, BASS = [[1, 1.26, 1.5, 1.68], [1, 1.26, 1.5, 1.12], [1, 1.12, 1.26, 1.5], [1, 1.5, 1.26, 1.06]], noiseBuf = null;
    function brush(t, vol) {
      if (!noiseBuf) { noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 0.25, ctx.sampleRate); var d = noiseBuf.getChannelData(0); for (var q = 0; q < d.length; q++) d[q] = Math.random() * 2 - 1; }
      var src = ctx.createBufferSource(), hp = ctx.createBiquadFilter(), g = ctx.createGain(); src.buffer = noiseBuf; hp.type = 'highpass'; hp.frequency.value = 6000;
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0005, t + 0.16); src.connect(hp); hp.connect(g); g.connect(hatBus || ctx.destination); src.start(t); src.stop(t + 0.2);
    }
    function bar() {
      if (!ctx) return; var t = ctx.currentTime + 0.05, c = CHORDS[style][step % 4], j, k;
      if (style === 'calm') {
        c.forEach(function (f) { pad(f, t, 5.2, 0.05); });
        for (j = 0; j < 4; j++) tone(c[(j * 2 + step) % 4] * 2, t + 0.5 + j, 1.4, 'sine', 0.05);
      } else if (style === 'tech') {            /* brighter, steady 8th-note arpeggio */
        c.forEach(function (f) { pad(f / 2, t, 4.2, 0.04); });
        for (j = 0; j < 8; j++) tone(c[j % 3] * (j % 6 > 2 ? 4 : 2), t + j * 0.5, 0.45, 'triangle', 0.05 + (j % 2 ? 0 : 0.015));
      } else if (style === 'career') {          /* steady, optimistic piano eighths with a soft kick on the beat */
        c.forEach(function (f) { pad(f, t, 2.6, 0.03); });
        for (j = 0; j < 8; j++) tone(c[[0, 1, 2, 1, 0, 2, 1, 2][j]] * 2, t + j * 0.3, 0.32, 'triangle', j % 2 ? 0.032 : 0.045);
        for (j = 0; j < 4; j++) tone(c[0] / 4, t + j * 0.6, 0.22, 'sine', 0.09);
        tone(c[2] * 4, t + 1.8, 0.5, 'sine', 0.02);
      } else if (style === 'lounge') {          /* jazz lounge: soft electric-piano chords, walking bass, brushed swing */
        var b = 0.8, sw = b * 0.66, bs = BASS[step % 4];
        c.forEach(function (f) { tone(f, t, 1.6, 'sine', 0.032); tone(f * 2, t, 0.9, 'triangle', 0.008); });
        c.forEach(function (f) { tone(f, t + b + sw, 0.9, 'sine', 0.022); });
        for (j = 0; j < 4; j++) tone(c[0] / 2 * bs[j], t + j * b, b * 0.9, 'triangle', 0.075);
        for (j = 0; j < 4; j++) { brush(t + j * b, j % 2 ? 0.035 : 0.018); brush(t + j * b + sw, 0.012); }
        if (step % 2) tone(c[3] * 2, t + 2 * b + sw, 0.7, 'sine', 0.018);
      } else if (style === 'steps') {           /* a climbing pluck, a soft bass and a wooden tap */
        c.forEach(function (f) { pad(f, t, 3.4, 0.02); });
        tone(c[0] / 2, t, 1.3, 'triangle', 0.08); tone(c[2] / 2, t + 1.6, 1.1, 'triangle', 0.06);
        var UP = [0, 1, 2, 3, 2, 3, 4, 5]; for (j = 0; j < 8; j++) { k = UP[j]; tone(c[k % 3] * (k > 2 ? 4 : 2), t + j * 0.4, 0.7, 'triangle', j % 2 ? 0.026 : 0.038); }
        for (j = 0; j < 4; j++) tone(880, t + 0.4 + j * 0.8, 0.05, 'sine', 0.03);
      } else if (style === 'yoga') {            /* slow pads, a gentle rising harp and one singing phrase */
        c.forEach(function (f) { pad(f, t, 7.4, 0.034); });
        var BH = [261.63, 293.66, 329.63, 392, 440, 523.25, 587.33, 659.25, 783.99, 880], PH = [[2, 3, 4, 5], [5, 4, 3, 2], [3, 5, 6, 7], [7, 6, 5, 4]][step % 4];
        for (j = 0; j < 6; j++) tone(c[j % 3] * (j > 2 ? 2 : 1), t + j * 0.42, 2.6, 'sine', 0.03);
        for (j = 0; j < 4; j++) { tone(BH[PH[j]] * 1, t + 2.7 + j * 0.8, 1.9, 'sine', 0.04); tone(BH[PH[j]] * 2, t + 2.7 + j * 0.8, 1.1, 'sine', 0.008); }
      } else {                                  /* kids: music-box melody over a bouncy bass */
        tone(c[0] / 2, t, 0.5, 'triangle', 0.09); tone(c[0] / 2 * 1.5, t + 1.2, 0.5, 'triangle', 0.07);
        for (j = 0; j < 8; j++) {
          k = PENTA[(step * 3 + j * (j % 2 ? 2 : 1)) % PENTA.length];
          tone(k, t + j * 0.3, 0.55, 'sine', 0.05); if (j % 2 === 0) tone(k * 2, t + j * 0.3, 0.2, 'sine', 0.008);
        }
      }
      step++;
    }
    function startMusic(st) {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC || ctx) return; style = CHORDS[st] ? st : 'calm'; step = 0;
      try {
        ctx = new AC(); master = ctx.createGain(); master.gain.value = 0;
        lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = style === 'calm' ? 1500 : style === 'lounge' ? 2600 : style === 'kids' ? 2200 : 3200;
        var out = ctx.createGain(); out.gain.value = style === 'kids' ? 0.8 : 1; master.connect(lp); lp.connect(out); out.connect(ctx.destination); hatBus = ctx.createGain(); hatBus.gain.value = 0; hatBus.connect(out); hatBus.gain.setTargetAtTime(1, ctx.currentTime, 1.2);
        master.gain.setTargetAtTime(1, ctx.currentTime, 1.2); bar(); timer = setInterval(bar, CYCLE[style]);
      } catch (e) { ctx = null; }
    }
    function stopMusic() {
      clearInterval(timer); timer = null;
      if (ctx) { var c = ctx; try { master.gain.setTargetAtTime(0, c.currentTime, 0.2); if (hatBus) hatBus.gain.setTargetAtTime(0, c.currentTime, 0.2); } catch (e) {} setTimeout(function () { try { c.close(); } catch (e) {} }, 700); }
      ctx = null; master = null; hatBus = null; noiseBuf = null;
    }
    function cancelSpeech() { sayId++; speaking = false; queue = 0; pausedAt = 0; if (synth) try { synth.cancel(); } catch (e) {} }
    return {
      isOn: isOn,
      start: function (st) { if (isOn()) startMusic(st); },
      stop: function () { stopMusic(); cancelSpeech(); },
      toggle: function (st) { var v = !isOn(); setOn(v); if (v) startMusic(st); else { stopMusic(); cancelSpeech(); } return v; },
      note: function () { return pick().note || ''; },
      resetVoice: function () { voice = null; },
      /* speak each step in a few long, smooth pieces (one steady pitch) so the voice never stutters between sentences */
      say: function (txt, rate) {
        if (!synth || !isOn()) return; cancelSpeech();
        if (ctx && ctx.state === 'suspended') ctx.resume();
        var p = pick(); voice = p.v; var r0 = Math.min(1.5, (cfg().r || 1) * (rate || 1));
        var text = say_(txt), chunks = [], cur = '';
        /* split only at sentence ends followed by a space, so 99.6 or 4.5 never break; keep each piece under ~11 seconds */
        text.split(/([.!?]+)\s+/).reduce(function (acc, x, i, arr) { if (i % 2 === 0) acc.push(x + (arr[i + 1] || '')); return acc; }, [])
          .map(function (x) { return x.trim(); }).filter(Boolean)
          .forEach(function (sn) { if (cur && (cur + ' ' + sn).length > 190) { chunks.push(cur); cur = sn; } else cur = cur ? cur + ' ' + sn : sn; });
        if (cur) chunks.push(cur);
        if (!chunks.length) return;
        var my = sayId; speaking = true; started = false; queue = chunks.length; duck(true);
        speakUntil = Date.now() + 9000 + (text.split(/\s+/).length / (2.1 * r0)) * 1000;
        /* online voices can take a few seconds to start: only give up if nothing has started after 9 seconds */
        setTimeout(function () { if (my === sayId && !started && !pausedAt && !(synth.speaking || synth.pending)) { speaking = false; queue = 0; duck(false); } }, 9000);
        setTimeout(function () {
          if (my !== sayId) return;
          chunks.forEach(function (sn) {
            var u = new SpeechSynthesisUtterance(sn); if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = 'en-GB';
            u.rate = r0; u.pitch = 1; u.volume = 1;
            u.onstart = function () { if (my === sayId) started = true; };
            u.onend = u.onerror = function () { if (my !== sayId) return; if (--queue <= 0) { speaking = false; duck(false); } };
            try { synth.speak(u); } catch (e) { queue--; }
          });
        }, 150);
      },
      cancel: function () { cancelSpeech(); duck(false); },
      pause: function (p) { if (p) pausedAt = Date.now(); else if (pausedAt) { speakUntil += Date.now() - pausedAt; pausedAt = 0; } if (synth) try { p ? synth.pause() : synth.resume(); } catch (e) {} if (ctx) { p ? ctx.suspend() : ctx.resume(); } },
      done: function (api) {
        if (!isOn() || !synth) return Promise.resolve();
        /* wait until the narration has really finished, however long it is (no fixed 18-second cut-off) */
        return (function loop() { var busy = speaking || (started && (synth.speaking || synth.pending)); if (!busy || (!pausedAt && Date.now() > speakUntil)) return Promise.resolve(); return api.wait(200).then(loop); })();
      }
    };
  })();

  /* ---------- player UI ---------- */
  var EMAIL = 'vijay.shagunkumar@gmail.com';
  function outroStep(sc) {
    var o = sc.outro;
    return { t: 'Thank you for watching', d: 'Use ' + sc.title + ' or have it customized for you: ' + EMAIL, ms: 15000, outro: true,
      n: 'That is ' + sc.title + ': ' + o.recap.replace(/°/g, ' degree') + '. At Shagun Labs, we build apps that truly belong to you, designed around the way you work. To start using ' + sc.title + ', or to have it customized for your business, write to us at vijay dot shagunkumar at gmail dot com. Thank you for watching!',
      run: function (a) {
        var ov = el('div', 'dm-end');
        ov.innerHTML = '<div class="dm-eg"><div class="dm-ek">Shagun Labs · ' + sc.title + '</div><h2>Software that <span>belongs to you</span></h2>' +
          '<p>' + sc.title + ' brings together ' + o.recap + '.</p><div class="dm-ech">' + o.chips.map(function (c) { return '<span>' + c + '</span>'; }).join('') + '</div>' +
          '<p class="dm-ep">We design and build apps around the way you work, and what we build for you is yours. To start using ' + sc.title + ', or to have it customized for your business, let’s talk.</p>' +
          '<a class="dm-em" href="mailto:' + EMAIL + '?subject=' + encodeURIComponent(sc.title + ' enquiry') + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/></svg>' + EMAIL + '</a>' +
          '<div class="dm-ety">Thank you for watching</div></div>';
        a.root.appendChild(ov);
        if (a.instant) { ov.classList.add('in'); return Promise.resolve(); }
        return a.wait(60).then(function () { ov.classList.add('in'); return a.wait(900); }).then(function () { return a.moveTo('.dm-em'); }).then(function () { return a.wait(9000); });
      } };
  }
  /* the player renders inside a shadow root styled with the shagunlabs.com stylesheet, so the portfolio's own styles cannot change it */
  var HOST = null, SR = null;
  function root() {
    if (SR) return SR;
    HOST = document.createElement('div'); HOST.id = 'dm-host'; document.body.appendChild(HOST);
    SR = HOST.attachShadow ? HOST.attachShadow({ mode: 'open' }) : HOST;
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = '/demo-site.css?v=4'; SR.appendChild(l);
    return SR;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', root); else root();
  function active() { return (SR && SR.activeElement) || document.activeElement; }
  /* mount: an element inside the page. With it, the player fills that element instead of opening as a pop-up. */
  function open(key, opener, mount) {
    var sc = SCENES[key]; if (!sc) return;
    if (sc.outro && !sc.steps.some(function (s) { return s.outro; })) sc.steps.push(outroStep(sc));
    close(true);
    var ov = el('div', 'dm-ov'), dlg = el('div', 'dm');
    dlg.setAttribute('role', 'dialog'); dlg.setAttribute('aria-modal', 'true'); dlg.setAttribute('aria-label', sc.title + ' overview'); dlg.tabIndex = -1;
    dlg.innerHTML =
      '<div class="dm-h"><div class="dm-t"><strong>' + sc.title + '</strong><span>Overview · sample data</span></div>' +
      (sc.url ? '<a class="dm-real" href="' + sc.url + '" target="_blank" rel="noopener noreferrer">Open the real product ↗</a>' : '') +
      '<button type="button" class="dm-x" aria-label="Close overview"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>' +
      '<div class="dm-stagewrap"><div class="dm-stage"><div class="dm-win"><div class="dm-bar"><i></i><i></i><i></i><span class="dm-url">' + sc.host + '</span></div><div class="dm-view"><div class="dm-app"></div><div class="dm-cl"></div></div></div></div></div>' +
      '<div class="dm-cap" aria-live="polite"><b class="dm-ct"></b><span class="dm-cx"></span></div>' +
      '<div class="dm-ctl"><button type="button" class="dm-b" data-a="restart" aria-label="Restart" title="Restart (R)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg></button>' +
      '<button type="button" class="dm-b" data-a="prev" aria-label="Previous step" title="Previous step (←)"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h2v14H6zM20 5v14L9 12z"/></svg></button>' +
      '<button type="button" class="dm-b dm-play" data-a="play" aria-label="Pause" title="Play / pause (Space)"></button>' +
      '<button type="button" class="dm-b" data-a="next" aria-label="Next step" title="Next step (→)"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 5h2v14h-2zM4 5l11 7L4 19z"/></svg></button>' +
      '<div class="dm-steps" role="group" aria-label="Steps"></div>' +
      
      '<button type="button" class="dm-b dm-snd" data-a="sound" aria-label="Sound" title="Voice and music (M)"></button>' +
      '<button type="button" class="dm-b dm-sp" data-a="speed" aria-label="Playback speed" title="Playback speed">1×</button></div>' +
      '<p class="dm-note">Illustrative walkthrough with sample data. Nothing here is sent anywhere.</p>';
    ov.appendChild(dlg);
    if (mount) {
      var css = document.createElement('link'), ready = function () { fit(); }; css.rel = 'stylesheet'; css.href = '/demo-site.css?v=4'; css.onload = ready;
      var box0 = mount.attachShadow({ mode: 'open' }); box0.appendChild(css); box0.appendChild(ov);
      ov.className = 'dm-ov dm-in'; dlg.setAttribute('role', 'group'); dlg.removeAttribute('aria-modal');
      if (mount.requestFullscreen) {
        var fs = el('button', 'dm-b dm-fs', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>'); fs.type = 'button'; fs.title = 'Full screen'; fs.setAttribute('aria-label', 'Full screen');
        fs.addEventListener('click', function () { if (document.fullscreenElement) document.exitFullscreen(); else mount.requestFullscreen().catch(function () {}); }); $(dlg, '.dm-ctl').appendChild(fs);
      }
    } else { root().appendChild(ov); document.body.classList.add('dm-lock'); }
    P = { sc: sc, ov: ov, dlg: dlg, app: $(dlg, '.dm-app'), view: $(dlg, '.dm-view'), win: $(dlg, '.dm-win'), cursor: el('div', 'dm-cur', '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M5 3l14 8-6 1.5L10 19z" fill="#fff" stroke="#0b1020" stroke-width="1.4" stroke-linejoin="round"/></svg><i></i>'), token: 0, idx: 0, playing: false, paused: false, speed: 1, acc: 0, opener: opener || document.activeElement, scale: 1, mount: mount || null };
    P.cl = $(dlg, '.dm-cl'); P.cl.appendChild(P.cursor);
    /* step chips */
    var box = $(dlg, '.dm-steps');
    sc.steps.forEach(function (s, i) {
      var b = el('button', 'dm-st'); b.type = 'button'; b.setAttribute('data-i', i);
      b.setAttribute('aria-label', 'Step ' + (i + 1) + ': ' + s.t); b.title = s.t;
      b.innerHTML = '<span class="dm-sf"></span><em>' + (i + 1) + '</em>';
      b.addEventListener('click', function () { jump(i, true); });
      box.appendChild(b);
    });
    dlg.addEventListener('click', function (e) {
      var b = e.target.closest('[data-a]'); if (!b) return;
      var a = b.getAttribute('data-a');
      if (a === 'play') toggle(); else if (a === 'restart') jump(0, true); else if (a === 'prev') jump(Math.max(0, P.idx - (P.settled ? 1 : 0)), true);
      else if (a === 'next') jump(Math.min(sc.steps.length - 1, P.idx + 1), true); else if (a === 'speed') cycleSpeed(); else if (a === 'voice') toggleVp(); else if (a === 'sound') { AU.toggle(P.sc.music); paintSnd(); if (AU.isOn()) AU.say(P.sc.steps[P.idx].n || (P.sc.steps[P.idx].t + '. ' + P.sc.steps[P.idx].d), P.speed); }
    });
    $(dlg, '.dm-x').addEventListener('click', function () { close(); });
    ov.addEventListener('mousedown', function (e) { if (e.target === ov) close(); });
    paintSnd(); AU.start(sc.music);
    P.kd = keys; document.addEventListener('keydown', P.kd, true);
    P.ro = window.ResizeObserver ? new ResizeObserver(fit) : null; if (P.ro) P.ro.observe($(dlg, '.dm-stagewrap'));
    window.addEventListener('resize', fit);
    fit();
    if (mount) $(dlg, '.dm-play').focus({ preventScroll: true }); else dlg.focus();
    jump(0, !REDUCED);
  }
  function fit() {
    if (!P) return;
    var w = $(P.dlg, '.dm-stagewrap').clientWidth, W = P.sc.w || 1000, H = P.sc.h || 600;
    var availH = Math.max(220, window.innerHeight - 230), s = Math.min(1, w / W, availH / (H + 30));
    if (P.mount) { /* beside the caption the height decides; stacked (phone, full screen) the width does */
      var wrap = $(P.dlg, '.dm-stagewrap'), side = getComputedStyle(P.dlg).getPropertyValue('--side').trim() === '1', full = document.fullscreenElement === P.mount;
      s = side ? Math.min((P.mount.clientHeight - 28) / H, P.mount.clientWidth * .56 / W) : full ? Math.min(w / W, (P.mount.clientHeight - 226) / H) : w / W;
      wrap.style.minHeight = side ? '' : (H * s) + 'px';
    }
    P.scale = s;
    P.app.style.width = W + 'px'; P.app.style.height = H + 'px'; P.app.style.transform = 'scale(' + s + ')';
    P.cl.style.width = W + 'px'; P.cl.style.height = H + 'px'; P.cl.style.transform = 'scale(' + s + ')';
    P.view.style.width = (W * s) + 'px'; P.view.style.height = (H * s) + 'px';
    P.win.style.width = (W * s) + 'px';
  }
  function close(silent) {
    if (!P) return;
    AU.stop(); P.token++; P.paused = false; if (P.resume) { var r = P.resume; P.resume = null; try { r(); } catch (e) {} }
    document.removeEventListener('keydown', P.kd, true); window.removeEventListener('resize', fit); if (P.ro) P.ro.disconnect();
    var m = P.mount; P.ov.remove(); document.body.classList.remove('dm-lock');
    if (m) { if (document.fullscreenElement === m) document.exitFullscreen(); m.dispatchEvent(new CustomEvent('dm-close')); }
    var o = P.opener; P = null; if (!silent && o && o.focus) o.focus();
  }
  function keys(e) {
    if (!P) return;
    if (P.mount) { /* inside the page: only react to keys pressed in the player, and leave Tab alone */
      if (e.composedPath().indexOf(P.mount) < 0) return;
      if (e.key === 'Tab') return;
      if (/^(Arrow|Escape)/.test(e.key)) e.stopPropagation();
    }
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); return; }
    if (e.key === 'Tab') {
      var f = $$(P.dlg, 'button,a[href]').filter(function (x) { return !x.disabled; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (active() === first || active() === P.dlg)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && active() === last) { e.preventDefault(); first.focus(); }
      return;
    }
    var tg = (e.composedPath && e.composedPath()[0]) || e.target;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test((tg || {}).tagName || '')) return;
    if (e.key === ' ' && !(tg.closest && tg.closest('button,a'))) { e.preventDefault(); toggle(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); jump(Math.min(P.sc.steps.length - 1, P.idx + 1), true); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); jump(Math.max(0, P.idx - (P.settled ? 1 : 0)), true); }
    else if (e.key === 'r' || e.key === 'R') { jump(0, true); }
    else if (e.key === 'm' || e.key === 'M') { AU.toggle(P.sc.music); paintSnd(); }
  }

  /* voice settings popover (shares the chat assistant's saved voice choice) */
  function toggleVp() {
    var old = $(P.dlg, '.dm-vp'); if (old) { old.remove(); return; }
    var V = window.__slVoice; if (!V) return;
    var pop = el('div', 'dm-vp'); pop.setAttribute('role', 'group'); pop.setAttribute('aria-label', 'Voice settings');
    function seg(name, key, opts) { return '<div class="vr"><span>' + name + '</span><div class="vs">' + opts.map(function (o) { return '<button type="button" data-k="' + key + '" data-v="' + o[0] + '" class="' + (String(V.cfg[key]) === o[0] ? 'on' : '') + '">' + o[1] + '</button>'; }).join('') + '</div></div>'; }
    function paint() {
      pop.innerHTML = '<b>Narrator voice</b>' + seg('Voice', 'g', [['any', 'Any'], ['f', 'Female'], ['m', 'Male']]) +
        seg('Accent', 'a', [['auto', 'Auto'], ['in', 'Indian'], ['gb', 'UK'], ['us', 'US'], ['asia', 'Asian']]) +
        '<div class="vt"><button type="button" class="vtest">▶ Hear it</button><small>' + (AU.note() || 'For the most natural sound, pick an “Online” or “Natural” voice in Edge or Chrome.') + '</small></div>';
    }
    paint(); $(P.dlg, '.dm-ctl').appendChild(pop);
    pop.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; e.stopPropagation();
      if (b.classList.contains('vtest')) { AU.resetVoice(); AU.say('Hi! I am your guide. Let me show you how this works!', P.speed); return; }
      V.cfg[b.getAttribute('data-k')] = b.getAttribute('data-v'); V.save(); AU.resetVoice(); paint();
      var st = P.sc.steps[P.idx]; AU.say(st.n || (st.t + '. ' + st.d), P.speed);
    });
  }
  function cycleSpeed() {
    var v = [1, 1.5, 0.75]; P.speed = v[(v.indexOf(P.speed) + 1) % v.length];
    $(P.dlg, '.dm-sp').textContent = (P.speed === 1.5 ? '1.5' : P.speed === 0.75 ? '0.75' : '1') + '×';
  }
  var ICON_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4l13 8-13 8z"/></svg>', ICON_PAUSE = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>', ICON_REPLAY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>';
  function paintPlay() {
    var b = $(P.dlg, '.dm-play'), atEnd = P.ended;
    b.innerHTML = atEnd ? ICON_REPLAY : (P.playing && !P.paused ? ICON_PAUSE : ICON_PLAY);
    b.setAttribute('aria-label', atEnd ? 'Watch again' : (P.playing && !P.paused ? 'Pause' : 'Play'));
  }
  function paintSnd() {
    var b = $(P.dlg, '.dm-snd'), on = AU.isOn();
    b.innerHTML = on ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>' : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M22 9l-6 6M16 9l6 6"/></svg>';
    b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.setAttribute('aria-label', on ? 'Mute voice and music' : 'Turn on voice and music');
  }
  function paintCaption(i) {
    var s = P.sc.steps[i]; $(P.dlg, '.dm-ct').textContent = (i + 1) + ' / ' + P.sc.steps.length + ' · ' + s.t; $(P.dlg, '.dm-cx').textContent = s.d;
  }
  function paintProgress() {
    if (!P) return;
    var s = P.sc.steps, chips = $$(P.dlg, '.dm-st');
    chips.forEach(function (c, i) {
      var f = i < P.idx ? 1 : i === P.idx ? (P.settled ? 1 : Math.min(1, P.acc / (s[i].ms || 6000))) : 0;
      $(c, '.dm-sf').style.width = (f * 100) + '%';
      c.classList.toggle('on', i === P.idx);
      c.classList.toggle('done', i < P.idx || (i === P.idx && P.settled));
      if (i === P.idx) c.setAttribute('aria-current', 'step'); else c.removeAttribute('aria-current');
    });
  }
  function toggle() {
    if (P.ended) { jump(0, true); return; }
    if (!P.playing) { /* paused at a settled step: continue with the next one */
      var nxt = P.settled ? P.idx + 1 : P.idx;
      if (nxt >= P.sc.steps.length) { jump(0, true); return; }
      jump(nxt, true); return;
    }
    P.paused = !P.paused; AU.pause(P.paused);
    if (!P.paused && P.resume) { var r = P.resume; P.resume = null; r(); }
    paintPlay();
  }
  /* rebuild the scene, fast-forward to step i, then play from there (or just show its end state) */
  function jump(i, play) {
    var tok = ++P.token; AU.cancel(); P.paused = false; if (P.resume) { P.resume = null; }
    P.idx = i; P.acc = 0; P.settled = false; P.ended = false; P.playing = !!play;
    P.cursor.hidden = true; P.cursor.style.transition = 'none';
    P.app.innerHTML = ''; P.app.className = 'dm-app dm-' + P.sc.id; P.sc.init(P.app);
    var api = mkApi(tok, true);
    paintCaption(i); paintProgress(); paintPlay();
    var run = Promise.resolve(), k;
    for (k = 0; k < i; k++) (function (s) { run = run.then(function () { return s.run(api); }); })(P.sc.steps[k]);
    run.then(function () {
      if (!P || tok !== P.token) throw CANCEL;
      var anim = mkApi(tok, false);
      if (!play) { return P.sc.steps[i].run(api).then(function () { P.settled = true; P.playing = false; paintProgress(); paintPlay(); }); }
      return (function loop(n) {
        if (n >= P.sc.steps.length) { P.ended = true; P.playing = false; P.settled = true; P.cursor.hidden = true; paintProgress(); paintPlay(); return; }
        P.idx = n; P.acc = 0; P.settled = false; paintCaption(n); paintProgress(); AU.say(P.sc.steps[n].n || (P.sc.steps[n].t + '. ' + P.sc.steps[n].d), P.speed);
        return P.sc.steps[n].run(anim).then(function () { P.settled = true; paintProgress(); return AU.done(anim); }).then(function () { return anim.wait(700); }).then(function () { return loop(n + 1); });
      })(i);
    }).catch(function (e) { if (e !== CANCEL) { if (window.console) console.error(e); } });
    paintPlay();
  }

  /* ---------- helpers for building sample UIs ---------- */
  function seq() { var a = Array.prototype.slice.call(arguments); return a.reduce(function (p, f) { return p.then(f); }, Promise.resolve()); }
  window.__slDemo = { register: function (k, s) { SCENES[k] = s; }, el: el, $: $, $$: $$, seq: seq, open: open, close: close, reduced: REDUCED };

  /* ---------- wiring ---------- */
  document.documentElement.classList.add('has-demo');
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-demo]');
    if (b) { e.preventDefault(); open(b.getAttribute('data-demo'), b); }
  });
})();
