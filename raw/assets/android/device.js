(function () {
  'use strict'
  const get = id => document.getElementById(id)
  const sim = /^\/game(?:\/(?:index\.html)?)?$/.test(location.pathname)
  const key = 'mpbus.android.scenery2'
  const rich = () => { try { return localStorage.getItem(key)==='full' } catch (_) { return false } }
  const supported = !!(typeof HTMLScriptElement.supports === 'function' &&
        HTMLScriptElement.supports('importmap') && window.DecompressionStream)
  if (sim && rich() && supported) {
    // Before the first preloaded module, select an alternative graphics
    // profile which still uses the same simulation, assets and phone layout.
    // tools/web.py fills in the chunk name and pins this exact text in the CSP.
    const remap = document.createElement('script')
    remap.type = 'importmap'
    remap.textContent = '{"imports":{"/game/part-YIOT3BGQ.js?v=44":"/android/scenery.js?v=44"}}'
    document.head.appendChild(remap)
  }
  if (sim) {
    // Android owns immersive mode. A second fullscreen change here can
    // leave the WebView inside a full-screen video layer on some phones.
    const done = () => Promise.resolve()
    document.documentElement.requestFullscreen = done
    document.documentElement.webkitRequestFullscreen = done
  }
  if (sim) addEventListener('DOMContentLoaded', () => {
    // Tell the host the frame target, so a 90 Hz screen can run at 60 Hz when
    // the game aims for 60. The game's own module decides what Auto means.
    // The saved choice is read directly: the menu is filled in later.
    let low, choice = 0
    try { choice = Number(localStorage.getItem('mp32.frameRate')) } catch (_) {}
    const report = () => {
      const target = choice === 30 || choice === 60 ? choice : low === undefined ? 0 : low ? 30 : 60
      if (target) window.mpBusAndroidLink?.send('rate:' + target)
    }
    get('rate32')?.addEventListener('change', event => { choice = Number(event.target.value); report() })
    // Horizontal or portrait, from either settings page. The host turns the
    // window and remembers it, so the next start is already the right way up.
    const turn = value => window.mpBusAndroidLink?.send('turn:' + (value === 'upright' ? 'upright' : 'wide'))
    for (const id of ['turn40','screen40']) get(id)?.addEventListener('change', event => turn(event.target.value))
    window.mpBusAndroidLink?.add({open() {
      let held
      try { held = localStorage.getItem('mp40.screen') } catch (_) {}
      turn(held)
      import('/game/part-YIOT3BGQ.js?v=44').then(profile => { low = !!profile.low28 }).catch(() => {}).then(report)
    }})
  }, {once:true})
  const node = (tag, text, cls) => {
    const el = document.createElement(tag)
    if (text) el.textContent = text
    if (cls) el.className = cls
    return el
  }

  function profile(parent) {
    const field = node('div',null,'androidProfile')
    const label = node('label','World detail','quality29')
    const choice = node('select')
    choice.id = 'androidScenery'
    choice.append(new Option('Mobile','mobile'),new Option('Desktop scenery','full'))
    choice.value = supported && rich() ? 'full' : 'mobile'
    choice.disabled = !supported
    label.append(choice)
    const note = node('p')
    note.setAttribute('role','status')
    function describe() {
      const full = choice.value === 'full'
      const active = document.documentElement.classList.contains('androidDetailed')
      const change = sim && active !== full
      note.textContent = !supported ? 'Update Android System WebView for the desktop scenery option.' :
        (change ? 'Save your trip and reopen the app to apply. ' : '') +
        (full ? 'Longer views, detailed driver and larger mirrors. Uses more memory and battery. Switch to Mobile if the drive stutters.' :
          'Adaptive scenery for smoother driving. On fast phones, try Desktop scenery for longer views and more detail.')
    }
    choice.onchange = function () {
      try { localStorage.setItem(key,choice.value); describe() }
      catch (_) { choice.value = 'mobile'; note.textContent = 'Could not save the setting. Check free storage.' }
    }
    describe()
    field.append(label,note)
    if (sim) parent.append(field)
    else parent.prepend(field)
  }

  function cab() {
    const tools = get('cabTools30')
    const drive = get('resume28')
    const source = get('camera')
    const gear = get('trans')
    if (!tools || !drive || !source || !gear) return
    const choices = node('div',null,'androidCab')
    const camera = node('select')
    camera.id = 'androidView'
    const shift = node('select')
    shift.id = 'androidShift'
    for (const [title, el] of [['Camera',camera], ['Gearbox',shift]]) {
      const label = node('label',title,'quality29'); label.append(el); choices.append(label)
    }
    const hint = node('p',null,'androidHint')
    const grid = node('div',null,'driveGrid29 androidKeys')
    const keys = [['Ignition','enter'],['Neutral / drive','n'],['Window','.'],
      ['Sun blind','visor10',true],['Luggage bay',',',true],['Ride monitor',"'",true],
      ['Operations','f2',true],['Refuel / rest','f'],['Garage','tab'],
      ['Save photo','f11'],['Record clip','f12'],['Frame timing','f3']]
    const refresh = () => {
      const hindi = document.documentElement.lang === 'hi'
      for (const [select,original] of [[camera,source],[shift,gear]]) {
        select.replaceChildren()
        for (const opt of original.options) {
          const option = new Option(opt.textContent,opt.value)
          option.disabled = opt.disabled || opt.hidden
          select.append(option)
        }
        select.selectedIndex = original.selectedIndex
      }
      const car = document.body.classList.contains('car8')
      for (const item of grid.querySelectorAll('[data-coach]')) item.hidden=car
      const titles = ['इंजन','न्यूट्रल / ड्राइव','खिड़की','सन ब्लाइंड','सामान की डिक्की','सफ़र मॉनिटर',
        'पार्सल व सर्विस','ईंधन / विश्राम','गैरेज','फ़ोटो लें','वीडियो बनाएँ','फ़्रेम टाइम']
      for (let n=0;n<keys.length;n++) grid.children[n].textContent=hindi?titles[n]:keys[n][0]
      camera.parentElement.firstChild.nodeValue=hindi?'कैमरा':'Camera'
      shift.parentElement.firstChild.nodeValue=hindi?'गियरबॉक्स':'Gearbox'
      const ops=grid.querySelector('[data-act="f2"]')
      ops.disabled=get('park28')?.getAttribute('aria-pressed')!=='true'
      if (ops.disabled) ops.textContent=hindi?'पहले पार्क करें':'Park for operations'
      grid.querySelector('[data-act="f12"]').textContent =
        get('recordLight').hidden ? (hindi?'वीडियो बनाएँ':'Record clip') : (hindi?'रिकॉर्डिंग रोकें':'Stop recording')
      grid.querySelector('[data-act="f3"]').setAttribute('aria-pressed',String(!get('statsLive').hidden))
      hint.textContent = gear.value === 'Manual' ? 'Tap + or − to shift. Tap R for reverse.' :
        car ? 'Tap a camera to change view. Stop before switching off the engine.' :
        'For a parcel job, park after boarding, open the luggage bay and choose Operations.'
      if(hindi) hint.textContent=gear.value==='Manual'?'गियर बदलने के लिए + या − दबाएँ। रिवर्स के लिए R दबाएँ।':
        car?'कैमरा चुनकर दृश्य बदलें। इंजन बंद करने से पहले रुकें।':'यात्री बैठने के बाद पार्क करें। सामान की डिक्की खोलें और पार्सल व सर्विस चुनें।'
    }
    for (const [name,cmd,coach] of keys) {
      const button = node('button',name)
      button.type = 'button'; button.dataset.act = cmd
      if (coach) button.dataset.coach = 'yes'
      // Existing document-level control handler applies the command exactly once.
      button.onclick = () => { drive.click() }
      grid.append(button)
    }
    camera.onchange = () => {
      source.selectedIndex = camera.selectedIndex
      source.dispatchEvent(new Event('change',{bubbles:true}))
      drive.click()
    }
    shift.onchange = () => {
      if (shift.value === 'Manual' && get('autoClutch')) {
        const clutch = get('autoClutch')
        clutch.value='1'
        clutch.dispatchEvent(new Event('change',{bubbles:true}))
      }
      gear.selectedIndex = shift.selectedIndex
      gear.dispatchEvent(new Event('change',{bubbles:true}))
      refresh()
    }
    get('cab31').addEventListener('click', refresh)
    choices.append(hint,grid)
    tools.append(choices)
    refresh()

    // Use a real stop target instead of asking Android players to press F12.
    const dot = get('recordLight')
    if (!dot || !get('clipViewer') || !document.body) return
    dot.textContent = '●  Stop clip'
    dot.dataset.act = 'f12'
    dot.setAttribute('role','button')
    dot.setAttribute('aria-label','Stop recording')
    dot.tabIndex = 0
    dot.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') {e.preventDefault();dot.click()} }
    const clip = get('clipViewer')
    new MutationObserver(() => {
      if (!clip.hidden && !get('hud').hidden && get('overlay').hidden) {
        if (!get('coachHelp28').open) get('pause29').click()
        // The trip stays paused until the player explicitly resumes.
        if (get('coachHelp28').open) get('coachHelp28').append(clip)
      }
      if (clip.hidden && clip.parentNode !== document.body) document.body.append(clip)
    }).observe(clip,{attributes:true,attributeFilter:['hidden']})
    // F2 creates an operations ledger on its first use. Keep the original
    // vehicle/boarding checks, handler and live amounts.
    const mark = new MutationObserver(records => {
      for (const rec of records) for (const div of rec.addedNodes) {
        if (div.tagName==='DIV' && div.querySelector('strong')?.textContent.trim().startsWith('OPERATIONS') &&
            div.querySelector('button')?.textContent==='Close') {
          div.id = 'androidOperations'
          div.querySelector('strong').textContent = 'OPERATIONS'
          const details = div.children[2]
          const touchText = () => {
            const text = details.textContent
            if (text.includes('Comma opens the parcel bay.')) details.textContent =
              text.replace('Comma opens the parcel bay.', 'Open the luggage bay in Cab controls.')
          }
          touchText()
          new MutationObserver(touchText).observe(details,{childList:true})
          mark.disconnect()
          return
        }
      }
    })
    mark.observe(document.body,{childList:true})
    const previous = window.mpBusAndroidBack
    window.mpBusAndroidBack = function () {
      if (!clip.hidden) { get('clipClose').click(); return true }
      const ops = get('androidOperations')
      if (ops && !ops.hidden) { ops.querySelector('button').click(); return true }
      return previous ? previous() : false
    }
  }

  function init() {
    if (!sim) {
      const help = document.querySelector('#guide .help')
      if (help) {
        const first = help.querySelector('p')
        if (first?.firstChild?.nodeType===3)
          first.firstChild.nodeValue = 'The game opens sideways in full screen. To hold the phone upright, choose Portrait under '
        const last = Array.from(help.querySelectorAll('p')).pop()
        if (last) last.textContent = 'In Pause → Cab controls, choose a camera, change gears or record your drive. Use Career → Driver & saves to move a driver profile between the web game and this app.'
        profile(help)
      }
      return
    }
    if (!get('coachHelp28')) return
    profile(get('setupPane31'))
    cab()
    const label = get('status')
    if (!label) return
    const update = () => {
      if (innerWidth >= innerHeight && label.textContent.includes('Turn your phone sideways'))
        label.textContent = 'Preparing your coach and depot…'
      if (/WebGL 2\. Try opening/i.test(label.textContent))
        label.textContent = 'Update Android System WebView and Chrome, then try again. This phone needs WebGL 2.'
    }
    const reportBootError = err => {
      if (window.__mpBootStep) return
      const msg = err ? (typeof err === 'string' ? err : err.message || String(err)) : ''
      if (msg) {
        label.textContent = 'Engine load error: ' + msg.slice(0, 180)
        const reload = get('reload27')
        if (reload) reload.hidden = false
      }
    }
    addEventListener('error', e => {
      if (window.__mpBootStep) return
      if (e.error) reportBootError(e.error)
      else if (e.message) reportBootError(e.message)
      else if (e.target && e.target.tagName === 'SCRIPT' && /bootstrap/i.test(e.target.src || '')) {
        reportBootError('Could not fetch ' + e.target.src)
      }
    }, true)
    addEventListener('unhandledrejection', e => {
      if (!window.__mpBootStep && e.reason) reportBootError(e.reason)
    })
    // Some old providers cannot even parse the bootstrap module. Leave a
    // retry control and report the boot step when that happens.
    setTimeout(() => {
      if (!window.__mpBootStep && !get('loading')?.hidden && !get('start6')?.onclick && get('reload27')?.hidden) {
        label.textContent = 'Could not start the game engine. Tap Try again to reload.'
        get('reload27').hidden = false
      }
    }, 15000)
    setTimeout(() => {
      if (!get('loading')?.hidden && !get('start6')?.onclick && get('reload27')?.hidden) {
        label.textContent = window.__mpBootStep
          ? 'Still loading (' + window.__mpBootStep + '). Tap Try again if it stays stuck.'
          : 'Could not start the game engine. Tap Try again to reload.'
        get('reload27').hidden = false
      }
    }, 92000)
    new MutationObserver(update).observe(label,{subtree:true,childList:true,characterData:true})
    update()
  }
  addEventListener('DOMContentLoaded',init,{once:true})
})()
