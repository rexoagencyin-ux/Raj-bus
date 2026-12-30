// Keep original web exports working without storage permissions or a general JS interface.
// Android transfers one port to the trusted top-level game page, then asks for each chunk.
(() => {
  'use strict';
  const origin = 'https://appassets.androidplatform.net';
  if (window !== window.top || location.origin !== origin) return;
  const CHUNK = 96 * 1024;
  let port, job;
  // The other host scripts share this port. Android checks every message.
  // A hook may have open(), called for each new port, and message(text).
  const hooks = [];
  window.mpBusAndroidLink = Object.freeze({
    add(hook) { hooks.push(hook); if (port) hook.open?.(); },
    send(text) { if (!port) return false; port.postMessage(text); return true; }
  });

  function message(text) {
    const note = document.createElement('div');
    note.setAttribute('role', 'status');
    note.style.cssText = 'position:fixed;bottom:10%;left:50%;transform:translateX(-50%);' +
      'max-width:80vw;background:#081a2c;color:white;border-radius:8px;padding:10px 18px;' +
      'font:600 15px/1.4 system-ui;pointer-events:none;z-index:2147483647';
    note.textContent = text;
    (document.querySelector('dialog[open]') || document.body).append(note);
    setTimeout(() => note.remove(), 3500);
  }

  function complete(state) {
    if (!job) return;
    clearTimeout(job.timer);
    job = null;
    if (state === 'failed') message('Could not save this file. Check available space and try again.');
    if (state === 'cancelled') message('Save cancelled.');
  }

  function start() {
    if (!job?.blob || !port || job.started) return;
    clearTimeout(job.timer);
    job.started = true;
    port.postMessage('save:' + job.blob.size + ':' + job.name);
  }

  function sendChunk() {
    const task = job;
    if (!task || task.reading || task.offset >= task.blob.size) return;
    task.reading = true;
    const reader = new FileReader();
    const part = task.blob.slice(task.offset, task.offset + CHUNK);
    reader.onload = () => {
      if (task !== job) return;
      task.offset += part.size;
      task.reading = false;
      port.postMessage('bytes:' + reader.result.slice(reader.result.indexOf(',') + 1));
    };
    reader.onerror = reader.onabort = () => {
      if (task === job) port.postMessage('abort');
    };
    reader.readAsDataURL(part);
  }

  window.addEventListener('message', event => {
    if (event.data !== 'mpbus-documents-v1' || event.ports.length !== 1 || event.source != null ||
        (event.origin && event.origin !== 'null' && event.origin !== origin)) return;
    if (port) {
      port.close();
      if (job?.started) complete('cancelled');
    }
    port = event.ports[0];
    port.onmessage = event => {
      if (event.data === 'next') sendChunk();
      else if (['saved', 'failed', 'cancelled'].includes(event.data)) complete(event.data);
      else if (typeof event.data === 'string') for (const hook of hooks) hook.message?.(event.data);
    };
    for (const hook of hooks) hook.open?.();
    start();
  });

  async function save(anchor) {
    if (job) { message('Finish the current save first.'); return; }
    const task = job = {offset: 0};
    try {
      const url = new URL(anchor.href);
      if (url.origin !== origin || (url.protocol !== 'blob:' && !url.pathname.startsWith('/game/')))
        throw new Error('Unknown download');
      task.name = (anchor.download || url.pathname.split('/').pop()).replace(/[^A-Za-z0-9 _.,()-]/g, '-');
      // Begin reading immediately. The game may revoke a photo URL while the picker is open.
      const response = await fetch(url.href, {credentials: 'omit'});
      if (!response.ok) throw new Error('Missing download');
      task.blob = await response.blob();
      if (!task.blob.size || task.blob.size > 128 * 1024 * 1024) throw new Error('File size');
      if (!port) task.timer = setTimeout(() => { if (task === job) complete('failed'); }, 12000);
      start();
    } catch (error) {
      if (job === task) complete('failed');
    }
  }

  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[download][href]');
    if (!link || event.defaultPrevented) return;
    event.preventDefault();
    save(link);
  }, true);
  // A detached programmatic anchor (camera, notes, OSM) never bubbles to document.
  const click = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () {
    if (!this.isConnected && this.matches('a[download][href]')) { save(this); return; }
    return click.call(this);
  };
})();
