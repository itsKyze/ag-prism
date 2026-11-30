const cdp = require('./cdp.js');
(async () => {
  const pages = await cdp.listPages(cdp.readPort());
  const target = pages.find(p => cdp.isEligibleTarget(p));
  const session = await cdp.CdpSession.connect(target.webSocketDebuggerUrl);
  try {
    const wrap = await session.evaluate(`
      (() => {
        const w = document.querySelector('.ag-cs-home-ws-wrap');
        return w ? { html: w.innerHTML, children: Array.from(w.children).map(c => ({ tag: c.tagName, cls: c.className })) } : 'no wrap';
      })()
    `, true, 5000);
    console.log('Wrap children:', JSON.stringify(wrap, null, 2));

    // Also click the trigger and see what happens to wrap / document
    await session.evaluate(`
      (() => {
        const trig = document.querySelector('.ag-cs-home-ws-trigger');
        if (trig) trig.click();
      })()
    `, true, 5000);
    await new Promise(r => setTimeout(r, 400));
    const afterClick = await session.evaluate(`
      (() => {
        const w = document.querySelector('.ag-cs-home-ws-wrap');
        const menu = document.querySelector('.ag-cs-home-ws-menu');
        return {
          menuInDoc: Boolean(menu),
          menuParent: menu?.parentElement?.className,
          menuHidden: menu?.hidden,
          menuOuter: menu?.outerHTML?.slice(0, 300)
        };
      })()
    `, true, 5000);
    console.log('After click:', JSON.stringify(afterClick, null, 2));
  } finally {
    session.close();
  }
})();
