const sleep = ms => new Promise(r => setTimeout(r, ms));
const clock = () => new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
export class Chat {
  constructor(root) {
    this.log = root.querySelector('.log'); this.chips = root.querySelector('.chips');
    this.form = root.querySelector('form'); this.input = root.querySelector('input');
    this.queue = Promise.resolve(); this.handler = null; this.lastYou = null;
    this.log.setAttribute('aria-live', 'polite');
    this.form.addEventListener('submit', e => {
      e.preventDefault(); const t = this.input.value.trim(); if (!t) return;
      this.input.value = ''; this.user(t); this.handler && this.handler(t, 'text');
    });
  }
  add(role, text, cls = '') {
    const d = document.createElement('div'); d.className = `b ${role} ${cls}`.trim();
    const p = document.createElement('span'); p.className = 'tx'; p.textContent = text; d.appendChild(p);
    if (!cls.includes('typing')) {
      const m = document.createElement('small'); m.className = 'tm'; m.textContent = clock() + (role === 'you' ? ' ✓' : ''); d.appendChild(m);
    }
    this.log.appendChild(d); this.scroll(); return d;
  }
  scroll() { this.log.scrollTo({ top: this.log.scrollHeight, behavior: 'smooth' }); }
  user(t) { this.chips.innerHTML = ''; this.lastYou = this.add('you', t); }
  typing() {
    const d = document.createElement('div'); d.className = 'b ai typing'; d.setAttribute('aria-label', 'typing');
    d.innerHTML = '<i></i><i></i><i></i>'; this.log.appendChild(d); this.scroll(); return d;
  }
  bot(text, opts = [], delay) {
    this.chips.innerHTML = '';
    return (this.queue = this.queue.then(async () => {
      const typ = this.typing();
      await sleep(delay ?? Math.min(350 + text.length * 11, 1300));
      typ.remove();
      if (this.lastYou) { const m = this.lastYou.querySelector('.tm'); if (m) { m.textContent = m.textContent.replace('✓', '✓✓'); m.classList.add('read'); } }
      this.add('ai', text); this.setChips(opts); requestAnimationFrame(() => this.scroll());
    }));
  }
  setChips(opts) {
    this.chips.innerHTML = '';
    opts.forEach(o => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = o;
      b.onclick = () => { this.user(o); this.handler && this.handler(o, 'chip'); };
      this.chips.appendChild(b);
    });
  }
  reset() { this.log.innerHTML = ''; this.chips.innerHTML = ''; this.queue = Promise.resolve(); this.lastYou = null; }
}
export const chatMarkup = (ph = 'Type a message', head = null) =>
  (head ? `<div class="chead"><span class="av">${head.letter}</span><div><b>${head.name}</b><small><i class="on"></i>${head.sub}</small></div></div>` : '') +
  `<div class="log"></div><div class="chips"></div><form autocomplete="off"><input type="text" placeholder="${ph}" aria-label="Message" enterkeyhint="send"><button class="p" type="submit" aria-label="Send">Send</button></form>`;
