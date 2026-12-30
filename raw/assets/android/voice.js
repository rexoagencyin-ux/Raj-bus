// Android System WebView has no speech synthesis, so the game's stop calls
// were silent. Provide the small part of the standard interface that the game
// uses and hand the text to the phone's own speech engine. Only voices that
// Android reports as installed on the phone are listed.
(() => {
  'use strict';
  const link = window.mpBusAndroidLink;
  if (!link || (window.speechSynthesis && window.SpeechSynthesisUtterance)) return;
  let voices = [], asked = -Infinity, waiting = false, serial = 0, current = null;

  class Utterance {
    constructor(text = '') {
      Object.assign(this, {text: String(text), lang: '', voice: null, volume: 1, rate: 1, pitch: 1,
        onstart: null, onend: null, onerror: null});
    }
  }
  // Every utterance ends exactly once. The game lowers its music until then.
  function finish(job, type) {
    if (!job || job.ended) return;
    job.ended = true;
    clearTimeout(job.timer);
    if (current === job) current = null;
    setTimeout(() => job.utterance['on' + type]?.({type, utterance: job.utterance}), 0);
  }
  function ask() {
    // An empty answer is asked again later: a voice may have been installed.
    if (voices.length || performance.now() - asked < 30000) return;
    waiting = !link.send('voices');
    if (!waiting) asked = performance.now();
  }
  const percent = (value, low, high) => Math.round(100 * Math.min(high, Math.max(low, Number(value) || 0)));
  const synth = {
    onvoiceschanged: null,
    get speaking() { return !!current; },
    get pending() { return false; },
    get paused() { return false; },
    getVoices() { ask(); return voices.slice(); },
    cancel() {
      if (!current) return;
      link.send('hush');
      finish(current, 'error');
    },
    speak(utterance) {
      if (current) finish(current, 'error');
      const job = current = {utterance, id: ++serial, ended: false};
      // Never leave the music low if the engine or the port goes away.
      job.timer = setTimeout(() => { link.send('hush'); finish(job, 'error'); }, 25000);
      const lang = utterance.voice?.lang || utterance.lang;
      const text = utterance.text.replace(/[\u0000-\u001f]+/g, ' ').slice(0, 300);
      if (!voices.some(v => v.lang === lang) || !link.send(['speak', job.id, lang,
        percent(utterance.volume, 0, 1), percent(utterance.rate || 1, .5, 2), text].join(':'))) finish(job, 'error');
    },
    pause() {}, resume() {}, addEventListener() {}, removeEventListener() {}
  };
  link.add({
    open() {
      // The previous port can no longer report on anything it was given.
      finish(current, 'error');
      if (waiting) { waiting = false; asked = -Infinity; ask(); }
    },
    message(text) {
      if (text.startsWith('voices:')) {
        voices = text.slice(7).split(',').filter(tag => /^(hi|en)(-[A-Z]{2})?$/.test(tag)).map(lang =>
          Object.freeze({lang, name: 'Android ' + lang, voiceURI: 'android:' + lang, localService: true, default: false}));
        synth.onvoiceschanged?.({type: 'voiceschanged'});
      } else if (text.startsWith('spoken:')) {
        const [, id, state] = text.split(':');
        if (current && String(current.id) === id) finish(current, state === 'done' ? 'end' : 'error');
      }
    }
  });
  const define = (name, value) => Object.defineProperty(window, name, {value, configurable: true, writable: true});
  define('speechSynthesis', synth);
  define('SpeechSynthesisUtterance', Utterance);
})();
