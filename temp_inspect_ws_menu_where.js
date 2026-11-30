const cdp = require('./cdp.js');
(async () => {
  const pages = await cdp.listPages(cdp.readPort());
  const target = pages.find(p => cdp.isEligibleTarget(p));
  const session = await cdp.CdpSession.connect(target.webSocketDebuggerUrl);
  try {
    const res = await session.evaluate(`
      (() => {
        const wrap = document.querySelector('.ag-cs-home-ws-wrap');
        const trig = document.querySelector('.ag-cs-home-ws-trigger');
        const allDivs = Array.from(document.querySelectorAll('div')).filter(d => d.className && d.className.includes('ws-menu'));
        return {
          wrapHTML: wrap?.outerHTML,
          allWsMenuDivs: allDivs.map(d => ({
            cls: d.className,
            parent: d.parentElement?.tagName + '.' + d.parentElement?.className,
            outer: d.outerHTML.slice(0, 200)
          }))
        };
      })()
    `, true, 5000);
    console.log('Result:\n', JSON.stringify(res, null, 2));
  } finally {
    session.close();
  }
})();
