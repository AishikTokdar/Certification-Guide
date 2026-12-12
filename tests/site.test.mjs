import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const source = readFileSync(new URL('../site/app.js', import.meta.url), 'utf8');
const catalog = JSON.parse(readFileSync(new URL('../site/data/certifications.json', import.meta.url), 'utf8'));

function setup(fetch = async () => ({ ok: true, json: async () => catalog })) {
  const elements = new Map();
  const element = id => {
    if (!elements.has(id)) elements.set(id, {
      innerHTML: '', textContent: '', attributes: {}, listeners: {}, value: '', cards: [],
      setAttribute(name, value) { this.attributes[name] = value; },
      addEventListener(name, handler) { this.listeners[name] = handler; },
      querySelectorAll() { return this.cards; },
      focus(options) { this.focused = options || true; },
      scrollIntoView(options) { this.scrolled = options; },
      blur() { this.blurred = true; }
    });
    return elements.get(id);
  };
  const document = { getElementById: element, addEventListener() {}, querySelectorAll: () => [] };
  const window = { listeners: {}, addEventListener(name, handler) { this.listeners[name] = handler; },
    matchMedia: () => ({ matches: true }) };
  const context = vm.createContext({ document, window, fetch, console: { error() {} },
    navigator: {}, prompt: (...args) => { context.promptArgs = args; }, setTimeout });
  vm.runInContext(source, context);
  return { context, element, window, run: code => vm.runInContext(code, context) };
}

test('search and filters are safe while the catalog is loading', () => {
  const app = setup();
  app.run('initSearch(); renderCards();');
  app.element('search-input').listeners.input({ target: { value: 'GitHub' } });
  assert.equal(app.run('state.searchQuery'), 'GitHub');
});

test('HTTP failures show retry and a successful retry renders the catalog', async () => {
  let calls = 0;
  const app = setup(async () => ++calls === 1
    ? { ok: false, status: 404 }
    : { ok: true, json: async () => catalog });
  await app.run('loadCertifications()');
  assert.match(app.element('cert-grid').innerHTML, /Unable to load/);
  assert.equal(app.element('cert-grid').attributes['aria-busy'], 'false');
  await app.element('retry-load').listeners.click();
  assert.match(app.element('cert-grid').innerHTML, /GitHub Foundations/);
  assert.match(app.element('detail-view').innerHTML, /AWS Certified AI Practitioner/);
});

test('invalid JSON data shows a recoverable error', async () => {
  const app = setup(async () => ({ ok: true, json: async () => ({}) }));
  await app.run('loadCertifications()');
  assert.match(app.element('cert-grid').innerHTML, /retry-load/);
});

test('provider filters and search combine, including an empty result', async () => {
  const app = setup();
  await app.run('loadCertifications()');
  app.run('state.activeFilter = "microsoft"; state.searchQuery = "GitHub"; renderCards();');
  assert.match(app.element('cert-grid').innerHTML, /GitHub Foundations/);
  assert.doesNotMatch(app.element('cert-grid').innerHTML, /AWS Certified/);
  app.run('state.activeFilter = "aws"; renderCards();');
  assert.match(app.element('cert-grid').innerHTML, /No certification tracks found/);
});

test('Enter and Space select a track and focus its detail with reduced motion', async () => {
  const app = setup();
  const card = app.element('card');
  card.dataset = { certId: 'gh-900' };
  app.element('cert-grid').cards = [card];
  await app.run('loadCertifications()');
  for (const key of ['Enter', ' ']) {
    let prevented = false;
    card.listeners.keydown({ key, preventDefault() { prevented = true; } });
    assert.ok(prevented);
    assert.equal(app.run('state.activeCertId'), 'gh-900');
    assert.match(app.element('detail-view').innerHTML, /GitHub Foundations/);
    assert.ok(app.element('detail-view').focused);
    assert.equal(app.element('detail-view').scrolled.behavior, 'auto');
  }
});

test('search shortcut leaves editing controls and modified shortcuts alone', () => {
  const app = setup();
  app.run('initSearch()');
  const keydown = app.window.listeners.keydown;
  for (const event of [
    { target: { tagName: 'TEXTAREA' } },
    { target: { tagName: 'DIV', isContentEditable: true } },
    { target: { tagName: 'BODY' }, ctrlKey: true }
  ]) keydown({ key: '/', preventDefault() { assert.fail('Shortcut intercepted typing'); }, ...event });
  assert.equal(app.element('search-input').focused, undefined);
  keydown({ key: '/', target: { tagName: 'BODY' }, preventDefault() {} });
  assert.ok(app.element('search-input').focused);
});

