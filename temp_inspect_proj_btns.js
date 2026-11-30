const cdp = require('./cdp.js');
(async () => {
  const pages = await cdp.listPages(cdp.readPort());
  const target = pages.find(p => cdp.isEligibleTarget(p));
  const session = await cdp.CdpSession.connect(target.webSocketDebuggerUrl);
  try {
    const res = await session.evaluate(`
      (() => {
        const proj = document.querySelector('[data-testid="project-header-container"]');
        if (!proj) return 'no proj';
        const btns = Array.from(proj.querySelectorAll('button'));
        return {
          projOuter: proj.outerHTML.slice(0, 300),
          btns: btns.map(b => ({
            aria: b.getAttribute('aria-label'),
            haspopup: b.getAttribute('aria-haspopup'),
            text: b.textContent.trim(),
            cls: b.className
          }))
        };
      })()
    `, true, 5000);
    console.log('Project header buttons:\n', JSON.stringify(res, null, 2));
  } finally {
    session.close();
  }
})();
