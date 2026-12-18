/* Walk and talk with Affan: a live chat over Crisp, drawn inside the game.
   Crisp's own chat window stays hidden; its API only carries the messages.
   1. Connecting: Crisp sends Affan a "someone wants to talk" message, the game waits.
   2. Live: on Affan's first reply both characters start strolling the district, and
      messages appear as speech bubbles over their heads.
   3. Away: no reply within 3 minutes, so the game offers Affan's email instead.
   Where there is no game to walk in (the title screen, the resume page) the same
   chat opens as a chat room instead. */
(function () {
  // Crisp carries the messages only: its own launcher and window stay hidden.
  window.$crisp = window.$crisp || [];
  window.CRISP_WEBSITE_ID = 'b908d234-adf2-422d-9f02-f7f52081ff14';
  window.$crisp.push(['safe', true], ['do', 'chat:hide'], ['on', 'chat:closed', () => window.$crisp.push(['do', 'chat:hide'])]);
  const loader = document.createElement('script');
  loader.src = 'https://client.crisp.chat/l.js'; loader.async = true;
  document.head.appendChild(loader);

  // A note in Affan's Crisp inbox when someone visits (once per visitor per day):
  // the approximate location from the visitor's IP (looked up with GeoJS, a free
  // service with no key) plus what only the browser knows.
  (function noteVisit() {
    if (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) || navigator.webdriver) return;
    const page = document.body?.dataset.chat === 'instant' ? 'Resume' : 'Game (Career District)';
    // Once per visitor: the same browser coming back within a day (any page, any tab,
    // reloads included) sends nothing more.
    const key = 'affan-visit-noted', DAY = 24 * 60 * 60 * 1000;
    try {
      if (Date.now() - Number(localStorage.getItem(key) || 0) < DAY) return;
      localStorage.setItem(key, String(Date.now()));
    } catch (e) { return; /* no storage: skip rather than risk repeats */ }
    const ua = navigator.userAgent;
    const device = /iPad|Tablet/i.test(ua) ? 'Tablet' : /Mobi|iPhone|Android/i.test(ua) ? 'HP' : 'Laptop/PC';
    const os = /iPhone|iPad|iPod/.test(ua) ? 'iOS' : /Android/.test(ua) ? 'Android' : /Mac OS X/.test(ua) ? 'macOS' : /Windows/.test(ua) ? 'Windows' : /Linux/.test(ua) ? 'Linux' : '';
    const browser = /Edg\//.test(ua) ? 'Edge' : /OPR\//.test(ua) ? 'Opera' : /CriOS|Chrome\//.test(ua) ? 'Chrome' : /FxiOS|Firefox\//.test(ua) ? 'Firefox' : /Safari\//.test(ua) ? 'Safari' : '';
    let from = 'langsung (ketik alamat / bookmark)';
    try { if (document.referrer && new URL(document.referrer).host !== location.host) from = new URL(document.referrer).host.replace(/^www\./, ''); } catch (e) { /* keep default */ }
    const utm = new URLSearchParams(location.search).get('utm_source');
    if (utm) from += ' (utm: ' + utm + ')';
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '?';
    const off = -new Date().getTimezoneOffset() / 60;
    const local = new Date().toLocaleString('id-ID', { weekday: 'short', hour: '2-digit', minute: '2-digit' });
    const lines = ['👀 Pengunjung baru · ' + page,
      '🕒 Zona waktu: ' + tz + ' (UTC' + (off >= 0 ? '+' : '') + off + ') · jam di sana ' + local,
      '🌐 Bahasa browser: ' + (navigator.languages || [navigator.language]).slice(0, 3).join(', '),
      '📱 Perangkat: ' + [device, os, browser].filter(Boolean).join(' · ') + ' · layar ' + screen.width + '×' + screen.height,
      '🔗 Datang dari: ' + from];
    // Sent as soon as Crisp has opened this visitor's session (a message queued before
    // that may wait until the chat is opened), without waiting for the chat.
    const whenReady = go => {
      let done = false;
      const fire = () => { if (!done) { done = true; go(); } };
      window.$crisp.push(['on', 'session:loaded', fire]);
      const t0 = Date.now(), poll = setInterval(() => {
        let id = null; try { id = window.$crisp.get?.('session:identifier'); } catch (e) { /* not ready */ }
        if (id || Date.now() - t0 > 20000) { clearInterval(poll); fire(); }
      }, 300);
    };
    const send = place => whenReady(() => window.$crisp.push(['do', 'message:send', ['text', [lines[0], place, ...lines.slice(1)].join('\n')]]));
    const fallback = '📍 Lokasi kira-kira: tidak terbaca (lihat panel pengunjung Crisp)';
    let sent = false;
    const once = place => { if (!sent) { sent = true; send(place); } };
    setTimeout(() => once(fallback), 4000);
    fetch('https://get.geojs.io/v1/ip/geo.json', { cache: 'no-store' })
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(g => {
        const where = [g.city, g.region, g.country].filter((v, i, a) => v && a.indexOf(v) === i).join(', ');
        if (!where) return once(fallback);
        const isp = g.organization_name ? ' · jaringan ' + String(g.organization_name).replace(/^AS\d+\s*/, '') : '';
        const map = g.latitude && g.longitude ? '\n🗺️ Titik kira-kira: https://maps.google.com/?q=' + (+g.latitude).toFixed(2) + ',' + (+g.longitude).toFixed(2) : '';
        once('📍 Lokasi kira-kira (dari IP): ' + where + isp + map);
      })
      .catch(() => once(fallback));
  })();

  const WAIT_MS = 3 * 60 * 1000;
  const BUBBLE_MS = 9000;
  const copy = {
    id: {
      connecting: 'Menyambungkan ke Affan…',
      connectingBody: 'Affan baru saja dapat notifikasi. Tunggu sebentar, ya.',
      cancel: 'Batal', close: 'Tutup', end: 'Selesai ngobrol', send: 'Kirim',
      placeholder: 'Tulis pesan ke Affan…',
      away: 'Affan sedang tidak tersedia',
      awayBody: 'Kirim email saja, nanti Affan balas ke sana.',
      live: 'Tersambung dengan Affan',
      notify: '👋 Halo Affan! Ada pengunjung portfolio yang ingin ngobrol langsung denganmu sekarang.',
      // Status notes for Affan's Crisp inbox.
      ended: '🔚 Pengunjung menekan "Selesai ngobrol" dan sudah keluar dari obrolan.',
      cancelled: '↩️ Pengunjung membatalkan sebelum kamu membalas.',
      timedOut: '⏱️ Tidak ada balasan dalam 3 menit. Pengunjung diarahkan untuk mengirim email.',
      you: 'Kamu', file: '📎 Lampiran',
      role: 'Software Quality Assurance', waiting: 'Menunggu Affan membalas…', online: 'Online',
      unavailable: 'Tidak tersedia', offline: 'Chat sedang tidak bisa tersambung.',
      hideLog: 'Sembunyikan chat', showLog: 'Tampilkan chat',
      emoji: 'Emoji', gif: 'GIF', more: 'Emoji & GIF', gifSearch: 'Cari GIF…', gifNone: 'GIF tidak ditemukan.', gifError: 'GIF tidak bisa dimuat sekarang.',
      greeting: 'Hai! 👋 Aku Affan. Makasih sudah mampir ke resume-ku. Tulis pesanmu di sini, aku balas secepatnya. Kalau lebih nyaman lewat email, kirim ke {email}.',
      away2: 'Akan membalas secepatnya',
    },
    en: {
      connecting: 'Connecting to Affan…',
      connectingBody: 'Affan just got a notification. Hang on a moment.',
      cancel: 'Cancel', close: 'Close', end: 'End chat', send: 'Send',
      placeholder: 'Write to Affan…',
      away: 'Affan isn’t available right now',
      awayBody: 'Send an email instead and Affan will reply there.',
      live: 'Connected with Affan',
      notify: '👋 Hi Affan! A visitor on your portfolio wants to chat with you right now.',
      ended: '🔚 The visitor clicked "End chat" and left the conversation.',
      cancelled: '↩️ The visitor cancelled before you replied.',
      timedOut: '⏱️ No reply within 3 minutes. The visitor was pointed to email instead.',
      you: 'You', file: '📎 Attachment',
      role: 'Software Quality Assurance', waiting: 'Waiting for Affan to reply…', online: 'Online',
      unavailable: 'Unavailable', offline: 'The chat can’t connect right now.',
      hideLog: 'Hide chat', showLog: 'Show chat',
      emoji: 'Emoji', gif: 'GIF', more: 'Emoji & GIFs', gifSearch: 'Search GIFs…', gifNone: 'No GIFs found.', gifError: 'GIFs can’t load right now.',
      greeting: 'Hi! 👋 I’m Affan. Thanks for stopping by my resume. Leave me a message here and I’ll reply as soon as I can. If email suits you better, write to {email}.',
      away2: 'Replies as soon as possible',
    },
  };
  const lang = () => window.QuestI18n?.current || (document.documentElement.lang || 'en').slice(0, 2);
  const t = () => copy[lang()] || copy.en;
  const crisp = (...args) => { try { window.$crisp.push(args); } catch (e) { /* Crisp unavailable */ } };
  const available = () => { try { return window.$crisp.is('website:available') !== false; } catch (e) { return true; } };
  const crispReady = () => !!(window.$crisp && typeof window.$crisp.is === 'function');
  const email = () => document.querySelector('#contact-email-value a')?.textContent
    || (document.getElementById('email-btn')?.getAttribute('href') || '').replace(/^mailto:/, '');

  // Emoji go into the message as text. GIFs come from GIPHY and reach Crisp as its own
  // "animation" message, so Affan sees them as GIFs in his inbox.
  const EMOJI = '😀 😁 😂 🤣 😊 😍 🥰 😎 🤔 😅 😭 😴 🙏 👍 👏 🙌 👋 🤝 💪 ✌️ 👀 🔥 ✨ 🎉 🚀 ✅ ❌ 🐞 💡 ☕ 💼 📄 📧 💻 📱 🤖 ❤️ 💚 💯 ⭐'.split(' ');
  // GIPHY API key (a public, client-side key from developers.giphy.com). Empty hides the GIF tab.
  const GIPHY_KEY = '0JwejK9WkLfvNzmUYiP3GPwIVFrd1yfJ';
  const giphyKey = () => window.QUEST_GIPHY_KEY || GIPHY_KEY;
  const gifsOn = () => !!giphyKey();

  let session = null, hooked = false;

  function hook() {
    if (hooked) return;
    hooked = true;
    crisp('on', 'message:received', message => receive(message));
    crisp('on', 'message:compose:received', compose => {
      if (!session || session.phase !== 'live') return;
      session.typing = compose?.type === 'start';
    });
  }

  // `instant`: the chat room opens ready to type, with Affan's greeting first, instead
  // of waiting for his reply (the resume page).
  function start(options = {}) {
    if (session) return true;
    window.QuestExperience?.close(false);
    const mode = window.QuestGame?.enterChat?.() ? 'stroll' : 'room';
    session = { gifAsk: 0, mode, instant: !!options.instant && mode === 'room', phase: 'connecting', start: performance.now(), typing: false, last: { me: null, affan: null }, raf: 0 };
    session.el = build();
    fitKeyboard(true);
    // Folded by default; a visitor who opens the history keeps it open next time.
    if (mode === 'stroll') { let folded = true; try { folded = localStorage.getItem(FOLD_KEY) !== '0'; } catch (e) { /* none */ } fold(folded); }
    tick();
    const had = restore();
    if (session.instant) {
      setPhase('live');
      if (!had) add('affan', t().greeting.replace('{email}', email()));
    }
    // Crisp's script may still be loading: give it a few seconds before giving up.
    const begin = performance.now();
    (function connect() {
      if (!session) return;
      if (crispReady()) {
        hook();
        crisp('do', 'chat:hide');
        // The resume chat stays silent until the visitor writes something.
        if (!session.instant) crisp('do', 'message:send', ['text', t().notify]);
        if (session.instant) session.status = available() ? null : t().away2;
        else session.timer = setTimeout(() => setPhase('away'), WAIT_MS - (performance.now() - begin));
      } else if (performance.now() - begin > 6000) setPhase('away', true);
      else setTimeout(connect, 300);
    })();
    return true;
  }

  function tray(c) {
    return `<div class="talk-tray" hidden>
        <div class="talk-tabs" role="tablist"${gifsOn() ? '' : ' hidden'}><button type="button" class="talk-tab on" data-tab="emoji" role="tab">${c.emoji}</button><button type="button" class="talk-tab" data-tab="gif" role="tab">${c.gif}</button></div>
        <div class="talk-grid emoji" data-panel="emoji">${EMOJI.map(e => `<button type="button" data-emoji="${e}" aria-label="${e}">${e}</button>`).join('')}</div>
        <div class="talk-gifs" data-panel="gif" hidden>
          <input type="search" class="talk-gif-q" placeholder="${c.gifSearch}" aria-label="${c.gifSearch}" autocomplete="off">
          <div class="talk-gif-grid" aria-live="polite"></div>
          <small class="talk-giphy">Powered by GIPHY</small>
        </div>
      </div>`;
  }
  // In the district the history can fold away, leaving only the message box: the
  // conversation still shows in the bubbles over both heads. The choice is remembered.
  const FOLD_KEY = 'affan-chat-folded';
  function fold(folded) {
    if (!session || session.mode !== 'stroll') return;
    session.folded = folded;
    try { localStorage.setItem(FOLD_KEY, folded ? '1' : '0'); } catch (e) { /* storage unavailable */ }
    session.el.classList.toggle('folded', folded);
    const btn = session.el.querySelector('.talk-fold'), c = t();
    btn.textContent = folded ? '▴ ' + c.showLog : '▾ ' + c.hideLog;
    btn.setAttribute('aria-expanded', String(!folded));
    if (!folded) { const log = part('.talk-log'); log.scrollTop = log.scrollHeight; }
  }
  function toggleTray(open) {
    if (!session) return;
    const trayEl = part('.talk-tray'), plus = part('.talk-plus');
    if (!trayEl) return;
    session.tray = open ?? !session.tray;
    if (session.tray && session.phase !== 'live') session.tray = false;
    trayEl.hidden = !session.tray;
    plus.setAttribute('aria-expanded', String(session.tray));
    plus.classList.toggle('on', session.tray);
  }
  function showTab(name) {
    part('.talk-tray').querySelectorAll('.talk-tab').forEach(b => b.classList.toggle('on', b.dataset.tab === name));
    part('.talk-tray').querySelectorAll('[data-panel]').forEach(g => { g.hidden = g.dataset.panel !== name; });
    if (name === 'gif') { const q = part('.talk-gif-q'); if (!part('.talk-gif-grid').children.length) loadGifs(''); q.focus(); }
  }
  // An emoji goes into the message box at the cursor, like any chat app.
  function insertEmoji(e) {
    const input = part('.talk-form input[type=text]');
    const at = input.selectionStart ?? input.value.length, to = input.selectionEnd ?? at;
    input.value = input.value.slice(0, at) + e + input.value.slice(to);
    input.focus();
    input.setSelectionRange(at + e.length, at + e.length);
  }
  // Trending GIFs first, search results as the visitor types.
  let gifTimer = 0;
  async function loadGifs(query) {
    if (!session || !gifsOn()) return;
    const grid = part('.talk-gif-grid'), ask = ++session.gifAsk;
    const params = new URLSearchParams({ api_key: giphyKey(), limit: '24', rating: 'g', bundle: 'messaging_non_clips' });
    if (query) params.set('q', query);
    try {
      const res = await fetch(`https://api.giphy.com/v1/gifs/${query ? 'search' : 'trending'}?${params}`);
      const { data = [] } = await res.json();
      if (!session || ask !== session.gifAsk) return;
      grid.innerHTML = '';
      if (!data.length) { grid.textContent = t().gifNone; return; }
      for (const gif of data) {
        const preview = gif.images?.fixed_width_small?.url || gif.images?.fixed_width?.url;
        const full = gif.images?.downsized?.url || gif.images?.original?.url;
        if (!preview || !full) continue;
        // Affan gets the bigger GIF; the visitor's own chat shows the light 200px one.
        const show = gif.images?.fixed_width?.url || preview;
        const b = document.createElement('button');
        b.type = 'button'; b.dataset.gif = full; b.dataset.show = show; b.title = gif.title || 'GIF';
        const img = document.createElement('img');
        img.src = preview; img.alt = gif.title || 'GIF'; img.loading = 'lazy';
        b.appendChild(img);
        grid.appendChild(b);
      }
    } catch (e) { if (session && ask === session.gifAsk) grid.textContent = t().gifError; }
  }
  function sendGif(url, title, show) {
    if (!session || session.phase !== 'live') return;
    crisp('do', 'message:send', ['animation', { url, type: 'image/gif' }]);
    session.wrote = true;
    add('me', title || 'GIF', { img: show || url });
  }

  function build() {
    const c = t();
    const el = document.createElement('div');
    el.className = 'talk' + (session.mode === 'room' ? ' room' : '');
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', c.live);
    // Only the active mode's markup: the stroll overlay or the chat room.
    el.innerHTML = session.mode === 'room' ? `
      <div class="talk-room">
        <header class="talk-room-head"><span class="talk-avatar" aria-hidden="true">a.</span>
          <div><b>Affan Hasby</b><small><span class="talk-dot"></span><span class="talk-status">${c.connecting}</span></small></div>
          <button type="button" class="talk-x talk-end" aria-label="${c.end}">×</button></header>
        <div class="talk-room-body">
          <div class="talk-room-wait"><div class="talk-signal" aria-hidden="true"><i></i><i></i><i></i><span>a.</span></div>
            <p>${c.connectingBody}</p><span class="talk-clock">3:00</span></div>
          <div class="talk-room-away"><b>${c.away}</b><p class="talk-away-text">${c.awayBody}</p><a class="talk-mail" href="mailto:${email()}">✉ ${email()}</a></div>
          <ol class="talk-log talk-room-log" aria-live="polite"></ol>
        </div>
        ${tray(c)}
        <form class="talk-form talk-room-form"><button type="button" class="talk-plus" aria-label="${c.more}" aria-expanded="false" disabled><svg viewBox="0 0 42 42" aria-hidden="true"><circle cx="15" cy="16.5" r="2.2" class="eye"/><circle cx="27" cy="16.5" r="2.2" class="eye"/><path d="M12.5 24.5c2 3.4 5 5.1 8.5 5.1s6.5-1.7 8.5-5.1"/></svg></button><input type="text" maxlength="600" autocomplete="off" placeholder="${c.waiting}" aria-label="${c.placeholder}" disabled>
          <button type="submit" disabled>${c.send}</button></form>
      </div>` : `
      <div class="talk-card talk-connect" aria-live="polite">
        <div class="talk-signal" aria-hidden="true"><i></i><i></i><i></i><span>a.</span></div>
        <b>${c.connecting}</b><p>${c.connectingBody}</p>
        <span class="talk-clock">3:00</span>
        <button type="button" class="talk-ghost talk-cancel">${c.cancel}</button>
      </div>
      <div class="talk-card talk-away" aria-live="polite">
        <b>${c.away}</b><p>${c.awayBody}</p>
        <a class="talk-mail" href="mailto:${email()}">✉ ${email()}</a>
        <button type="button" class="talk-ghost talk-cancel">${c.close}</button>
      </div>
      <div class="talk-live">
        <div class="talk-head"><span class="talk-dot"></span>${c.live}<button type="button" class="talk-ghost talk-fold" aria-expanded="true"></button><button type="button" class="talk-ghost talk-end">${c.end}</button></div>
        <ol class="talk-log" aria-live="polite"></ol>
        ${tray(c)}
        <form class="talk-form"><button type="button" class="talk-plus" aria-label="${c.more}" aria-expanded="false"><svg viewBox="0 0 42 42" aria-hidden="true"><circle cx="15" cy="16.5" r="2.2" class="eye"/><circle cx="27" cy="16.5" r="2.2" class="eye"/><path d="M12.5 24.5c2 3.4 5 5.1 8.5 5.1s6.5-1.7 8.5-5.1"/></svg></button><input type="text" maxlength="600" autocomplete="off" placeholder="${c.placeholder}" aria-label="${c.placeholder}">
          <button type="submit">${c.send}</button></form>
      </div>
      <div class="talk-bubble me" aria-hidden="true"></div>
      <div class="talk-bubble affan" aria-hidden="true"></div>`;
    el.dataset.phase = 'connecting';
    el.querySelectorAll('.talk-cancel, .talk-end').forEach(b => b.addEventListener('click', end));
    el.querySelectorAll('.talk-log').forEach(log => log.addEventListener('scroll', () => fade(log), { passive: true }));
    el.querySelectorAll('.talk-form').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); send(); }));
    el.addEventListener('click', e => {
      if (e.target.closest('.talk-fold')) { fold(!session.folded); return; }
      const plus = e.target.closest('.talk-plus'), tab = e.target.closest('.talk-tab');
      const emoji = e.target.closest('[data-emoji]'), gif = e.target.closest('[data-gif]');
      if (plus) toggleTray();
      else if (tab) showTab(tab.dataset.tab);
      else if (emoji) insertEmoji(emoji.dataset.emoji);
      else if (gif) { sendGif(gif.dataset.gif, gif.title, gif.dataset.show); toggleTray(false); }
    });
    el.addEventListener('input', e => {
      if (!e.target.classList.contains('talk-gif-q')) return;
      clearTimeout(gifTimer);
      gifTimer = setTimeout(() => loadGifs(e.target.value.trim()), 350);
    });
    el.addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      if (session?.tray) toggleTray(false); else end();
    });
    // The room closes when the dimmed backdrop around it is clicked.
    if (session.mode === 'room') el.addEventListener('click', e => { if (e.target === el) end(); });
    document.body.appendChild(el);
    (session.mode === 'room' ? el.querySelector('.talk-x') : el.querySelector('.talk-cancel')).focus();
    return el;
  }

  const part = sel => session.el.querySelector((session.mode === 'room' ? '.talk-room ' : '.talk-live ') + sel);
  function setPhase(phase, offline = false) {
    if (!session) return;
    session.phase = phase;
    session.el.dataset.phase = phase;
    const c = t(), status = session.el.querySelector('.talk-status') || {};
    if (phase === 'away') {
      clearTimeout(session.timer);
      if (offline) session.el.querySelectorAll('.talk-away p, .talk-away-text').forEach(p => { p.textContent = c.offline + ' ' + c.awayBody; });
      else crisp('do', 'message:send', ['text', c.timedOut]);
      status.textContent = c.unavailable;
      if (session.mode === 'stroll') session.el.querySelector('.talk-away .talk-cancel').focus();
    }
    if (phase === 'live') {
      clearTimeout(session.timer);
      status.textContent = c.online;
      if (session.mode === 'stroll') window.QuestGame?.startStroll();
      window.GameAudio?.dialogOpen?.();
      const input = part('.talk-form input');
      input.disabled = false; part('.talk-form button[type=submit]').disabled = false; part('.talk-plus').disabled = false;
      input.placeholder = c.placeholder;
      input.focus();
    }
  }

  // Affan's replies. Automated Crisp messages (triggers, bots, campaigns) don't count.
  function receive(message) {
    if (!session || !message) return;
    if (message.from && message.from !== 'operator') return;
    if (/trigger|bot|campaign|helpdesk/i.test(String(message.origin || ''))) return;
    crisp('do', 'chat:hide');
    const c = message.content;
    const text = typeof c === 'string' ? c : (c && (c.text || c.name || c.url)) || t().file;
    // Pictures and GIFs Affan sends from Crisp show as pictures.
    const image = c && typeof c === 'object' && /^https:\/\//.test(c.url || '') && (/^image\//.test(c.type || '') || message.type === 'animation') ? c.url : null;
    if (session.phase !== 'live') setPhase('live');
    session.typing = false;
    add('affan', text, image ? { img: image } : {});
  }

  function send() {
    if (!session || session.phase !== 'live') return;
    const input = part('.talk-form input');
    const text = input?.value.trim();
    if (!text) return;
    input.value = '';
    crisp('do', 'message:send', ['text', text]);
    session.wrote = true;
    add('me', text);
  }

  // The conversation is kept on this device, so reopening the chat shows it again.
  const HISTORY_KEY = 'affan-chat-history';
  let history = null;
  const loadHistory = () => { try { return JSON.parse(localStorage.getItem(HISTORY_KEY)) || []; } catch (e) { return []; } };
  function saveHistory(entry) {
    history = [...(history || loadHistory()), entry].slice(-80);
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(history)); } catch (e) { /* storage unavailable */ }
  }
  function restore() {
    history = loadHistory();
    history.forEach(m => add(m.who, m.text, m.img ? { img: m.img, restored: true } : { restored: true }));
    return history.length;
  }

  function add(who, text, extra = {}) {
    if (!extra.restored) {
      session.last[who] = { text, img: extra.img, at: performance.now() };
      saveHistory(extra.img ? { who, text, img: extra.img } : { who, text });
    }
    const item = document.createElement('li');
    item.className = who + (extra.img ? ' pic' : '');
    const name = document.createElement('b');
    name.textContent = who === 'me' ? t().you : 'Affan';
    const body = document.createElement('span');
    if (extra.img) {
      const img = document.createElement('img');
      img.src = extra.img; img.alt = text;
      // A picture that fails to load falls back to its name.
      // GIFs paint top to bottom while they download: keep a soft placeholder until
      // the whole picture is in, so no half-drawn frame shows.
      item.classList.add('loading');
      img.addEventListener('error', () => { item.classList.remove('pic', 'loading'); body.textContent = text; }, { once: true });
      img.addEventListener('load', () => { item.classList.remove('loading'); const log = part('.talk-log'); if (log) toNewest(log); }, { once: true });
      body.appendChild(img);
    } else body.textContent = text;
    item.append(name, body);
    const log = part('.talk-log');
    if (newestFirst()) { log.prepend(item); while (log.children.length > 80) log.lastChild.remove(); }
    else { log.appendChild(item); while (log.children.length > 80) log.firstChild.remove(); }
    toNewest(log);
    fade(log);
    if (who === 'affan' && !extra.restored) window.GameAudio?.dialogTick?.();
  }

  function fade(log) { log.classList.toggle('more', !newestFirst() && log.scrollTop > 4); }
  // The phone chat room (see fitKeyboard) lists the newest message first, right under
  // the message box.
  function newestFirst() { return !!session && session.el?.classList.contains('top'); }
  function toNewest(log) { log.scrollTop = newestFirst() ? 0 : log.scrollHeight; }

  // Bubbles follow the characters' heads every frame.
  function tick() {
    if (!session) return;
    session.raf = requestAnimationFrame(tick);
    const el = session.el;
    // Walk and talk: tell the camera where the open sky between the top of the visible
    // area and the chat panel is, so the two walkers stay in the middle of it.
    if (session.mode === 'stroll') {
      const box = [...el.querySelectorAll('.talk-live,.talk-card')].map(n => n.getBoundingClientRect()).find(r => r.height > 0);
      const canvas = document.querySelector('#game-root canvas')?.getBoundingClientRect();
      if (canvas && canvas.height) {
        // The open area: what is visible (above the keyboard), minus the chat panel,
        // which sits at the bottom on big screens and at the top on phones.
        const vv = window.visualViewport;
        let top = Math.max(canvas.top, vv ? vv.offsetTop : 0), bottom = Math.min(canvas.bottom, vv ? vv.offsetTop + vv.height : canvas.bottom);
        if (box) { if (box.top + box.height / 2 < (top + bottom) / 2) top = Math.max(top, box.bottom); else bottom = Math.min(bottom, box.top); }
        window.QuestChatView = { frac: Math.min(.85, Math.max(.15, ((top + bottom) / 2 - canvas.top) / canvas.height)) };
      }
    }
    if (session.phase === 'connecting') {
      const left = Math.max(0, WAIT_MS - (performance.now() - session.start)) / 1000;
      const clock = `${Math.floor(left / 60)}:${String(Math.floor(left % 60)).padStart(2, '0')}`;
      el.querySelectorAll('.talk-clock').forEach(clockEl => { if (clockEl.textContent !== clock) clockEl.textContent = clock; });
    }
    if (session.mode === 'room') {
      // Affan's typing shows as a line in the room.
      const status = el.querySelector('.talk-status'), want = session.phase === 'live' ? (session.typing ? '•••' : session.status || t().online) : null;
      if (want && status.textContent !== want) status.textContent = want;
      return;
    }
    const pos = window.QuestGame?.chatPositions?.();
    const world = window.QuestWorld3D;
    const boxes = [];
    for (const who of ['me', 'affan']) {
      const bubble = el.querySelector('.talk-bubble.' + who);
      const last = session.last[who];
      const typing = who === 'affan' && session.typing;
      const fresh = last && performance.now() - last.at < BUBBLE_MS;
      const head = pos && world?.project(pos[who].x, pos[who].y, 2.2);
      const show = session.phase === 'live' && (fresh || typing) && head;
      bubble.classList.toggle('show', !!show);
      if (!show) continue;
      const content = typing && !fresh ? '•••' : (last.img || last.text);
      if (bubble.dataset.text !== content) {
        bubble.dataset.text = content;
        const pic = content === last?.img && !(typing && !fresh);
        if (pic) { bubble.textContent = ''; const img = document.createElement('img'); img.src = content; img.alt = last.text; bubble.appendChild(img); }
        else bubble.textContent = content;
        bubble.classList.toggle('pic', pic);
        bubble.classList.toggle('dots', content === '•••');
      }
      const w = bubble.offsetWidth, h = bubble.offsetHeight;
      const x = Math.max(8, Math.min(innerWidth - w - 8, head.x - w / 2));
      boxes.push({ bubble, head, w, h, x, y: head.y - h - 12, at: typing && !fresh ? Infinity : last.at });
    }
    // The two heads are often close: stack the bubbles, newest message on top.
    if (boxes.length === 2) {
      boxes.sort((a, b) => a.at - b.at);
      const [older, newer] = boxes;
      if (older.x < newer.x + newer.w && newer.x < older.x + older.w && Math.abs(older.y - newer.y) < Math.max(older.h, newer.h) + 6) {
        newer.y = Math.min(newer.y, older.y - newer.h - 8);
        newer.tail = false;
      }
    }
    for (const box of boxes) {
      box.bubble.classList.toggle('no-tail', box.tail === false);
      box.bubble.style.transform = `translate(${Math.round(box.x)}px, ${Math.round(Math.max(8, box.y))}px)`;
      box.bubble.style.setProperty('--tail', Math.max(14, Math.min(box.w - 14, box.head.x - box.x)) + 'px');
    }
  }

  // Phones: the on-screen keyboard covers the bottom of the page without resizing it,
  // so the chat follows the visible area (visualViewport) and sits right above it.
  // Phones. iOS slides the whole page up to uncover a focused field, and the slide
  // jitters with anything that tries to follow it. So nothing follows it: in the game
  // the chat sits at the top of the screen, where the keyboard never reaches, and the
  // resume's chat room locks the page behind it and resizes to the visible height
  // once the keyboard has settled.
  const phone = () => matchMedia('(pointer: coarse)').matches || innerWidth <= 700;
  function fitKeyboard(on) {
    const vv = window.visualViewport, root = document.documentElement;
    if (!on) {
      if (vv) { vv.removeEventListener('resize', fitKeyboard.later); vv.removeEventListener('scroll', fitKeyboard.later); }
      clearTimeout(fitKeyboard.timer);
      if (fitKeyboard.locked) {
        const y = fitKeyboard.locked.y; root.classList.remove('talk-lock'); document.body.style.top = '';
        window.scrollTo(0, y); fitKeyboard.locked = null;
      }
      return;
    }
    if (session.mode === 'room' && phone()) {
      // The message box sits right under the header, where the keyboard never reaches,
      // so iOS never slides the page; the newest message shows just below it.
      session.el.classList.add('top');
      // The page behind the room can't scroll either.
      fitKeyboard.locked = { y: window.scrollY };
      document.body.style.top = -fitKeyboard.locked.y + 'px'; root.classList.add('talk-lock');
      // Drags inside the room only scroll its message list.
      session.el.addEventListener('touchmove', e => { if (!e.target.closest('.talk-room-log,.talk-grid,.talk-gif-grid')) e.preventDefault(); }, { passive: false });
    }
    if (!vv) return;
    fitKeyboard.fit = () => {
      if (!session) return;
      const full = document.documentElement.clientHeight, open = vv.height < full - 120, st = session.el.style;
      if (session.mode === 'room' && vv.offsetTop) window.scrollTo(0, 0);
      st.setProperty('--vv-h', vv.height + 'px');
      const was = session.el.classList.contains('kb');
      session.el.classList.toggle('kb', open);
      if (open && !was) { const log = session.el.querySelector('.talk-room-log'); if (log) toNewest(log); }
    };
    // Wait for the keyboard to finish moving, then fit once.
    fitKeyboard.later = () => { clearTimeout(fitKeyboard.timer); fitKeyboard.timer = setTimeout(fitKeyboard.fit, 90); };
    vv.addEventListener('resize', fitKeyboard.later); vv.addEventListener('scroll', fitKeyboard.later);
    fitKeyboard.fit();
  }
  function end() {
    if (!session) return;
    // Tell Affan how the chat ended (after a timeout he already got a note).
    if (session.phase === 'live' && (!session.instant || session.wrote)) crisp('do', 'message:send', ['text', t().ended]);
    else if (session.phase === 'connecting') crisp('do', 'message:send', ['text', t().cancelled]);
    clearTimeout(session.timer);
    cancelAnimationFrame(session.raf);
    fitKeyboard(false);
    window.QuestChatView = null;
    session.el.remove();
    const mode = session.mode;
    session = null;
    crisp('do', 'chat:hide');
    if (mode === 'stroll') window.QuestGame?.exitChat();
  }

  // Every "talk to Affan" button lands here. The resume page (body[data-chat=instant])
  // opens the room ready to type; the game first closes the About modal.
  window.openCrispChat = function () {
    window.QuestGame?.closeInfoModal?.();
    start({ instant: document.body.dataset.chat === 'instant' });
  };

  window.QuestChat = { start, end, receive, get phase() { return session?.phase || null; } };
})();
