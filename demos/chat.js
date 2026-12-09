const sleep = ms => new Promise(r => setTimeout(r, ms));
export class Chat {
  constructor(root) {
    this.log = root.querySelector('.log'); this.chips = root.querySelector('.chips');
    this.form = root.querySelector('form'); this.input = root.querySelector('input');
    this.queue = Promise.resolve(); this.handler = null;
    this.form.addEventListener('submit', e => {
      e.preventDefault(); const t = this.input.value.trim(); if (!t) return;
      this.input.value = ''; this.user(t); this.handler && this.handler(t, 'text');
    });
  }
  add(role, text, cls = '') {
    const d = document.createElement('div'); d.className = `b ${role} ${cls}`; d.textContent = text;
    this.log.appendChild(d); this.log.scrollTop = this.log.scrollHeight; return d;
  }
  user(t) { this.chips.innerHTML = ''; this.add('you', t); }
  bot(text, opts = [], delay) {
    this.chips.innerHTML = '';
    return (this.queue = this.queue.then(async () => {
      const typ = this.add('ai', '...', 'typing');
      await sleep(delay ?? Math.min(250 + text.length * 10, 1100));
      typ.remove(); this.add('ai', text); this.setChips(opts);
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
  reset() { this.log.innerHTML = ''; this.chips.innerHTML = ''; this.queue = Promise.resolve(); }
}
export const chatMarkup = (ph = 'Type a message') =>
  `<div class="log"></div><div class="chips"></div><form autocomplete="off"><input type="text" placeholder="${ph}" aria-label="Message"><button class="p" type="submit">Send</button></form>`;
