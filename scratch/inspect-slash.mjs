import http from 'node:http';

const targets = await new Promise((resolve, reject) => {
  http.get('http://127.0.0.1:59298/json', (res) => {
    let data = '';
    res.on('data', (c) => (data += c));
    res.on('end', () => resolve(JSON.parse(data)));
  }).on('error', reject);
});

const win = targets.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
if (!win) throw new Error('No page target found');

const ws = new WebSocket(win.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));

const call = (method, params = {}) =>
  new Promise((resolve) => {
    const id = Math.floor(Math.random() * 1e9);
    const onMsg = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id === id) {
        ws.removeEventListener('message', onMsg);
        resolve(msg.result);
      }
    };
    ws.addEventListener('message', onMsg);
    ws.send(JSON.stringify({ id, method, params }));
  });

const box = await call('Runtime.evaluate', {
  expression: `(() => {
    const ed = document.querySelector('[contenteditable="true"][role="textbox"], .surface-composer [contenteditable="true"], [data-testid="composer-editor"] [contenteditable="true"]');
    if (!ed) return null;
    const r = ed.getBoundingClientRect();
    return { x: r.left + 20, y: r.top + 10 };
  })()`,
  returnByValue: true,
});

if (box.result.value) {
  const { x, y } = box.result.value;
  await call('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
  await call('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
  await call('Input.dispatchKeyEvent', { type: 'keyDown', key: '/', text: '/', unmodifiedText: '/', windowsVirtualKeyCode: 191 });
  await call('Input.dispatchKeyEvent', { type: 'char', text: '/' });
  await call('Input.dispatchKeyEvent', { type: 'keyUp', key: '/', windowsVirtualKeyCode: 191 });
  await new Promise((r) => setTimeout(r, 300));
}

const res = await call('Runtime.evaluate', {
  expression: `(() => {
    const all = [...document.querySelectorAll('*')];
    const target = all.find(el => el.children.length === 0 && el.textContent && el.textContent.includes('Ask a quick question without interrupting'));
    if (!target) return { found: false };
    const chain = [];
    let cur = target;
    for (let i = 0; i < 6 && cur; i++) {
      const cs = getComputedStyle(cur);
      chain.push({
        tag: cur.tagName,
        role: cur.getAttribute('role'),
        testid: cur.getAttribute('data-testid'),
        selected: cur.getAttribute('aria-selected') || cur.getAttribute('data-selected') || cur.getAttribute('data-highlighted') || cur.getAttribute('data-active'),
        cls: typeof cur.className === 'string' ? cur.className : '',
        bg: cs.backgroundColor,
        border: cs.border,
        outline: cs.outline,
        boxShadow: cs.boxShadow,
        borderRadius: cs.borderRadius
      });
      cur = cur.parentElement;
    }
    return { found: true, chain };
  })()`,
  returnByValue: true,
});

await call('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Backspace', code: 'Backspace', windowsVirtualKeyCode: 8 });
await call('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Backspace', code: 'Backspace', windowsVirtualKeyCode: 8 });

console.log(JSON.stringify(res.result.value, null, 2));
ws.close();
