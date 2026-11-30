const cdp = require('./cdp.js');
(async () => {
  const pages = await cdp.listPages(cdp.readPort());
  const target = pages.find(p => cdp.isEligibleTarget(p));
  const session = await cdp.CdpSession.connect(target.webSocketDebuggerUrl);
  try {
    const res = await session.evaluate(`
      (() => {
        const btn = document.querySelector('[data-testid="project-header-container"] button[aria-label="Project options"]');
        if (!btn) return 'no btn';
        btn.click();
        return 'clicked';
      })()
    `, true, 5000);
    console.log('Project options clicked:', res);
    await new Promise(r => setTimeout(r, 600));
    const menus = await session.evaluate(`
      (() => {
        const menus = Array.from(document.querySelectorAll('[role="menu"]'));
        return menus.map(m => ({ cls: m.className, text: m.innerText }));
      })()
    `, true, 5000);
    console.log('Menus opened by Project options button:\n', JSON.stringify(menus, null, 2));
  } finally {
    session.close();
  }
})();
