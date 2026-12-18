/* Walk and talk with Affan: a live chat over Crisp, drawn inside the game.
   Crisp's own chat window stays hidden; its API only carries the messages.
   1. Connecting: Crisp sends Affan a "someone wants to talk" message, the game waits.
   2. Live: on Affan's first reply both characters start strolling the district, and
      messages appear as speech bubbles over their heads.
   3. Away: no reply within 3 minutes, so the game offers Affan's email instead. */
(function () {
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
    },
  };
  const t = () => copy[window.QuestI18n?.current] || copy.en;
  const crisp = (...args) => { try { window.$crisp.push(args); } catch (e) { /* Crisp unavailable */ } };
  const crispReady = () => !!(window.$crisp && typeof window.$crisp.is === 'function');
  const email = () => document.querySelector('#contact-email-value a')?.textContent || '';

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

  function start() {
    if (session) return true;
    if (!crispReady() || !window.QuestGame?.enterChat()) return false;
    hook();
    window.QuestExperience?.close(false);
    session = { phase: 'connecting', start: performance.now(), typing: false, last: { me: null, affan: null }, el: build(), raf: 0 };
    crisp('do', 'chat:hide');
    crisp('do', 'message:send', ['text', t().notify]);
    session.timer = setTimeout(() => setPhase('away'), WAIT_MS);
    tick();
    return true;
  }

  function build() {
    const c = t();
    const el = document.createElement('div');
    el.className = 'talk';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', c.live);
    el.innerHTML = `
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
        <div class="talk-head"><span class="talk-dot"></span>${c.live}<button type="button" class="talk-ghost talk-end">${c.end}</button></div>
        <ol class="talk-log" aria-live="polite"></ol>
        <form class="talk-form"><input type="text" maxlength="600" autocomplete="off" placeholder="${c.placeholder}" aria-label="${c.placeholder}">
          <button type="submit">${c.send}</button></form>
      </div>
      <div class="talk-bubble me" aria-hidden="true"></div>
      <div class="talk-bubble affan" aria-hidden="true"></div>`;
    el.dataset.phase = 'connecting';
    el.querySelectorAll('.talk-cancel, .talk-end').forEach(b => b.addEventListener('click', end));
    const log = el.querySelector('.talk-log');
    log.addEventListener('scroll', () => fade(log), { passive: true });
    el.querySelector('.talk-form').addEventListener('submit', e => { e.preventDefault(); send(); });
    el.addEventListener('keydown', e => { if (e.key === 'Escape') end(); });
    document.body.appendChild(el);
    el.querySelector('.talk-cancel').focus();
    return el;
  }

  function setPhase(phase) {
    if (!session) return;
    session.phase = phase;
    session.el.dataset.phase = phase;
    if (phase === 'away') {
      clearTimeout(session.timer);
      crisp('do', 'message:send', ['text', t().timedOut]);
      session.el.querySelector('.talk-away .talk-cancel').focus();
    }
    if (phase === 'live') {
      clearTimeout(session.timer);
      window.QuestGame?.startStroll();
      window.GameAudio?.dialogOpen?.();
      session.el.querySelector('.talk-form input').focus();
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
    if (session.phase !== 'live') setPhase('live');
    session.typing = false;
    add('affan', text);
  }

  function send() {
    const input = session?.el.querySelector('.talk-form input');
    const text = input?.value.trim();
    if (!text) return;
    input.value = '';
    crisp('do', 'message:send', ['text', text]);
    add('me', text);
  }

  function add(who, text) {
    session.last[who] = { text, at: performance.now() };
    const item = document.createElement('li');
    item.className = who;
    const name = document.createElement('b');
    name.textContent = who === 'me' ? t().you : 'Affan';
    const body = document.createElement('span');
    body.textContent = text;
    item.append(name, body);
    const log = session.el.querySelector('.talk-log');
    log.appendChild(item);
    while (log.children.length > 80) log.firstChild.remove();
    log.scrollTop = log.scrollHeight;
    fade(log);
    if (who === 'affan') window.GameAudio?.dialogTick?.();
  }

  function fade(log) { log.classList.toggle('more', log.scrollTop > 4); }

  // Bubbles follow the characters' heads every frame.
  function tick() {
    if (!session) return;
    session.raf = requestAnimationFrame(tick);
    const el = session.el;
    if (session.phase === 'connecting') {
      const left = Math.max(0, WAIT_MS - (performance.now() - session.start)) / 1000;
      const clock = `${Math.floor(left / 60)}:${String(Math.floor(left % 60)).padStart(2, '0')}`;
      const clockEl = el.querySelector('.talk-clock');
      if (clockEl.textContent !== clock) clockEl.textContent = clock;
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
      const content = typing && !fresh ? '•••' : last.text;
      if (bubble.dataset.text !== content) { bubble.dataset.text = content; bubble.textContent = content; bubble.classList.toggle('dots', content === '•••'); }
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

  function end() {
    if (!session) return;
    // Tell Affan how the chat ended (after a timeout he already got a note).
    if (session.phase === 'live') crisp('do', 'message:send', ['text', t().ended]);
    else if (session.phase === 'connecting') crisp('do', 'message:send', ['text', t().cancelled]);
    clearTimeout(session.timer);
    cancelAnimationFrame(session.raf);
    session.el.remove();
    session = null;
    crisp('do', 'chat:hide');
    window.QuestGame?.exitChat();
  }

  window.QuestChat = { start, end, receive, get phase() { return session?.phase || null; } };
})();