test('available guides and planned exam outlines have distinct card and detail states', async () => {
  const app = setup();
  await app.run('loadCertifications()');
  const cards = app.element('cert-grid').innerHTML;
  const detail = app.element('detail-view');
  assert.match(cards, /data-cert-id="aif-c01" data-guide="available"/);
  assert.match(cards, /data-cert-id="az-900" data-guide="planned"/);
  assert.match(cards, /Open guide/);
  assert.match(cards, /View exam outline/);

  app.run('selectCertification("az-900")');
  assert.equal(detail.attributes['data-guide'], 'planned');
  assert.match(detail.innerHTML, /class="planned-notice"/);
  assert.match(detail.innerHTML, /id="blueprint"/);
  assert.doesNotMatch(detail.innerHTML, /id="(?:reading|notes|practice)"/);

  app.run('selectCertification("aif-c01")');
  assert.equal(detail.attributes['data-guide'], 'available');
  assert.match(detail.innerHTML, /id="reading"/);
  assert.doesNotMatch(detail.innerHTML, /class="planned-notice"/);
});

test('copy command offers manual fallback when clipboard API is unavailable', async () => {
  const app = setup();
  app.run('initCloneButton()');
  await app.element('btn-copy-clone').listeners.click();
  assert.match(app.context.promptArgs[1], /^git clone https:/);
});

