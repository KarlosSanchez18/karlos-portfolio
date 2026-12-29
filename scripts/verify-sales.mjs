import { chromium } from '@playwright/test';
import { readFile, stat, mkdir, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { createStaticServer } from './serve.mjs';

// Test the actual static production export, independently of the dev server.
const server = createStaticServer();
await new Promise(accept => server.listen(0, '127.0.0.1', accept));
const url = 'http://127.0.0.1:' + server.address().port;
await mkdir('test-results/sales', { recursive: true });
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const results = [], errors = [];
const whatsappUrl = 'https://wa.me/5514981335318?text=Hi%20Karlos%2C%20I%20found%20your%20portfolio%20and%20I%27d%20like%20to%20talk%20about%20a%20project.';
const messages = {
  en: { whatsapp: "Hi Karlos, I found your portfolio and I'd like to talk about a project.", subject: 'Project inquiry', body: "Hi Karlos,\nI found your portfolio and I'd like to talk about a project.", headline: 'Less manual work. More control.' },
  pt: { whatsapp: 'Olá Karlos, encontrei seu portfólio e gostaria de conversar sobre um projeto.', subject: 'Contato pelo portfólio', body: 'Olá Karlos,\nEncontrei seu portfólio e gostaria de conversar sobre um projeto.', headline: 'Menos trabalho manual. Mais controle da operação.' },
};
const geometry = page => page.locator('header, main > section, .services, #work, .project, .project img, .approach, footer, .hero-actions a, .contact-actions a').evaluateAll(els => els.map(el => {
  const r = el.getBoundingClientRect(); return [r.x, r.y + scrollY, r.width, r.height];
}));

try {
  for (const options of [
    { name: 'desktop', viewport: { width: 1920, height: 1080 } },
    { name: 'laptop', viewport: { width: 1366, height: 768 } },
    { name: 'tablet', viewport: { width: 768, height: 1024 } },
    { name: 'mobile', viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
    { name: 'mobile-wide', viewport: { width: 430, height: 932 }, isMobile: true, hasTouch: true },
    { name: 'small-mobile', viewport: { width: 320, height: 740 }, isMobile: true, hasTouch: true },
    { name: 'reduced-motion', viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' },
    { name: 'no-javascript', viewport: { width: 390, height: 844 }, javaScriptEnabled: false },
  ]) {
    for (const locale of options.javaScriptEnabled === false ? ['en'] : ['en', 'pt']) {
    const prefix = options.name + '-' + locale;
    const page = await browser.newPage({ ...options, locale: locale === 'pt' ? 'pt-BR' : 'en-US' });
    page.on('pageerror', error => errors.push(options.name + ': ' + error.message));
    page.on('response', response => { if (response.status() >= 400) errors.push(response.status() + ' ' + response.url()); });
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.waitForTimeout(700);
    const htmlLang = locale === 'pt' ? 'pt-BR' : 'en';
    if (await page.locator('html').getAttribute('lang') !== htmlLang) throw new Error('Browser language detection failed: ' + prefix);
    if (await page.getByRole('heading', { level: 1 }).getAttribute('id') !== 'hero-title') throw new Error('Headline missing');
    if ((await page.getByRole('heading', { level: 1 }).innerText()).replace(/\s+/g, ' ').trim() !== messages[locale].headline) throw new Error('Wrong headline: ' + prefix);
    if (options.javaScriptEnabled !== false) {
      await page.evaluate(() => { window.localeTestMarker = 'same-document'; });
      const before = await geometry(page);
      const other = locale === 'pt' ? 'en' : 'pt';
      await page.getByRole('button', { name: other === 'pt' ? 'Português (Brasil)' : 'English', exact: true }).click();
      const after = await geometry(page);
      if (before.some((rect, i) => rect.some((v, j) => Math.abs(v - after[i][j]) > 1))) throw new Error('Layout shifted when switching: ' + prefix);
      if (await page.evaluate(() => window.localeTestMarker) !== 'same-document') throw new Error('Switch reloaded the page');
      await page.reload({ waitUntil: 'networkidle' });
      if (await page.locator('html').getAttribute('lang') !== (other === 'pt' ? 'pt-BR' : 'en')) throw new Error('Language selection did not persist');
      await page.getByRole('button', { name: locale === 'pt' ? 'Português (Brasil)' : 'English', exact: true }).click();
      if (await page.evaluate(() => localStorage.getItem('karlos-portfolio-language')) !== locale) throw new Error('Wrong stored locale');
    }
    if (await page.locator('h1').count() !== 1) throw new Error('Unexpected page hierarchy');
    if (await page.locator('.project').count() !== 3) throw new Error('Must contain exactly three featured projects');
    if (await page.locator('.additional-work .services-grid > div').count() !== 2) throw new Error('Missing additional completed projects');
    if (await page.locator('.project img').count() !== 2) throw new Error('Unexpected project imagery');
    if (await page.locator('canvas, iframe, video').count()) throw new Error('Heavy or invented visual remains');
    if (await page.locator('body *').evaluateAll(els => els.some(el => ['sticky', 'fixed'].includes(getComputedStyle(el).position)))) throw new Error('Pinned layout remains');
    if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) throw new Error('Overflow at ' + options.name);
    for (const element of await page.locator('a[href^="#"]').all()) {
      const href = await element.getAttribute('href');
      if (!await page.locator(href).count()) throw new Error('Broken section link: ' + href);
    }
    if (await page.locator('a[href^="mailto:"]').count() !== 3) throw new Error('Email CTA missing');
    for (const email of await page.locator('a[href^="mailto:"]').all()) {
      const address = new URL(await email.getAttribute('href'));
      if (address.pathname !== 'karloseduardosanchez@hotmail.com' || address.searchParams.get('subject') !== messages[locale].subject || address.searchParams.get('body') !== messages[locale].body) throw new Error('Incorrect localized email: ' + prefix);
    }
    if (await page.locator('a[href^="https://wa.me/"]').count() !== 3) throw new Error('WhatsApp contact missing');
    if (!await page.getByRole('link', { name: '+55 (14) 98133-5318', exact: true }).count()) throw new Error('Phone missing');
    for (const link of await page.locator('a[href^="https://wa.me/"]').all()) {
      const href = await link.getAttribute('href');
      const address = new URL(href);
      if (address.pathname !== '/5514981335318' || address.searchParams.get('text') !== messages[locale].whatsapp) throw new Error('Incorrect WhatsApp message: ' + prefix);
      if (locale === 'en' && href !== whatsappUrl) throw new Error('English WhatsApp URL changed');
      if (await link.getAttribute('target') !== '_blank') throw new Error('WhatsApp must open a new tab');
      const rel = (await link.getAttribute('rel') || '').split(/\s+/);
      if (!rel.includes('noopener') || !rel.includes('noreferrer')) throw new Error('Missing external link protection');
    }
    if (await page.locator('a[href="https://github.com/KarlosSanchez18"]').count() !== 2) throw new Error('GitHub contact missing');
    if (await page.locator('a[href="https://www.linkedin.com/in/karlos-sanchez-379953305/"]').count() !== 2) throw new Error('LinkedIn contact missing');
    if (options.name === 'reduced-motion' && await page.locator('h1').evaluate(el => getComputedStyle(el).animationName) !== 'none') throw new Error('Reduced motion ignored');
    const collisions = await page.locator('.hero-actions a, .contact-actions a, .site-header a, .language-switcher button').evaluateAll(els => els.flatMap((el, i) => els.slice(i + 1).filter(other => {
      const a = el.getBoundingClientRect(), b = other.getBoundingClientRect();
      return Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1;
    }).map(other => el.textContent + ' / ' + other.textContent)));
    if (collisions.length) throw new Error('Contact/header collision: ' + prefix + ': ' + collisions.join('; '));
    await page.screenshot({ path: 'test-results/sales/' + prefix + '-hero.png' });
    await page.locator('.hero-actions a[href="#work"]').click();
    await page.waitForTimeout(750);
    const workTop = await page.locator('#work').evaluate(el => el.getBoundingClientRect().top);
    if (workTop < -2 || workTop > 30) throw new Error('Work CTA misses section');
    for (const project of await page.locator('.project').all()) {
      await project.scrollIntoViewIfNeeded();
      await project.locator('img').evaluateAll(imgs => Promise.all(imgs.map(img => img.decode())));
      if (options.viewport.width <= 800) {
        const details = await project.locator('.project-details').boundingBox();
        const visual = await project.locator('.project-visual').boundingBox();
        if (visual.y < details.y + details.height - 1) throw new Error('Project image does not stack on mobile');
      }
      if (['desktop', 'mobile'].includes(options.name)) await project.screenshot({ path: 'test-results/sales/' + prefix + '-' + await project.getAttribute('id') + '.png' });
    }
    await page.locator('#contact').scrollIntoViewIfNeeded();
    if (!await page.locator('.contact-actions a[href^="https://wa.me/"]').isVisible()) throw new Error('Contact CTA unavailable');
    await page.screenshot({ path: 'test-results/sales/' + prefix + '-contact.png' });
    if (['desktop', 'mobile'].includes(options.name)) await page.screenshot({ path: 'test-results/sales/' + prefix + '-full.png', fullPage: true });
    results.push(prefix + ': no overflow/collision or switch layout shift; browser locale, persistence, localized WhatsApp/mailto and anchors verified');
    await page.close();
    }
  }
  for (const scenario of [
    { locale: 'pt-PT', saved: 'invalid', expected: 'pt-BR' },
    { locale: 'fr-FR', saved: null, expected: 'en' },
    { locale: 'pt-BR', blocked: true, expected: 'pt-BR' },
  ]) {
    const page = await browser.newPage({ locale: scenario.locale });
    page.on('pageerror', error => errors.push(error.message));
    await page.addInitScript(({ blocked, saved }) => {
      if (blocked) Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('Blocked', 'SecurityError'); } });
      else if (saved) localStorage.setItem('karlos-portfolio-language', saved);
    }, scenario);
    await page.goto(url, { waitUntil: 'networkidle' });
    if (await page.locator('html').getAttribute('lang') !== scenario.expected) throw new Error('Language fallback failed');
    await page.getByRole('button', { name: 'English', exact: true }).click();
    if (await page.locator('html').getAttribute('lang') !== 'en') throw new Error('Storage failure blocks switching');
    await page.close();
  }
  results.push('Portuguese browser variants, unsupported languages, invalid preference and blocked storage passed.');
  if (errors.length) throw new Error(errors.join('\n'));
  const pkg = JSON.parse(await readFile('package.json', 'utf8'));
  for (const dependency of ['three', '@react-three/fiber', 'gsap']) if (pkg.dependencies[dependency]) throw new Error('Unused dependency remains: ' + dependency);
  let checkpointStatus;
  try {
    const digest = createHash('sha256').update(await readFile('.checkpoints/immersive-2026-09-16.zip')).digest('hex').toUpperCase();
    if (digest !== '82600451ED79DE14EB825DA249D4A17A49307DE77136F525485B5C7427F0C50D') throw new Error('Immersive checkpoint changed');
    checkpointStatus = 'Immersive checkpoint checksum unchanged.';
  } catch (error) {
    if (error?.code !== 'ENOENT') throw error;
    checkpointStatus = 'Immersive checkpoint absent in checkout; archive integrity not verified.';
  }
  const totalImages = (await stat('public/images/utmzap-overview.webp')).size + (await stat('public/images/sophie-call.webp')).size;
  results.push('Production export passed with and without JavaScript. No 3D, GSAP, pinned sections, failed requests or browser errors.');
  results.push('Project image payload: ' + totalImages + ' bytes. ' + checkpointStatus);
  await writeFile('test-results/sales/verification.json', JSON.stringify(results, null, 2));
  console.log(results.join('\n'));
} finally {
  await browser.close();
  await new Promise(done => server.close(done));
}
