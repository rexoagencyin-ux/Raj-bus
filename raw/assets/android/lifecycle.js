// Local pages only. The Activity calls these functions on the top-level page.
// Route actions through the existing controls so input, audio, career saves
// and modal ownership stay with the game. No native Java object is exposed.
(() => {
  'use strict'
  const by = id => document.getElementById(id)
  const shown = id => by(id)?.hidden === false
  const click = id => { by(id)?.click(); return true }
  const game = /\/game(?:\/(?:index\.html)?)?$/.test(location.pathname)
  const launcher = () => { location.replace(game ? '../' : './'); return true }
  // The game never suspends its sound engine. Remember each context it makes.
  const sounds = new Set()
  let asleep = [], sleeping = 0
  if (game) for (const name of ['AudioContext','webkitAudioContext']) {
    const Native = window[name]
    if (typeof Native !== 'function') continue
    window[name] = new Proxy(Native, {construct(target, args) {
      const made = Reflect.construct(target, args)
      sounds.add(made)
      return made
    }})
  }
  let interruptedLoad = false
  let depotMap = new URLSearchParams(location.search).has('gps')

  function pauseDrive() {
    if (!game) return
    if (!by('loading') || shown('loading')) {
      interruptedLoad = true
      return
    }
    if (shown('hud') && !shown('opening6') && !shown('overlay') &&
        !shown('showroom') && !shown('survey') && !shown('screen81') &&
        !document.querySelector('dialog[open],.rest9')) {
      click('pause29')
    }
  }

  window.mpBusAndroidPause = () => {
    // Multi-window mode can pause the Activity without hiding the document.
    // Web 36's own blur handler drops all keys, pointers and controller state.
    if (game) window.dispatchEvent(new Event('blur'))
    for (const player of document.querySelectorAll('audio,video')) player.pause()
    if (game && shown('mediaPanel') && shown('videoSlot')) click('mediaClose')
    pauseDrive()
  }
  // The app has left the screen. Let the paused state reach the sound engine
  // first: a frozen half-played block would be heard on return.
  window.mpBusAndroidSleep = () => {
    clearTimeout(sleeping)
    sleeping = setTimeout(() => {
      // A clip being recorded takes its sound from the same context.
      if (shown('recordLight')) return
      for (const sound of sounds) {
        if (sound.state === 'closed') sounds.delete(sound)
        else if (sound.state === 'running') {
          asleep.push(sound)
          sound.suspend().catch(() => {})
        }
      }
    }, 200)
  }
  // True when nobody is driving, watching or listening, so the phone may dim.
  window.mpBusAndroidIdle = () => {
    if (!game || !by('loading') || shown('loading') || shown('clipViewer') || shown('recordLight')) return false
    if (shown('mediaPanel') && shown('videoSlot')) return false
    for (const player of document.querySelectorAll('audio,video')) if (!player.paused && !player.ended) return false
    return ['opening6','overlay','showroom','survey','screen81'].some(shown) ||
      !!document.querySelector('dialog[open],.rest9')
  }
  window.mpBusAndroidResume = () => {
    clearTimeout(sleeping)
    for (const sound of asleep.splice(0)) if (sound.state !== 'closed') sound.resume().catch(() => {})
    // Rotation or IME dismissal may have changed the viewport while suspended.
    // Never release the parking brake, resume the trip or restart music here.
    // The drive is still paused, so the sound engine wakes silent.
    requestAnimationFrame(() => window.dispatchEvent(new Event('resize')))
  }

  window.mpBusAndroidBack = () => {
    // GPU recovery can sit above another open dialog. Only a successful
    // restoration or the visible reload control should dismiss it.
    if (by('recoverGraphics33')?.open) return true
    const dialog = document.querySelector('dialog[open]')
    if (dialog) {
      if (dialog.id === 'coachHelp28') {
        const tips = dialog.querySelector('details[open]')
        if (tips) { tips.open = false; return true }
        return click(shown('drivePane31') ? 'resume28' : 'drive31')
      }
      if (dialog.id === 'guard9') return click('cancel9')
      // This includes the showroom, route explorer, trailer and road atlas.
      if (dialog.dispatchEvent(new Event('cancel', {cancelable:true}))) dialog.close()
      return true
    }
    if (!game) return /\/credits(?:\.html)?$/.test(location.pathname) ? launcher() : false
    if (!by('loading') || shown('loading')) {
      if (shown('reload27') || !by('pause29')?.onclick || by('status')?.textContent.startsWith('Drawing stopped')) return launcher()
      return true
    }
    const rest = document.querySelector('.rest9 [data-restkey="close"]')
    if (rest) { rest.click(); return true }
    if (shown('clipViewer')) return click('clipClose')
    if (shown('screen81')) return click('cancel81')
    if (shown('mediaPanel')) return click('mediaClose')
    if (shown('survey')) return click('surveyClose')
    if (shown('showroom')) return click('dismiss')
    if (shown('opening6')) return shown('free8') ? click('duty8') : launcher()
    if (shown('overlay')) return click(depotMap && shown('map') ? 'home8' : 'dismiss')
    // The route map belongs to the drive since Web 40. Back pauses and leaves it open.
    pauseDrive()
    return true
  }

  function setup() {
    if (game) {
      const style = document.createElement('style')
      style.textContent = '.fullscreen27{display:none!important}'
      document.head.appendChild(style)
      // A route overlay entered from the depot must return there, not
      // accidentally start the default bus behind the depot.
      document.addEventListener('click', e => {
        if (shown('opening6') && ['choose6','places6','highway6'].includes(e.target.closest('button')?.id))
          depotMap = true
      }, true)
      const update = () => {
        if (!shown('loading') && (shown('opening6') || shown('hud'))) depotMap = false
        if (interruptedLoad && !shown('loading')) {
          interruptedLoad = false
          pauseDrive()
        }
      }
      const sync = new MutationObserver(update)
      for (const id of ['loading','opening6','hud']) {
        const target = by(id)
        if (target) sync.observe(target, {attributes:true, attributeFilter:['hidden']})
      }
      if (interruptedLoad) update()
      return
    }
    // A private appassets URL is useless outside this app. Keep navigation
    // offline but let the user copy the equivalent public trip link.
    const share = by('share')
    if (share) share.addEventListener('click', async e => {
      e.stopImmediatePropagation()
      const href = by('depart').href
      const url = new URL('https://mpbussimulator.com/game/')
      url.search = new URL(href).search
      try {
        await navigator.clipboard.writeText(url.href)
        if (href === by('depart').href) share.textContent = 'Link copied'
      } catch {
        if (href !== by('depart').href) return
        const input = by('tripURL')
        input.value = url.href
        input.hidden = false
        input.focus()
        input.select()
        share.textContent = 'Select link'
      }
    }, true)
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup, {once:true})
  else setup()
})()
