const cdp = require('./cdp.js');
(async () => {
  const pages = await cdp.listPages(cdp.readPort());
  const target = pages.find(p => cdp.isEligibleTarget(p));
  const session = await cdp.CdpSession.connect(target.webSocketDebuggerUrl);
  try {
    const elInfo = await session.evaluate(`
      (() => {
        const sel = document.querySelector('.ag-cs-home-ws-select');
        const wrap = document.querySelector('.ag-cs-home-ws-wrap');
        const menu = document.querySelector('.ag-cs-home-ws-menu');
        return {
          url: window.location.href,
          hasSel: Boolean(sel),
          tag: sel?.tagName,
          classes: sel?.className,
          outer: sel?.outerHTML?.slice(0, 300),
          hasWrap: Boolean(wrap),
          hasMenu: Boolean(menu),
          menuHidden: menu?.hidden,
          menuOuter: menu?.outerHTML?.slice(0, 300)
        };
      })()
    `, true, 5000);
    console.log('Live DOM Info:\n', JSON.stringify(elInfo, null, 2));
  } finally {
    session.close();
  }
})();
