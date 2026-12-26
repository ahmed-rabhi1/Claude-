const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.goto('file:///home/user/Claude-/build-pdf/cover.html', { waitUntil: 'load' });
  await page.pdf({ path: 'cover.pdf', width: '210mm', height: '297mm', printBackground: true, margin: {top:'0',bottom:'0',left:'0',right:'0'} });
  await page.goto('file:///home/user/Claude-/build-pdf/body-only.html', { waitUntil: 'load' });
  await page.pdf({ path: 'body.pdf', format: 'A4', printBackground: true,
    margin: { top: '18mm', bottom: '20mm', left: '16mm', right: '16mm' }, displayHeaderFooter: true, headerTemplate: '<span></span>',
    footerTemplate: '<div style="font-size:8px;color:#9c9185;width:100%;padding:0 16mm;display:flex;justify-content:space-between;font-family:Helvetica"><span>Glow After 50 · AI UGC Playbook</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>' });
  await browser.close();
})();