test('every downloadable and linked resource has explicit provenance', () => {
  for (const cert of catalog.certifications) {
    for (const resource of [...cert.domains, ...cert.pdfs, ...cert.studyNotes, ...cert.practiceTests]) {
      assert.ok(resource.credit?.name, `${cert.code}: missing credit name`);
      assert.match(resource.credit.url, /^https:\/\//);
      assert.ok(resource.credit.note, `${cert.code}: missing provenance note`);
    }
  }
});

test('PDF authors are displayed at the point of download', async () => {
  const app = setup();
  await app.run('loadCertifications()');
  for (const cert of catalog.certifications) {
    app.run(`state.activeCertId = ${JSON.stringify(cert.id)}; renderActiveDetail();`);
    const html = app.element('detail-view').innerHTML;
    for (const pdf of cert.pdfs) {
      const escapedName = pdf.credit.name.replace(/&/g, '&amp;');
      assert.ok(html.includes(escapedName), `${pdf.filename}: author not visible`);
      assert.ok(html.includes(pdf.credit.url), `${pdf.filename}: source not linked`);
    }
  }
});

test('owner-created PDFs credit Aishik and the tools he confirmed using', () => {
  for (const id of ['dva-c02', 'gh-900']) {
    const cert = catalog.certifications.find(cert => cert.id === id);
    for (const pdf of cert.pdfs.filter(pdf => !pdf.filename.startsWith('00_'))) {
      assert.equal(pdf.credit.name, 'Aishik Tokdar');
      assert.equal(pdf.credit.note, 'Created by Aishik Tokdar using Codex and Claude.');
    }
  }
});

test('AIF-C01 credits the named notes author only for the supplied notes', () => {
  const cert = catalog.certifications.find(cert => cert.id === 'aif-c01');
  assert.equal(cert.pdfs[1].credit.name, 'Mohammed Abdullah Khan');
  for (const pdf of cert.pdfs.slice(2)) {
    assert.equal(pdf.credit.name, 'Aishik Tokdar');
    assert.match(pdf.credit.note, /using Codex and Claude/);
  }
});

test('owner-created markdown resources display Codex and Claude provenance', async () => {
  const app = setup();
  await app.run('loadCertifications()');
  for (const id of ['saa-c03', 'dva-c02', 'gh-900']) {
    app.run(`state.activeCertId = ${JSON.stringify(id)}; renderActiveDetail();`);
    assert.match(app.element('detail-view').innerHTML, /Aishik Tokdar · created using Codex and Claude/);
  }
  assert.doesNotMatch(JSON.stringify(catalog), /Author not identified|authorship is not established|no human author is named/);
});

test('website copy and catalog contain no emoji characters', () => {
  const emoji = /[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F\u200D]/u;
  for (const file of ['app.js', 'theme.js', 'index.html', 'data/certifications.json']) {
    assert.doesNotMatch(readFileSync(new URL(`../site/${file}`, import.meta.url), 'utf8'), emoji);
  }
});

const themeSource = readFileSync(new URL('../site/theme.js', import.meta.url), 'utf8');
function setupTheme({ saved = null, dark = false, blockedStorage = false } = {}) {
  const events = {};
  const store = new Map(saved === null ? [] : [['certification-guide-theme', saved]]);
  const select = { value: 'system', disabled: true, addEventListener(name, listener) { events[name] = listener; } };
  const root = { dataset: {} };
  const meta = { setAttribute(name, value) { this[name] = value; } };
  const system = { matches: dark, addEventListener(name, listener) { events.system = listener; } };
  let ready = false;
  vm.runInNewContext(themeSource, {
    document: {
      documentElement: root,
      querySelector: () => meta,
      getElementById: () => ready ? select : null,
      addEventListener(name, listener) { events.ready = listener; }
    },
    window: { matchMedia: () => system, addEventListener(name, listener) { events[name] = listener; } },
    localStorage: {
      getItem(key) { if (blockedStorage) throw Error('Blocked'); return store.get(key) || null; },
      setItem(key, value) { if (blockedStorage) throw Error('Blocked'); store.set(key, value); },
      removeItem(key) { if (blockedStorage) throw Error('Blocked'); store.delete(key); }
    }
  });
  const prepaint = root.dataset.theme;
  ready = true;
  events.ready();
  return { root, select, system, store, meta, events, prepaint,
    choose(value) { select.value = value; events.change(); },
    changeSystem(dark) { system.matches = dark; events.system(); }
  };
}

test('theme follows the system before the page paints and follows live OS changes', () => {
  const app = setupTheme({ dark: true });
  assert.equal(app.prepaint, 'dark');
  assert.equal(app.select.value, 'system');
  assert.equal(app.select.disabled, false);
  assert.equal(app.meta.content, '#171d19');
  app.changeSystem(false);
  assert.equal(app.root.dataset.theme, 'light');
  assert.equal(app.meta.content, '#f5f3ed');
});

test('an explicit theme survives reload and overrides OS changes', () => {
  const app = setupTheme({ saved: 'light', dark: true });
  assert.equal(app.prepaint, 'light');
  app.choose('dark');
  assert.equal(app.store.get('certification-guide-theme'), 'dark');
  const reloaded = setupTheme({ saved: app.store.get('certification-guide-theme') });
  assert.equal(reloaded.prepaint, 'dark');
  reloaded.changeSystem(false);
  assert.equal(reloaded.root.dataset.theme, 'dark');
});

test('choosing System clears the saved override and resumes OS tracking', () => {
  const app = setupTheme({ saved: 'dark', dark: false });
  app.choose('system');
  assert.equal(app.store.has('certification-guide-theme'), false);
  assert.equal(app.root.dataset.theme, 'light');
  app.changeSystem(true);
  assert.equal(app.root.dataset.theme, 'dark');
});

test('theme works with blocked storage and ignores invalid saved choices', () => {
  const app = setupTheme({ blockedStorage: true });
  app.choose('dark');
  assert.equal(app.root.dataset.theme, 'dark');
  assert.equal(setupTheme({ saved: 'invalid', dark: true }).prepaint, 'dark');
});

test('theme preference changes sync between tabs', () => {
  const app = setupTheme();
  app.events.storage({ key: 'unrelated', newValue: 'dark' });
  assert.equal(app.root.dataset.theme, 'light');
  app.events.storage({ key: 'certification-guide-theme', newValue: 'dark' });
  assert.equal(app.root.dataset.theme, 'dark');
  assert.equal(app.select.value, 'dark');
  app.events.storage({ key: null, newValue: null });
  assert.equal(app.select.value, 'system');
  assert.equal(app.root.dataset.theme, 'light');
});

test('both palettes meet 4.5:1 text contrast on reading surfaces and buttons', () => {
  const css = readFileSync(new URL('../site/style.css', import.meta.url), 'utf8');
  const luminance = hex => {
    const rgb = hex.match(/[a-f\d]{2}/gi).map(part => parseInt(part, 16) / 255)
      .map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
    return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
  };
  const ratio = (a, b) => (Math.max(luminance(a), luminance(b)) + 0.05) /
    (Math.min(luminance(a), luminance(b)) + 0.05);
  for (const selector of [':root', ':root[data-theme="dark"]']) {
    const block = css.slice(css.indexOf(selector)).split('}')[0];
    const colors = Object.fromEntries([...block.matchAll(/--([\w-]+):\s*(#[a-f\d]{6})/gi)].map(match => [match[1], match[2]]));
    for (const text of ['text-primary', 'text-secondary', 'text-muted', 'accent']) {
      for (const bg of ['bg-primary', 'bg-secondary', 'bg-tertiary', 'bg-card-hover', 'guide-card', 'guide-card-hover']) {
        assert.ok(ratio(colors[text], colors[bg]) >= 4.5, `${selector}: ${text} on ${bg}`);
      }
    }
    assert.ok(ratio(colors['ready-text'], colors['ready-bg']) >= 4.5);
    assert.ok(ratio(colors['button-text'], colors.accent) >= 4.5);
    assert.ok(ratio(colors['button-text'], colors['button-hover']) >= 4.5);
  }
});
