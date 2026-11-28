const puppeteer = require('C:/Users/duanduan/.workbuddy/binaries/node/workspace/node_modules/puppeteer-core');
(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    args: ['--allow-file-access-from-files', '--no-sandbox', '--font-render-hinting=none']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 1500, deviceScaleFactor: 1.4 });
  const errs = [];
  page.on('pageerror', e => errs.push('PAGEERROR: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE: ' + m.text()); });
  await page.goto('file:///G:/学习资源/考研数学/考点库/index.html', { waitUntil: 'networkidle2', timeout: 60000 });
  for (const t of process.argv.slice(2)) {
    await page.evaluate(h => { location.hash = h; }, t);
    await new Promise(r => setTimeout(r, 2600));
    const info = await page.evaluate(() => ({
      title: (document.querySelector('.doc-title') || {}).textContent || '',
      probs: document.querySelectorAll('.prob').length,
      cards: document.querySelectorAll('.probcard').length,
      detail: [...document.querySelectorAll('.prob summary')].map(s => s.textContent.replace(/\s+/g, ' ').trim()).slice(0, 12)
    }));
    console.log('---', t, '|', info.title, '| 真题卡', info.cards, '| 题条目', info.probs);
    console.log('    ', info.detail.join(' || '));
    await page.screenshot({ path: 'tools/pg/shot_' + t.replace(/[^a-z0-9]/gi, '_') + '.png' });
  }
  console.log('ERRS', errs.length ? errs.slice(0, 8).join('\n') : 'none');
  await browser.close();
})();
