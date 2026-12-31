/* Pronunciation fixes for the overview narrator. The voice itself is fixed in demo.js (UK English, female, normal speed). */
(function () {
  'use strict';
  function speakable(t) {
    var spell = { AI: 'A I', IIM: 'I I M', ERP: 'E R P', OTT: 'O T T', POS: 'P O S', UVA: 'U V A', CE: 'C E', PM: 'P M', LPA: 'L P A', CV: 'C V', UI: 'U I', UX: 'U X', API: 'A P I', IBM: 'I B M', IT: 'I T', UK: 'U K', US: 'U S', USA: 'U S A', UAE: 'U A E', YSEC: 'Y S E C', YsecIT: 'Y S E C I T', OCI: 'O C I', SOX: 'sox', MCP: 'M C P', QA: 'Q A' };
    var out = String(t).replace(/↗/g, '').replace(/https?:\/\/\S+/g, '').replace(/&/g, ' and ').replace(/·/g, ', ').replace(/\+/g, ' plus ')
      .replace(/\bM\.Com\b/g, 'M Com').replace(/\bB\.Com\b/g, 'B Com').replace(/\bGenAI\b/g, 'Gen A I')
      .replace(/TrainMyModel/g, 'Train My Model').replace(/CozyAlbum/g, 'Cozy Album').replace(/\bLoRA\b/g, 'Lora').replace(/PromptCraft/g, 'Prompt Craft').replace(/Stallpoint/g, 'Stall Point').replace(/ServiceNow/g, 'Service Now').replace(/Neo4j/g, 'Neo four J').replace(/Saarthi/g, 'Saarthee').replace(/Saïd/g, 'Saeed').replace(/\be-?mail\b/gi, 'email')
      .replace(/\b[A-Za-z]{2,5}\b/g, function (w) { return Object.prototype.hasOwnProperty.call(spell, w) ? spell[w] : w; });
    /* "live" as in "are live now" rhymes with "five", not "give" */
    out = out.replace(/\b(\w+ )?live\b/gi, function (m, p) { var pw = (p || '').trim().toLowerCase(); return /^(to|i|we|you|they|who|where|do|does|don't|can|will|would|could|people|users)$/.test(pw) ? m : (p || '') + 'lyve'; });
    return out.replace(/\s+/g, ' ').trim();
  }
  window.__slVoice = { speakable: speakable };
})();
