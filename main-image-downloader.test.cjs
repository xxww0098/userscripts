const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { spawnSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const vm = require('node:vm');

const platforms = ['temu', 'amazon', 'wildberries', 'ozon'];
const scriptPath = join(__dirname, 'main-image-downloader.user.js');
const script = readFileSync(scriptPath, 'utf8');
const metadata = (source, key) => [...source.matchAll(new RegExp(`^// @${key}\\s+(.+)$`, 'gm'))].map(match => match[1]);

test('includes every platform match, grant, and image host', () => {
  for (const value of ['https://*/*', 'http://*/*']) {
    assert.ok(metadata(script, 'match').includes(value), `missing @match ${value}`);
  }
  assert.match(script, /^\/\/ @noframes\b/m);
  for (const value of ['kwcdn.com', 'media-amazon.com', 'ssl-images-amazon.com', 'images-amazon.com', 'wbbasket.ru', 'geobasket.ru', 'wbcontent.net', 'ozone.ru', 'ozonusercontent.com', 'pinimg.com', 'huaban.com', 'huabanimg.com', 'xhscdn.com', 'xiaohongshu.com', '360buyimg.com', 'alicdn.com', 'yzcdn.cn', 'yiwugo.com', 'hdslb.com', 'sinaimg.cn', 'zhimg.com', 'byteimg.com', 'douyinpic.com', 'pximg.net', 'staticflickr.com', 'imgur.com', 'ebayimg.com', 'slatic.net', 'geilicdn.com', 'qpic.cn', 'bdimg.com', 'googleusercontent.com', 'bing.net', 'baidu.com', 'bcebos.com', 'twimg.com', 'cdninstagram.com', 'fbcdn.net', 'yximgs.com', 'appsimg.com', 'poizon.com', 'suning.cn', 'ltwebstatic.com', 'susercontent.com', 'pddpic.com', 'mi-img.com', 'nipic.com', 'huitu.com']) {
    assert.ok(metadata(script, 'connect').includes(value), `missing @connect ${value}`);
  }
  assert.ok(metadata(script, 'grant').includes('GM_xmlhttpRequest'));
  assert.ok(metadata(script, 'grant').includes('unsafeWindow'));
});

test('embeds the official site icons without runtime network requests', () => {
  const hashes = {
    temu: '518ec8e1e44c3eb5661e0e2127d9b5468e112c25ad64484f65eeaeec04b34bbb',
    amazon: '5866636f18764cd66366ae6eb682e972b4eae1771512cd76b304b6dd3c0f1d2d',
    wildberries: 'c085aff6bd5ac4eb1a2ee887f81498e16e4317a10dc8491c0fc8e97494744e95',
    ozon: '92bba70d93bacc43ee3028411ec7bd88c79db3b2b47e613c89729f808baa6993',
    pinterest: '19a4d3b362ed780133a831d0b4f531793a2221580f2d5d34117ad19efca19c57',
    huaban: '06abbaf2d894a3e1a6e17eb4960bf7a56c0daab741c92542ab61d5993ada67d9',
    xiaohongshu: '33b25a8e2b0a67d2fc58eb6739a608211af9e62b3fdd935e7ce7e1ce12963372',
  };
  for (const [name, hash] of Object.entries(hashes)) {
    const data = script.match(new RegExp(`^\\s+${name}: 'data:image/[^;]+;base64,([^']+)'`, 'm'))?.[1];
    assert.ok(data, `missing embedded ${name} icon`);
    assert.equal(createHash('sha256').update(Buffer.from(data, 'base64')).digest('hex'), hash);
  }
});

test('only mounts the matching platform on similar seller URLs', () => {
  for (const host of ['www.ozon.ru', 'www.wildberries.ru', 'wb.ru']) {
    const url = new URL(`https://${host}/seller/123/`);
    const buttons = [];
    const document = {
      body: { append(element) { buttons.push(element); } },
      createElement: () => ({ dataset: {}, style: {}, addEventListener() {}, remove() {} }),
      querySelector: () => null,
      querySelectorAll: () => [],
    };
    vm.runInNewContext(script, {
      URL, document, location: url, window: { addEventListener() {} },
      MutationObserver: class { observe() {} disconnect() {} },
    });
    assert.equal(buttons.length, 1, host);
    assert.equal(buttons[0].textContent, '下载卖家全部主图');
  }
  vm.runInNewContext(script, { URL, location: new URL('https://example.com/seller/123/') });

  const otherNodes = [];
  const otherDoc = {
    body: { append(element) { otherNodes.push(element); } },
    createElement: () => ({ dataset: {}, style: {}, addEventListener() {}, remove() {} }),
    querySelector: () => null,
    querySelectorAll: () => [],
  };
  vm.runInNewContext(script, {
    URL, document: otherDoc, location: new URL('https://example.com/seller/123/'),
    window: { addEventListener() {} },
    MutationObserver: class { observe() {} disconnect() {} },
  });
  assert.equal(otherNodes.length, 1);
  assert.equal(otherNodes[0].className, 'mi-dock');
  assert.notEqual(otherNodes[0].textContent, '下载卖家全部主图');
});

test('styles Ozon controls once and exposes download progress accessibly', () => {
  const styles = [];
  const buttons = [];
  const image = {};
  const anchor = { href: 'https://www.ozon.ru/product/example-101/', querySelector: () => image };
  const card = {
    querySelector: selector => selector.startsWith('a[') ? anchor : null,
    append(element) { this.link = element; },
  };
  const pager = { querySelectorAll: selector => selector === '.tile-root' ? [card] : [] };
  const document = {
    head: { append(element) { styles.push(element); } },
    body: { append(element) { buttons.push(element); } },
    createElement: () => ({
      dataset: {}, attributes: {}, addEventListener() {},
      setAttribute(name, value) { this.attributes[name] = value; },
    }),
    querySelector: () => pager,
    querySelectorAll: () => [],
  };
  vm.runInNewContext(script, {
    URL, document, location: new URL('https://www.ozon.ru/search/?text=art'),
    window: { addEventListener() {} }, MutationObserver: class { observe() {} disconnect() {} },
  });
  assert.equal(styles.length, 1);
  assert.match(styles[0].textContent, /:focus-visible/);
  assert.match(styles[0].textContent, /prefers-reduced-motion/);
  assert.match(styles[0].textContent, /font-size: 0 !important/);
  assert.equal(card.link.className, 'mi-entry mi-entry-left');
  assert.equal(card.link.attributes['aria-label'], '打开该商品所属卖家的店铺');
  assert.equal(buttons[0].className, 'mi-download');
  assert.equal(buttons[0].attributes['aria-live'], 'polite');
});

test('collapses the panel, exposes site links, and cleans up after navigation', () => {
  class Element {
    constructor() { this.children = []; this.attributes = {}; this.events = {}; this.dataset = {}; }
    append(...elements) {
      for (const element of elements) {
        element.remove();
        element.parentNode = this;
        this.children.push(element);
      }
    }
    before(element) {
      element.parentNode = this.parentNode;
      this.parentNode.children.splice(this.parentNode.children.indexOf(this), 0, element);
    }
    remove() {
      if (this.parentNode) this.parentNode.children.splice(this.parentNode.children.indexOf(this), 1);
      this.parentNode = null;
    }
    closest(selector) {
      for (let node = this; node; node = node.parentNode) if (selector === '.mi-dock' && node.className === 'mi-dock') return node;
      return null;
    }
    setAttribute(name, value) { this.attributes[name] = value; }
    addEventListener(name, fn) { this.events[name] = fn; }
    focus() { this.focused = true; }
    set innerHTML(value) { this.html = value; this.action = new Element(); this.action.parentNode = this; this.close = new Element(); }
    querySelector(selector) { return selector === '.mi-panel-action' ? this.action : selector === '.mi-close' ? this.close : null; }
  }
  const body = new Element();
  const document = { body, createElement: () => new Element(), querySelector: () => null, querySelectorAll: () => [] };
  const observers = [];
  const location = new URL('https://www.ozon.ru/seller/123/');
  vm.runInNewContext(script, {
    URL, document, location, window: { addEventListener() {} },
    MutationObserver: class { constructor(fn) { this.fn = fn; observers.push(this); } observe() {} disconnect() {} },
  });
  const dock = body.children[0];
  const [toggle, panel] = dock.children;
  assert.equal(panel.hidden, true);
  assert.equal(toggle.attributes['aria-expanded'], 'false');
  for (const host of ['www.temu.com', 'www.amazon.com', 'www.wildberries.ru', 'www.ozon.ru', 'www.pinterest.com', 'huaban.com']) {
    assert.ok(panel.html.includes(`href="https://${host}/"`));
    assert.ok(panel.html.includes(`title="https://${host}/"`));
  }
  for (const label of ['Temu', 'Amazon', 'Wildberries', 'Ozon', 'Pinterest', '花瓣', '小红书']) assert.ok(panel.html.includes(`aria-label="打开 ${label}，新标签页"`));
  assert.ok(panel.html.includes('href="https://www.xiaohongshu.com/explore"'));
  assert.ok(panel.html.includes('title="https://www.xiaohongshu.com/explore"'));
  assert.equal((panel.html.match(/aria-hidden="true"/g) || []).length, 7);
  assert.ok(panel.html.includes('href="https://www.jd.com/"'));
  assert.ok(panel.html.includes('href="https://www.taobao.com/"'));
  assert.ok(panel.html.includes('aria-label="筛选平台"'));
  assert.equal(panel.html.includes('yande.re'), false);
  assert.equal(panel.html.includes('e-hentai.org'), false);
  assert.equal(panel.html.includes('nhentai'), false);
  toggle.events.click();
  assert.equal(panel.hidden, false);
  assert.equal(toggle.attributes['aria-expanded'], 'true');
  assert.equal(panel.action.children[0].className, 'mi-download');
  panel.close.events.click();
  assert.equal(panel.hidden, true);
  assert.equal(toggle.focused, true);
  toggle.events.click();
  dock.events.keydown({ key: 'Escape', preventDefault() {} });
  assert.equal(panel.hidden, true);
  location.href = 'https://www.ozon.ru/search/?text=art';
  observers[0].fn();
  assert.equal(body.children.length, 1);
  assert.notEqual(body.children[0], dock);
});

test('product entry uses each platform’s actual seller link', () => {
  const temuValues = new Map();
  let temuClicks = 0;
  const temuLink = { textContent: '全部商品', hasAttribute: () => false, getBoundingClientRect: () => ({ width: 1 }), '__reactProps$test': { onClick() {} }, click() { temuClicks++; } };
  vm.runInNewContext(script, {
    URL, location: new URL('https://www.temu.com/p-g-101.html?tm_open_store=1'),
    unsafeWindow: { document: { querySelectorAll: () => [temuLink] } },
    sessionStorage: { setItem: (key, value) => temuValues.set(key, value), getItem: key => temuValues.get(key), removeItem: key => temuValues.delete(key) },
  });
  assert.equal(temuClicks, 1);

  const cases = [
    { href: 'https://www.amazon.com/dp/B000000001?amazon_open_seller=1', seller: 'https://www.amazon.com/sp?seller=SELLER1', expected: 'https://www.amazon.com/s?me=SELLER1' },
    { href: 'https://www.wildberries.ru/catalog/101/detail.aspx?wb_open_seller=1', seller: 'https://www.wildberries.ru/seller/42', expected: 'https://www.wildberries.ru/seller/42' },
    { href: 'https://www.ozon.ru/product/example-101/?ozon_open_seller=1', seller: 'https://www.ozon.ru/seller/example/?at=tracking', expected: 'https://www.ozon.ru/seller/example/' },
  ];
  for (const item of cases) {
    const values = new Map();
    const parsed = new URL(item.href);
    const location = { href: item.href, pathname: parsed.pathname, origin: parsed.origin, replace(value) { this.target = value; } };
    vm.runInNewContext(script, {
      URL, location, document: { body: {}, querySelector: () => ({ href: item.seller, textContent: '实际卖家' }) },
      window: { addEventListener() {} }, MutationObserver: class { observe() {} disconnect() {} },
      sessionStorage: { setItem: (key, value) => values.set(key, value), getItem: key => values.get(key), removeItem: key => values.delete(key) },
    });
    assert.equal(location.target, item.expected);
    if (parsed.hostname === 'www.amazon.com') assert.equal(values.get('amazon-seller-name:SELLER1'), '实际卖家');
  }
});

test('Temu adds store icons to dynamically loaded product cards', async () => {
  const images = [];
  let observer;
  function addCard(id) {
    const cover = { dataset: { tooltip: `goodsImage-${id}` }, querySelector() { return this.link; }, append(link) { this.link = link; } };
    const product = { href: `https://www.temu.com/item-g-${id}.html` };
    images.push({ closest: selector => selector.includes('goodsImage') ? cover : { querySelector: () => product } });
    return cover;
  }
  const first = addCard('101');
  const document = {
    body: { append() {} }, createElement: () => ({ dataset: {}, style: {}, addEventListener() {} }),
    querySelectorAll: () => images,
  };
  vm.runInNewContext(script, {
    URL, document, location: new URL('https://www.temu.com/search_result.html'),
    MutationObserver: class { constructor(fn) { observer = fn; } observe() {} }, setTimeout, clearTimeout,
  });
  assert.equal(new URL(first.link.href).searchParams.get('tm_open_store'), '1');
  const second = addCard('202');
  observer();
  await new Promise(resolve => setTimeout(resolve, 250));
  assert.equal(new URL(second.link.href).searchParams.get('tm_open_store'), '1');
});

function batchHarness(platform, mode = 'success', store = false, pageUrl) {
  const shop = '测试:店铺/Name';
  const urls = store ? {
    temu: 'https://www.temu.com/mall.html', amazon: 'https://www.amazon.com/s?me=SELLER1',
    wildberries: 'https://www.wildberries.ru/seller/42', ozon: 'https://www.ozon.ru/seller/example/',
  } : {
    temu: 'https://www.temu.com/search_result.html', amazon: 'https://www.amazon.com/s?k=art',
    wildberries: 'https://www.wildberries.ru/catalog/0/search.aspx?search=art', ozon: 'https://www.ozon.ru/search/?text=art',
  };
  const buttons = [];
  const saved = [];
  const items = Array.from({ length: 9 }, (_, index) => {
    const id = String(101 + index);
    if (platform === 'temu') return {
      dataset: {}, currentSrc: `https://img.kwcdn.com/product/${id}.jpg`, closest: () => null,
    };
    if (platform === 'amazon') return {
      dataset: { asin: `B${String(index).padStart(9, '0')}` }, textContent: '',
      querySelector: () => ({ closest: () => null, getAttribute: name => name === 'src' ? `https://m.media-amazon.com/images/I/${id}._AC_UL320_.jpg` : null }),
    };
    if (platform === 'wildberries') return {
      dataset: { nmId: id }, querySelector: () => ({
        closest: () => null,
        getAttribute: name => name === 'data-src-pb' ? `https://basket-21.wbbasket.ru/vol1/part1/${id}/images/c516x688/1.webp` : null,
      }),
    };
    const image = { getAttribute: name => name === 'srcset' ? `https://ir-20.ozone.ru/s3/multimedia-1-x/wc1000/${id}.jpg 2x` : null };
    const anchor = { href: `https://www.ozon.ru/product/example-${id}/`, querySelector: () => image };
    return { querySelector: selector => selector.startsWith('a[') ? anchor : null, append() {}, getBoundingClientRect: () => ({ top: 0, bottom: 100 }) };
  });
  const pager = { querySelectorAll: () => items, scrollIntoView() {}, getBoundingClientRect: () => ({ bottom: 700 }), lastElementChild: { querySelector: () => ({}), scrollIntoView() {} } };
  const root = {
    children: [{}, {}], firstElementChild: { innerText: '9 商品', querySelector: selector => selector === '[role="button"]' ? {} : null },
    querySelector: selector => selector.startsWith('.js-goods-list img') ? items[0] : null,
    querySelectorAll: () => items,
  };
  const parsedPage = { querySelectorAll: () => items, querySelector: selector => selector === 'h1' ? { textContent: '9 results' } : null };
  const parsedPages = { 1: parsedPage };
  let currentBlob;
  class MockURL extends URL {
    static createObjectURL(blob) { currentBlob = blob; return 'blob:test'; }
    static revokeObjectURL() {}
  }
  const document = {
    title: `${shop} - каталог продавца 2025`,
    documentElement: { scrollHeight: 3000 },
    body: { append(element) { buttons.push(element); } },
    createElement: () => ({
      dataset: {}, style: {}, addEventListener(_, fn) { this.click = fn; }, remove() {},
      click() { if (this.download) saved.push({ name: this.download, blob: currentBlob }); },
    }),
    querySelector(selector) {
      if (selector === 'h1' && store && platform === 'temu') return { textContent: shop };
      if (selector === '[data-widget="sellerTransparency"]' && store && platform === 'ozon') return { innerText: `${shop}\n商店` };
      if (platform === 'ozon' && selector.includes('#contentScrollPaginator')) return pager;
      return null;
    },
    querySelectorAll(selector) {
      if (selector === '.mainContent') return [root];
      if (selector === '#searchDropdownBox option') return [{ value: 'me=SELLER1', textContent: shop }];
      return items;
    },
  };
  let active = 0;
  let peak = 0;
  const calls = [];
  let clock = 0;
  const hooks = { timer() {} };
  const TestDate = class extends Date {
    constructor(...args) { super(...(args.length ? args : [2026, 10, 11, 19, 30, 0])); }
    static now() { return clock; }
  };
  const browserWindow = { addEventListener() {}, scrollTo() {}, innerHeight: 800, scrollY: 0 };
  vm.runInNewContext(script, {
    URL: MockURL, TextEncoder, Blob, document, location: new URL(pageUrl || urls[platform]),
    window: browserWindow,
    MutationObserver: class { observe() {} disconnect() {} },
    Date: TestDate,
    setTimeout(fn, ms) { clock += ms; const timer = setTimeout(() => { hooks.timer(ms); fn(); }, ms === 30000 ? ms : Math.min(ms, 5)); if (ms === 30000) timer.unref(); return timer; }, clearTimeout,
    sessionStorage: { getItem() { return null; }, setItem() {}, removeItem() {} },
    DOMParser: class { parseFromString(page) { return parsedPages[page] || parsedPage; } },
    fetch: async url => ({ ok: true, url, text: async () => new URL(url).searchParams.get('page') || '1' }),
    console: { error() {} },
    GM_xmlhttpRequest(options) {
      calls.push(options.url);
      const number = calls.length;
      peak = Math.max(peak, ++active);
      setTimeout(() => {
        active--;
        if ((mode === 'stop' || mode === 'stop-error') && number === 1) buttons[0].click();
        if ((mode === 'permission' || mode === 'permission-network') && number === 1) options.onerror({ error: 'not_whitelisted' });
        else if (mode === 'permission-network' && number === 2) options.onerror({ error: 'not_succeeded' });
        else if (mode === 'stop-error' && number === 1) options.onerror({ error: 'not_succeeded' });
        else if (mode === 'all-fail') options.onerror({ error: 'not_succeeded' });
        else if (mode === 'fallback' && number === 1) options.onerror({ error: 'not_succeeded' });
        else options.onload({ status: 200, response: new TextEncoder().encode(`image:${options.url}`).buffer, responseHeaders: 'Content-Type: image/jpeg' });
      }, 5);
    },
  });
  return { buttons, calls, items, saved, pager, root, document, parsedPage, parsedPages, browserWindow, hooks, peak: () => peak };
}

test('Wildberries category pages download their current product images', async () => {
  for (const url of [
    'https://www.wildberries.ru/catalog/elektronika/tv-audio-foto-video-tehnika',
    'https://www.wildberries.ru/catalog/tags/tovar-za-0/',
  ]) {
    const h = batchHarness('wildberries', 'success', false, url);
    assert.equal(h.buttons[0]?.textContent, '下载当前列表主图');
    await h.buttons[0].click();
    assert.match(h.buttons[0].textContent, /已打包 9 张/);
    assert.equal(h.saved[0].name, '商品列表.zip');
    assert.equal((await inspectZip(h.saved[0].blob)).names.length, 9);
  }
  const product = batchHarness('wildberries', 'success', false, 'https://www.wildberries.ru/catalog/101/detail.aspx');
  assert.equal(product.buttons.length, 1);
  assert.equal(product.buttons[0].textContent, '下载当前商品主图');
});

for (const platform of platforms) {
  test(`${platform} packages search results with a four-request concurrency limit`, async () => {
    const h = batchHarness(platform);
    await h.buttons[0].click();
    assert.equal(h.calls.length, 9);
    assert.equal(h.peak(), 4);
    assert.match(h.buttons[0].textContent, /已打包 9 张/);
    assert.equal(h.saved[0].name, '搜索结果.zip');
    assert.equal((await inspectZip(h.saved[0].blob)).names.length, 9);
  });
  test(`${platform} names the store archive after its seller`, async () => {
    const h = batchHarness(platform, 'success', true);
    await h.buttons[0].click();
    assert.equal(h.saved[0].name, '测试_店铺_Name_20261111_193000.zip');
    assert.ok(h.buttons[0].title.includes(h.saved[0].name));
    assert.equal((await inspectZip(h.saved[0].blob)).names.length, 9);
  });
}

async function inspectZip(blob) {
  const python = 'import io,json,sys,zipfile; z=zipfile.ZipFile(io.BytesIO(sys.stdin.buffer.read())); print(json.dumps({"names":z.namelist(),"bad":z.testzip(),"contents":[z.read(n).decode() for n in z.namelist()]}))';
  const result = spawnSync('python3', ['-c', python], { input: Buffer.from(await blob.arrayBuffer()) });
  assert.equal(result.status, 0, String(result.stderr));
  const info = JSON.parse(result.stdout);
  assert.equal(info.bad, null);
  assert.ok(info.contents.every(value => value.startsWith('image:https://')));
  return info;
}

test('stopping waits for in-flight downloads without starting more', async () => {
  const h = batchHarness('wildberries', 'stop');
  await h.buttons[0].click();
  assert.equal(h.calls.length, 4);
  assert.match(h.buttons[0].textContent, /已停止，打包 4 张/);
  assert.equal((await inspectZip(h.saved[0].blob)).names.length, 4);
});

test('stopping does not launch a fallback for a failed in-flight image', async () => {
  const h = batchHarness('wildberries', 'stop-error');
  await h.buttons[0].click();
  assert.equal(h.calls.length, 4);
  assert.match(h.buttons[0].textContent, /已停止，打包 3 张/);
});

test('permission errors stop new downloads and wait for active requests', async () => {
  const h = batchHarness('ozon', 'permission-network');
  await h.buttons[0].click();
  assert.equal(h.calls.length, 4);
  assert.match(h.buttons[0].textContent, /not_whitelisted/);
  assert.equal((await inspectZip(h.saved[0].blob)).names.length, 2);
});

test('retries a failed original with the page image and keeps the archive complete', async () => {
  const h = batchHarness('ozon', 'fallback');
  await h.buttons[0].click();
  assert.equal(h.calls.length, 10);
  assert.match(h.buttons[0].title, /1 张使用页面图片/);
  assert.equal((await inspectZip(h.saved[0].blob)).names.length, 9);
});

test('Wildberries downloads ab-prefixed main images and falls back to the page image', async () => {
  const h = batchHarness('wildberries', 'fallback');
  const image = 'https://basket-19.wbbasket.ru/vol1/part1/101/images/c516x688/ab_1.webp?picsUpdate=6';
  h.items[0].querySelector = () => ({ getAttribute: name => name === 'data-src-pb' ? image : null });
  await h.buttons[0].click();
  assert.ok(h.calls.includes(image.replace('/c516x688/', '/big/')));
  assert.ok(h.calls.includes(image));
  assert.match(h.buttons[0].title, /1 张使用页面图片/);
  const zip = await inspectZip(h.saved[0].blob);
  assert.equal(zip.names.length, 9);
  assert.equal(zip.contents[zip.names.indexOf('wb_101.webp')], `image:${image}`);
});

test('Temu packages successful images when one request fails', async () => {
  const h = batchHarness('temu', 'fallback', true);
  await h.buttons[0].click();
  assert.match(h.buttons[0].textContent, /已打包 8 张/);
  assert.equal((await inspectZip(h.saved[0].blob)).names.length, 8);
});

test('Temu keeps shared images for different products while skipping duplicate cards', async () => {
  const h = batchHarness('temu');
  h.items[0].closest = () => ({ dataset: { tooltip: 'goodsImage-101' } });
  h.items[1].closest = () => ({ dataset: { tooltip: 'goodsImage-102' } });
  h.items[1].currentSrc = h.items[0].currentSrc;
  h.items.push({ ...h.items[0] });
  await h.buttons[0].click();
  const info = await inspectZip(h.saved[0].blob);
  assert.equal(info.names.length, 9);
  assert.equal(h.calls.filter(url => url === h.items[0].currentSrc).length, 2);
  assert.ok(info.names.includes('temu_101.jpg'));
  assert.ok(info.names.includes('temu_102.jpg'));
  assert.equal(info.contents[info.names.indexOf('temu_101.jpg')], info.contents[info.names.indexOf('temu_102.jpg')]);
});

test('does not create an empty ZIP when all image requests fail', async () => {
  const h = batchHarness('temu', 'all-fail', true);
  await h.buttons[0].click();
  assert.equal(h.saved.length, 0);
  assert.match(h.buttons[0].textContent, /已取得 0 张/);
});

test('repeated downloads create complete archives again', async () => {
  const h = batchHarness('ozon');
  await h.buttons[0].click();
  await h.buttons[0].click();
  assert.equal(h.calls.length, 18);
  assert.equal((await inspectZip(h.saved[1].blob)).names.length, 9);
});

test('duplicate image names remain distinct inside the archive', async () => {
  const h = batchHarness('temu', 'success', true);
  h.items[1].closest = () => ({ dataset: { tooltip: 'goodsImage-101' } });
  await h.buttons[0].click();
  const info = await inspectZip(h.saved[0].blob);
  assert.ok(info.names.includes('temu_101.jpg'));
  assert.ok(info.names.includes('temu_101_2.jpg'));
});

test('Amazon excludes sponsored products and stops if pagination changes seller', async () => {
  const h = batchHarness('amazon', 'success', true);
  h.items[0].textContent = 'Sponsored';
  h.parsedPage.querySelector = selector => {
    if (selector === 'h1') return { textContent: '9 results' };
    if (selector.startsWith('a.s-pagination-next')) return { getAttribute: () => '/s?me=OTHER1&page=2' };
    return null;
  };
  await h.buttons[0].click();
  assert.equal(h.calls.length, 8);
  assert.match(h.buttons[0].textContent, /分页地址异常/);
  assert.match(h.buttons[0].title, /跳过 1 个广告/);
  assert.equal((await inspectZip(h.saved[0].blob)).names.length, 8);
});

test('Amazon combines seller pages and skips duplicate products', async () => {
  const h = batchHarness('amazon', 'success', true);
  h.parsedPage.querySelectorAll = () => h.items.slice(0, 5);
  h.parsedPage.querySelector = selector => {
    if (selector === 'h1') return { textContent: '9 results' };
    if (selector.startsWith('a.s-pagination-next')) return { getAttribute: () => '/s?me=SELLER1&page=2' };
    return null;
  };
  h.parsedPages[2] = { querySelectorAll: () => h.items.slice(4), querySelector: () => null };
  await h.buttons[0].click();
  assert.equal(h.calls.length, 9);
  assert.equal((await inspectZip(h.saved[0].blob)).names.length, 9);
});

test('Amazon reports a security challenge without saving an empty archive', async () => {
  const h = batchHarness('amazon', 'success', true);
  h.parsedPage.querySelector = selector => selector.startsWith('form[action') ? {} : null;
  await h.buttons[0].click();
  assert.equal(h.calls.length, 0);
  assert.equal(h.saved.length, 0);
  assert.match(h.buttons[0].textContent, /安全验证/);
});

test('Ozon and Wildberries retain a partial ZIP when the store stops loading', async () => {
  const ozon = batchHarness('ozon', 'success', true);
  ozon.pager.lastElementChild.querySelector = () => null;
  await ozon.buttons[0].click();
  assert.match(ozon.buttons[0].textContent, /无法确认全部商品/);
  assert.equal((await inspectZip(ozon.saved[0].blob)).names.length, 9);

  const wb = batchHarness('wildberries', 'success', true);
  const query = wb.document.querySelector;
  const loader = { getBoundingClientRect: () => ({ top: 1000 }), scrollIntoView() {} };
  wb.document.querySelector = selector => selector.includes('lazyBlockLoader') ? loader : query(selector);
  await wb.buttons[0].click();
  assert.match(wb.buttons[0].textContent, /无法确认全部商品/);
  assert.equal((await inspectZip(wb.saved[0].blob)).names.length, 9);
});

test('Temu and Wildberries load more products before saving the archive', async () => {
  const temu = batchHarness('temu', 'success', true);
  const remainingTemu = temu.items.splice(5);
  let temuMore = true;
  temu.root.querySelector = selector => selector.startsWith('.js-goods-list img') ? temu.items[0] :
    temuMore ? { click() { temu.items.push(...remainingTemu); temuMore = false; } } : null;
  await temu.buttons[0].click();
  assert.equal((await inspectZip(temu.saved[0].blob)).names.length, 9);

  const wb = batchHarness('wildberries', 'success', true);
  const remainingWb = wb.items.splice(5);
  const query = wb.document.querySelector;
  let loader = { getBoundingClientRect: () => ({ top: 1000 }), scrollIntoView() { wb.items.push(...remainingWb); loader = null; } };
  wb.document.querySelector = selector => selector.includes('lazyBlockLoader') ? loader : query(selector);
  await wb.buttons[0].click();
  assert.equal((await inspectZip(wb.saved[0].blob)).names.length, 9);
});

test('Wildberries includes products added after the loading indicator disappears', async () => {
  const wb = batchHarness('wildberries', 'success', true);
  const late = wb.items.splice(5);
  wb.hooks.timer = ms => { if (ms === 500 && late.length) wb.items.push(...late.splice(0)); };
  await wb.buttons[0].click();
  assert.equal((await inspectZip(wb.saved[0].blob)).names.length, 9);
});

test('Ozon collects items across recycled virtualized sections', async () => {
  const h = batchHarness('ozon', 'success', true);
  let section = 0;
  h.pager.querySelectorAll = () => h.items.slice(section * 3, section * 3 + 3);
  h.pager.getBoundingClientRect = () => ({ bottom: section === 2 ? 700 : 1600 });
  h.browserWindow.scrollTo = ({ top }) => { h.browserWindow.scrollY = top; if (top > 0) section = Math.min(section + 1, 2); };
  await h.buttons[0].click();
  assert.equal((await inspectZip(h.saved[0].blob)).names.length, 9);
});

function createPanelHarness(pageUrl, opts = {}) {
  class DomNode {
    constructor(tag = 'div') {
      this.tagName = tag.toUpperCase();
      this.children = [];
      this.attributes = {};
      this.events = {};
      this.dataset = {};
      this.style = {};
      this.value = '';
      this.checked = false;
      this.className = '';
    }
    append(...elements) {
      for (const el of elements) {
        if (!el) continue;
        el.remove?.();
        el.parentNode = this;
        this.children.push(el);
      }
    }
    before(el) {
      el.parentNode = this.parentNode;
      this.parentNode.children.splice(this.parentNode.children.indexOf(this), 0, el);
    }
    remove() {
      if (this.parentNode) {
        const idx = this.parentNode.children.indexOf(this);
        if (idx >= 0) this.parentNode.children.splice(idx, 1);
      }
      this.parentNode = null;
    }
    closest(selector) {
      for (let node = this; node; node = node.parentNode) {
        if (selector === '.mi-dock' && node.className === 'mi-dock') return node;
      }
      return null;
    }
    setAttribute(name, value) { this.attributes[name] = value; }
    getAttribute(name) { return this.attributes[name] ?? null; }
    addEventListener(name, fn) { (this.events[name] ||= []).push(fn); }
    async trigger(name, event = {}) {
      for (const fn of this.events[name] || []) await fn(event);
    }
    click() {
      if (this.download) saved.push({ name: this.download, blob: currentBlob });
      return this.trigger('click', { stopPropagation() {} });
    }
    focus() {}
    set innerHTML(value) {
      this.html = value;
      this.action = new DomNode('div');
      this.action.className = 'mi-panel-action';
      this.append(this.action);
      this.close = new DomNode('button');
      this.close.className = 'mi-close';
    }
    querySelector(selector) {
      if (selector === '.mi-panel-action') return this.action;
      if (selector === '.mi-close') return this.close;
      return findFirst(this, selector);
    }
    querySelectorAll(selector) {
      return findAll(this, selector);
    }
  }

  function matches(node, selector) {
    if (selector === '.mi-empty') return node.className === 'mi-empty';
    if (selector === '.mi-download') return node.className === 'mi-download';
    const attr = selector.match(/^\[data-([a-z0-9-]+)\]$/i)?.[1];
    if (attr) {
      const camel = attr.replace(/-([a-z])/g, (_, ch) => ch.toUpperCase());
      return node.dataset?.[camel] === 'true';
    }
    return false;
  }

  function findFirst(root, selector) {
    for (const child of root.children || []) {
      if (matches(child, selector)) return child;
      const found = findFirst(child, selector);
      if (found) return found;
    }
    return null;
  }

  function findAll(root, selector, out = []) {
    for (const child of root.children || []) {
      if (matches(child, selector)) out.push(child);
      findAll(child, selector, out);
    }
    return out;
  }

  const saved = [];
  const calls = [];
  const storage = new Map();
  let currentBlob;
  class MockURL extends URL {
    static createObjectURL(blob) { currentBlob = blob; return 'blob:test'; }
    static revokeObjectURL() {}
  }

  const head = new DomNode('head');
  const body = new DomNode('body');
  const scrollingElement = {
    scrollHeight: opts.scrollHeight || 2000,
    get clientHeight() { return browserWindow.innerHeight; },
    get scrollTop() { return browserWindow.scrollY; },
    scrollTo: options => browserWindow.scrollTo(options),
  };
  const document = {
    head,
    body,
    documentElement: scrollingElement,
    scrollingElement,
    createElement: tag => new DomNode(tag),
    querySelector: selector => (opts.querySelector ? opts.querySelector(selector) : null) || findFirst(body, selector),
    querySelectorAll: selector => (opts.querySelectorAll ? opts.querySelectorAll(selector) : null) || findAll(body, selector),
  };
  const locationObj = new URL(pageUrl);
  const locationProxy = {
    get href() { return locationObj.href; },
    set href(val) { locationObj.href = val; },
    get origin() { return locationObj.origin; },
    get pathname() { return locationObj.pathname; },
    get search() { return locationObj.search; },
    replace(val) { locationObj.href = val; },
  };
  const TestDate = class extends Date {
    constructor(...args) { super(...(args.length ? args : [2026, 10, 11, 19, 30, 0])); }
    static now() { return Date.now(); }
  };
  const browserWindow = {
    top: opts.top,
    self: opts.self,
    innerHeight: 800,
    scrollY: 0,
    scrollTo: opts.scrollTo ? (arg => opts.scrollTo(arg, browserWindow)) : (({ top }) => { browserWindow.scrollY = top; }),
    getComputedStyle: node => ({ overflowY: node.style?.overflowY || 'visible' }),
    addEventListener(type, fn) { listeners.push({ type, fn }); },
  };
  const listeners = [];

  vm.runInNewContext(script, {
    URL: MockURL,
    TextEncoder,
    Blob,
    document,
    location: locationProxy,
    window: browserWindow,
    performance: { getEntriesByType: type => type === 'navigation' ? [{ name: pageUrl }] : [] },
    MutationObserver: class {
      constructor(fn) { (opts.observers ||= []).push(fn); }
      observe() {}
      disconnect() {}
    },
    Date: TestDate,
    setTimeout: (fn, ms) => { const t = setTimeout(fn, Math.min(ms, 2)); if (ms === 30000) t.unref(); return t; },
    clearTimeout,
    sessionStorage: {
      getItem: k => storage.has(k) ? storage.get(k) : null,
      setItem: (k, v) => storage.set(k, String(v)),
      removeItem: k => storage.delete(k),
    },
    DOMParser: class { parseFromString(page) { return opts.parsedPages?.[page] || { querySelector: () => null, querySelectorAll: () => [] }; } },
    AbortSignal,
    fetch: opts.fetch || (async url => {
      if (opts.onFetch) opts.onFetch(url);
      const u = new URL(url);
      return { ok: true, url, text: async () => u.searchParams.get('page') || u.searchParams.get('pg') || '1' };
    }),
    console: { error() {} },
    GM_xmlhttpRequest(options) {
      calls.push(options.url);
      const idx = calls.length;
      setTimeout(() => {
        if (opts.onGmRequest) opts.onGmRequest(options, idx, body);
        if (opts.failUrl && options.url === opts.failUrl) options.onerror({ error: 'not_found' });
        else options.onload({ status: 200, response: new TextEncoder().encode(`image:${options.url}`).buffer, responseHeaders: 'Content-Type: image/jpeg' });
      }, 1);
    },
  });

  const dock = body.children[0];
  return { dock, body, head, saved, calls, storage, location: locationProxy, scrollingElement, listeners };
}

function makeAmazonSearchCard(asin, imgId, extraText = '', className = '') {
  const image = {
    closest: () => null,
    getAttribute: name => name === 'src' ? `https://m.media-amazon.com/images/I/${imgId}._AC_UL320_.jpg` : null,
  };
  return {
    dataset: { asin },
    textContent: extraText,
    className,
    querySelector: () => image,
  };
}

test('mounts floating dock on all HTTP/HTTPS pages including platform homepages, and skips iframes', () => {
  for (const url of ['https://example.com/article', 'https://www.temu.com/', 'https://www.amazon.com/']) {
    const h = createPanelHarness(url);
    assert.equal(h.body.children.length, 1, url);
    assert.equal(h.dock.className, 'mi-dock', url);
    const panel = h.dock.children[1];
    assert.ok(panel.action.querySelector('.mi-empty'), `${url} should show empty hint`);
    assert.equal(panel.action.querySelector('.mi-download'), null, `${url} should not show download button`);
    for (const host of ['www.temu.com', 'www.amazon.com', 'www.wildberries.ru', 'www.ozon.ru']) {
      assert.ok(panel.html.includes(`href="https://${host}/"`));
    }
  }

  const iframeHarness = createPanelHarness('https://example.com/embed', { top: { id: 'top' }, self: { id: 'frame' } });
  assert.equal(iframeHarness.body.children.length, 0);
});

function pinterestImage(id, src, srcset = '') {
  const anchor = { href: `https://www.pinterest.com/pin/${id}/`, getAttribute: name => name === 'href' ? `/pin/${id}/` : null };
  return { src, currentSrc: src, closest: selector => id && selector === 'a[href*="/pin/"]' ? anchor : null, getAttribute: name => name === 'srcset' ? srcset : null };
}

test('Pinterest keeps recycled pins, preserves shared images, and falls back from unavailable originals', async () => {
  const first = 'https://i.pinimg.com/736x/aa/bb/cc/shared.jpg';
  const original = 'https://i.pinimg.com/originals/aa/bb/cc/shared.png';
  const third = 'https://i.pinimg.com/736x/dd/ee/ff/third.jpg';
  const missing = 'https://i.pinimg.com/originals/dd/ee/ff/third.jpg';
  let visible = [
    pinterestImage('101', first, `${first} 3x, ${original} 4x`),
    pinterestImage('102', first, `${first} 3x, ${original} 4x`),
    pinterestImage('bad', 'https://i.pinimg.com.evil.test/736x/not-an-image.jpg'),
  ];
  const options = {
    observers: [], failUrl: missing,
    querySelectorAll: selector => selector.includes('a[href*="/pin/"] img') ? visible : [],
  };
  const h = createPanelHarness('https://www.pinterest.com/search/pins/?q=art', options);
  const button = h.dock.children[1].action.children[0];
  visible = [pinterestImage('103', third), visible[1]];
  options.observers.forEach(observer => observer());
  await button.click();
  const zip = await inspectZip(h.saved[0].blob);
  assert.deepEqual(new Set(zip.names), new Set(['pinterest_101.png', 'pinterest_102.png', 'pinterest_103.jpg']));
  assert.equal(h.calls.filter(url => url === original).length, 2);
  assert.ok(h.calls.includes(missing));
  assert.ok(h.calls.includes(third));
  assert.ok(h.calls.every(url => new URL(url).hostname === 'i.pinimg.com'));
  assert.match(button.title, /1 张使用页面图片/);
});

test('Pinterest navigation clears previous pins and downloads only the current Pin image', async () => {
  const image = pinterestImage('301', 'https://i.pinimg.com/736x/aa/bb/cc/one.jpg');
  const detail = pinterestImage('unused', 'https://i.pinimg.com/1200x/dd/ee/ff/detail.jpg');
  const preview = pinterestImage('unused', 'https://i.pinimg.com/736x/dd/ee/ff/detail.jpg');
  const original = 'https://i.pinimg.com/originals/dd/ee/ff/detail.jpg';
  const options = {
    observers: [], failUrl: original,
    querySelectorAll: selector => selector.includes('a[href*="/pin/"] img') ? [image] : selector.includes('[data-test-id="closeup-image-main"] img') ? [detail, preview] : [],
  };
  const h = createPanelHarness('https://www.pinterest.com/search/pins/?q=art', options);
  h.location.href = 'https://www.pinterest.com/pin/302/';
  options.observers.forEach(observer => observer());
  const button = h.body.children[0].children[1].action.children[0];
  await button.click();
  const zip = await inspectZip(h.saved[0].blob);
  assert.deepEqual(zip.names, ['pinterest_302.jpg']);
  assert.deepEqual(h.calls, [original, detail.src]);
});

test('Pinterest does not retain stale cards when a new search route starts loading', async () => {
  let visible = [pinterestImage('401', 'https://i.pinimg.com/736x/aa/bb/cc/old.jpg')];
  const options = { observers: [], querySelectorAll: selector => selector.includes('a[href*="/pin/"] img') ? visible : [] };
  const h = createPanelHarness('https://www.pinterest.com/search/pins/?q=old', options);
  h.location.href = 'https://www.pinterest.com/search/pins/?q=new';
  options.observers.forEach(observer => observer());
  visible = [...visible, pinterestImage('402', 'https://i.pinimg.com/736x/dd/ee/ff/new.jpg')];
  options.observers.forEach(observer => observer());
  await h.body.children[0].children[1].action.children[0].click();
  assert.deepEqual((await inspectZip(h.saved[0].blob)).names, ['pinterest_402.jpg']);
});

test('Pinterest home downloads unlinked content photos once and skips avatars and site artwork', async () => {
  const hash = '2429e0d1b94c77df22157c98ab46cea9';
  const photo = `https://i.pinimg.com/1200x/24/29/e0/${hash}.jpg`;
  const photos = [photo, photo, photo.replace('/1200x/', '/75x75/'), 'https://s.pinimg.com/images/facebook_share_image.png'];
  const h = createPanelHarness('https://www.pinterest.com/', {
    querySelectorAll: selector => selector.includes('[role="main"] img') ? photos.map(url => pinterestImage('', url)) : [],
  });
  await h.dock.children[1].action.children[0].click();
  assert.deepEqual(h.calls, [photo]);
  assert.deepEqual((await inspectZip(h.saved[0].blob)).names, [`pinterest_image_${hash}.jpg`]);
});

test('Pinterest waits for the first home feed cards when download is clicked during loading', async () => {
  const visible = [];
  const h = createPanelHarness('https://www.pinterest.com/', {
    querySelectorAll: selector => selector.includes('a[href*="/pin/"] img') ? visible : [],
  });
  const button = h.dock.children[1].action.children[0];
  const download = button.click();
  assert.match(button.textContent, /等待 Pin 图片加载/);
  assert.equal(h.scrollingElement.scrollTop, 0);
  visible.push(pinterestImage('123', 'https://i.pinimg.com/736x/aa/bb/cc/first.jpg'));
  await download;
  assert.deepEqual((await inspectZip(h.saved[0].blob)).names, ['pinterest_123.jpg']);
});

test('Pinterest scrolls again after a delayed batch at the bottom and keeps recycled Pin cards in the ZIP', async () => {
  const photos = [101, 102, 103, 104].map(id => pinterestImage(String(id), `https://i.pinimg.com/736x/aa/bb/cc/${id}.jpg`));
  let visible = [photos[0]];
  const positions = [];
  const h = createPanelHarness('https://www.pinterest.com/', {
    scrollHeight: 1600,
    querySelectorAll: selector => selector.includes('pinrep-image') ? visible : [],
    scrollTo({ top }, win) {
      win.scrollY = top;
      positions.push(top);
      if (top === 640) visible = [photos[1]];
      if (top === 800) setTimeout(() => { visible = [photos[2]]; h.scrollingElement.scrollHeight = 2400; }, 9);
      if (top === 1600) visible = [photos[3]];
    },
  });
  await h.dock.querySelector('[data-pinterest-image-download]').click();
  assert.deepEqual(positions, [640, 800, 1440, 1600]);
  assert.deepEqual((await inspectZip(h.saved[0].blob)).names.sort(), ['pinterest_101.jpg', 'pinterest_102.jpg', 'pinterest_103.jpg', 'pinterest_104.jpg']);
});

test('Pinterest scrolls the board container and applies the requested limit to an oversized new batch', async () => {
  const photos = [201, 202, 203, 204, 205].map(id => pinterestImage(String(id), `https://i.pinimg.com/736x/aa/bb/cc/${id}.jpg`));
  let visible = [photos[0]];
  const pane = {
    clientHeight: 400, scrollHeight: 1800, scrollTop: 0, style: { overflowY: 'auto' },
    scrollTo({ top }) { this.scrollTop = top; visible = photos.slice(1); },
  };
  for (const image of photos) image.parentElement = pane;
  const h = createPanelHarness('https://www.pinterest.com/owner/board/', {
    querySelectorAll: selector => selector.includes('pinrep-image') ? visible : [],
  });
  h.dock.querySelector('[data-pinterest-max-items]').value = '3';
  await h.dock.querySelector('[data-pinterest-image-download]').click();
  assert.equal(pane.scrollTop, 320);
  assert.equal(h.scrollingElement.scrollTop, 0);
  assert.deepEqual((await inspectZip(h.saved[0].blob)).names.sort(), ['pinterest_201.jpg', 'pinterest_202.jpg', 'pinterest_203.jpg']);
});

test('Pinterest can finish scrolling early and still download the collected Pins', async () => {
  const photos = [pinterestImage('301', 'https://i.pinimg.com/736x/aa/bb/cc/one.jpg')];
  const h = createPanelHarness('https://www.pinterest.com/search/pins/?q=art', {
    querySelectorAll: selector => selector.includes('pinrep-image') ? photos : [],
  });
  const button = h.dock.querySelector('[data-pinterest-image-download]');
  const download = button.click();
  assert.match(button.textContent, /点击立即下载/);
  await button.click();
  await download;
  assert.equal(h.scrollingElement.scrollTop, 640);
  assert.deepEqual((await inspectZip(h.saved[0].blob)).names, ['pinterest_301.jpg']);
});

test('Pinterest caps an infinite feed at the default number of distinct Pins', async () => {
  const photos = Array.from({ length: 120 }, (_, i) => pinterestImage(String(i + 1), `https://i.pinimg.com/736x/aa/bb/cc/${i + 1}.jpg`));
  let visible = photos.slice(0, 60);
  const h = createPanelHarness('https://www.pinterest.com/', {
    querySelectorAll: selector => selector.includes('pinrep-image') ? visible : [],
    scrollTo({ top }, win) { win.scrollY = top; visible = photos.slice(50); },
  });
  await h.dock.querySelector('[data-pinterest-image-download]').click();
  const { names } = await inspectZip(h.saved[0].blob);
  assert.deepEqual(new Set(names), new Set(Array.from({ length: 100 }, (_, i) => `pinterest_${i + 1}.jpg`)));
  assert.equal(h.calls.length, 100);
});

test('Pinterest aborts an active scroll when navigating to another Pin', async () => {
  const first = pinterestImage('101', 'https://i.pinimg.com/736x/aa/bb/cc/first.jpg');
  const observers = [];
  const h = createPanelHarness('https://www.pinterest.com/', {
    observers, querySelectorAll: selector => selector.includes('pinrep-image') ? [first] : [],
  });
  const download = h.dock.querySelector('[data-pinterest-image-download]').click();
  h.location.href = 'https://www.pinterest.com/pin/202/';
  observers.forEach(observer => observer());
  await download;
  assert.equal(h.calls.length, 0);
  assert.equal(h.saved.length, 0);
  assert.equal(h.scrollingElement.scrollTop, 640);
});

test('Pinterest can stop the download phase and save the images already in flight', async () => {
  const photos = Array.from({ length: 7 }, (_, i) => pinterestImage(String(i + 1), `https://i.pinimg.com/736x/aa/bb/cc/${i + 1}.jpg`));
  const h = createPanelHarness('https://www.pinterest.com/', {
    querySelectorAll: selector => selector.includes('pinrep-image') ? photos : [],
    onGmRequest(_request, index, body) {
      if (index === 1) body.querySelector('[data-pinterest-image-download]').click();
    },
  });
  h.dock.querySelector('[data-pinterest-max-items]').value = '7';
  const button = h.dock.querySelector('[data-pinterest-image-download]');
  await button.click();
  assert.equal(h.calls.length, 4);
  assert.match(button.textContent, /已停止，打包 4 张/);
  assert.equal((await inspectZip(h.saved[0].blob)).names.length, 4);
});

test('Pinterest downloads only the active image on an opaque Pin detail URL without scrolling', async () => {
  const id = 'AbC71ylZfKacCkzSH8C';
  const photo = pinterestImage('', 'https://i.pinimg.com/736x/aa/bb/cc/detail.jpg');
  const h = createPanelHarness(`https://www.pinterest.com/pin/${id}/`, {
    querySelectorAll: selector => selector.includes('closeup-image-main') ? [photo] : [],
  });
  assert.equal(h.dock.querySelector('[data-pinterest-max-items]'), null);
  await h.dock.querySelector('[data-pinterest-image-download]').click();
  assert.equal(h.scrollingElement.scrollTop, 0);
  assert.deepEqual((await inspectZip(h.saved[0].blob)).names, [`pinterest_${id}.jpg`]);
});

test('Pinterest reports a visible sign-in prompt when a topic cannot load any Pins', async () => {
  const h = createPanelHarness('https://www.pinterest.com/ideas/christmas/958415991991/', {
    scrollHeight: 800,
    querySelector: selector => selector.includes('login-modal-redesign') ? { getClientRects: () => [{}] } : null,
  });
  const button = h.dock.querySelector('[data-pinterest-image-download]');
  await button.click();
  assert.match(button.textContent, /请登录 Pinterest/);
  assert.equal(h.saved.length, 0);
});

test('Pinterest cancels a pending download when leaving a page before its images load', async () => {
  const visible = [];
  const observers = [];
  const h = createPanelHarness('https://www.pinterest.com/', {
    observers, querySelectorAll: selector => selector.includes('a[href*="/pin/"] img') ? visible : [],
  });
  const download = h.dock.children[1].action.children[0].click();
  h.location.href = 'https://www.pinterest.com/owner/board/';
  visible.push(pinterestImage('456', 'https://i.pinimg.com/736x/aa/bb/cc/next.jpg'));
  observers.forEach(observer => observer());
  await download;
  assert.equal(h.calls.length, 0);
  assert.equal(h.saved.length, 0);
});

test('Pinterest board uses the Pin link beside its image when a preview card hydrates', async () => {
  const thumb = 'https://i.pinimg.com/236x/28/7b/57/287b573745caf8bcf7450bd63cfe6287.jpg';
  let link = null;
  const image = pinterestImage('', thumb);
  const card = { querySelector: () => link };
  image.closest = selector => selector.includes('[data-test-id="pinrep-image"]') ? { closest: () => card } : null;
  const options = { observers: [], querySelectorAll: selector => selector.includes('[data-test-id="pinrep-image"] img') ? [image] : [] };
  const h = createPanelHarness('https://www.pinterest.com/owner/board/', options);
  link = { href: 'https://www.pinterest.com/pin/green-room--12345/' };
  options.observers.forEach(observer => observer());
  await h.dock.children[1].action.children[0].click();
  assert.deepEqual((await inspectZip(h.saved[0].blob)).names, ['pinterest_12345.jpg']);
});

test('Pinterest detail checks the active Pin before using an image or a public share preview', async () => {
  const stale = pinterestImage('', 'https://i.pinimg.com/1200x/old.jpg');
  stale.closest = selector => selector.includes('closeup-image-container-') ? { id: 'closeup-image-container-111' } : null;
  const current = { content: 'https://i.pinimg.com/736x/aa/bb/cc/detail.jpg' };
  const canonical = { content: 'https://www.pinterest.com/' };
  const h = createPanelHarness('https://www.pinterest.com/pin/222/', {
    querySelectorAll: selector => selector.includes('closeup-image-main') ? [stale] : [],
    querySelector: selector => selector.includes('og:url') ? canonical : selector.includes('og:image') ? current : null,
  });
  const button = h.dock.children[1].action.children[0];
  await button.click();
  assert.equal(h.saved.length, 0);
  canonical.content = 'https://www.pinterest.com/pin/green-room--222/';
  await button.click();
  assert.deepEqual(h.calls, ['https://i.pinimg.com/originals/aa/bb/cc/detail.jpg']);
  assert.deepEqual((await inspectZip(h.saved[0].blob)).names, ['pinterest_222.jpg']);
});

test('Pinterest accepts the canonical original on direct repins and rejects it after in-page navigation', async () => {
  const canonical = 'https://ru.pinterest.com/pin/444/';
  const observers = [];
  const h = createPanelHarness('https://www.pinterest.com/pin/333/', {
    observers,
    querySelector: selector => ({
      'meta[property="og:image"]': { content: 'https://i.pinimg.com/736x/aa/bb/cc/repin.jpg' },
      'meta[property="og:url"]': { content: canonical },
      'link[rel="canonical"]': { href: canonical },
    })[selector],
  });
  await h.dock.children[1].action.children[0].click();
  assert.deepEqual((await inspectZip(h.saved[0].blob)).names, ['pinterest_333.jpg']);
  h.location.href = 'https://www.pinterest.com/pin/555/';
  observers.forEach(observer => observer());
  await h.body.children[0].children[1].action.children[0].click();
  assert.equal(h.saved.length, 1);
  assert.equal(h.calls.length, 1);
});

function huabanImage(id, src, type = '普通采集') {
  const card = {
    getAttribute: name => name === 'data-content-type' ? type : null,
    querySelector: selector => selector === '[data-huaban-single-download]' ? card.button : null,
    append(button) { card.button = button; button.parentNode = card; },
  };
  const anchor = { href: `https://huaban.com/pins/${id}`, getAttribute: name => name === 'href' ? `/pins/${id}` : null };
  const image = {
    src, currentSrc: src, dataset: { previewPinId: id },
    getAttribute: name => name === 'src' ? src : null,
    closest: selector => selector === 'a[href*="/pins/"]' ? anchor : selector === '[data-content-type]' || selector === '[data-pin-context-menu-target], [data-pin-id]' ? card : null,
  };
  return { image, card };
}

test('Huaban batches scrolled pins, retries image sizes, and keeps paid material to its visible preview', async () => {
  const normal = huabanImage('101', 'https://gd-hbimg-edge.huaban.com/normal_fw480webp?auth_key=test');
  const paid = huabanImage('102', 'https://gd-hbimg-edge.huaban.com/small/paid_fw480webp?auth_key=test', '素材采集');
  const later = huabanImage('103', 'https://hbimg.huabanimg.com/later_fw240webp?auth_key=test');
  const unsafe = huabanImage('104', 'https://gd-hbimg-edge.huaban.com.evil.test/unsafe_fw240webp');
  const unknown = huabanImage('105', 'https://gd-hbimg-edge.huaban.com/unknown_fw480webp?auth_key=test', '');
  const conflicting = huabanImage('106', 'https://gd-hbimg-edge.huaban.com/conflicting_fw480webp?auth_key=test');
  const closest = conflicting.image.closest;
  conflicting.image.closest = selector => selector === '[data-pin-id], #pin_detail' ? { textContent: '版权素材' } : closest(selector);
  let visible = [normal.image, paid.image, unsafe.image, unknown.image, conflicting.image];
  const options = {
    observers: [], failUrl: 'https://gd-hbimg-edge.huaban.com/normal?auth_key=test',
    querySelectorAll: selector => selector === 'a[href*="/pins/"] img' ? visible : [],
    onGmRequest(request) {
      const onload = request.onload;
      request.onload = response => onload({ ...response, responseHeaders: `Content-Type: ${request.url.includes('_fw') ? 'image/webp' : 'image/jpeg'}` });
    },
  };
  const h = createPanelHarness('https://huaban.com/search?q=coffee', options);
  visible = [later.image];
  options.observers.forEach(observer => observer());
  const button = h.dock.children[1].action.children[0];
  await button.click();
  const zip = await inspectZip(h.saved[0].blob);
  assert.deepEqual(new Set(zip.names), new Set(['huaban_101.webp', 'huaban_102.webp', 'huaban_103.jpg', 'huaban_105.webp', 'huaban_106.webp']));
  assert.ok(h.calls.includes('https://gd-hbimg-edge.huaban.com/normal?auth_key=test'));
  assert.ok(h.calls.includes('https://gd-hbimg-edge.huaban.com/normal_fw1200webp?auth_key=test'));
  assert.deepEqual(h.calls.filter(url => url.includes('/small/paid')), [paid.image.src]);
  assert.deepEqual(h.calls.filter(url => url.includes('/unknown')), [unknown.image.src]);
  assert.deepEqual(h.calls.filter(url => url.includes('/conflicting')), [conflicting.image.src]);
  assert.ok(h.calls.every(url => !url.includes('evil.test')));
  assert.match(button.title, /3 张为页面预览/);
});

test('Huaban sends the site referrer for originals and signed previews without disclosing search terms', async () => {
  const normal = huabanImage('151', 'https://gd-hbimg-edge.huaban.com/normal_fw480webp?auth_key=signed');
  const paid = huabanImage('152', 'https://gd-hbimg-edge.huaban.com/small/paid_fw480webp?auth_key=signed', '素材采集');
  const h = createPanelHarness('https://huaban.com/search?q=数字油画', {
    querySelectorAll: selector => selector === 'a[href*="/pins/"] img' ? [normal.image, paid.image] : [],
    onGmRequest(request) {
      const onload = request.onload;
      if (request.headers?.Referer !== 'https://huaban.com/' || !request.headers?.Accept?.includes('image/')) {
        request.onload = () => onload({ status: 403 });
      }
    },
  });
  await h.dock.querySelector('[data-huaban-image-download]').click();
  assert.equal(h.saved.length, 1);
  assert.deepEqual((await inspectZip(h.saved[0].blob)).names.sort(), ['huaban_151.jpg', 'huaban_152.jpg']);
  assert.deepEqual(h.calls, [normal.image.src.replace('_fw480webp', ''), paid.image.src]);
});

test('Huaban retries the exact displayed URL in the browser if the signed CDN request fails', async () => {
  const pin = huabanImage('153', 'https://hbimg.huabanimg.com/test_fw480webp?auth_key=a%2Fb&v=1');
  const retries = [];
  const h = createPanelHarness('https://huaban.com/boards/5', {
    querySelectorAll: selector => selector === 'a[href*="/pins/"] img' ? [pin.image] : [],
    onGmRequest(request) {
      const onload = request.onload;
      request.onload = () => onload({ status: 403 });
    },
    async fetch(url, options) {
      retries.push([url, options.cache]);
      return new Response(Uint8Array.of(0x89, 0x50, 0x4e, 0x47), { headers: { 'Content-Type': 'application/octet-stream' } });
    },
  });
  await pin.card.button.trigger('click', { preventDefault() {}, stopPropagation() {} });
  assert.deepEqual(h.calls, [pin.image.src.replace('_fw480webp', ''), pin.image.src]);
  assert.deepEqual(retries, [[pin.image.src, 'force-cache']]);
  assert.equal(h.saved[0].name, 'huaban_153.png');
});

test('Huaban reports total failure, rejects error pages and stops on permission errors', async () => {
  const pin = huabanImage('154', 'https://gd-hbimg-edge.huaban.com/small/paid_fw480webp?auth_key=test', '素材采集');
  for (const error of ['HTTP 403', 'not_whitelisted']) {
    const retries = [];
    const h = createPanelHarness('https://huaban.com/search?q=coffee', {
      querySelectorAll: selector => selector === 'a[href*="/pins/"] img' ? [pin.image] : [],
      onGmRequest(request) {
        const onload = request.onload;
        request.onload = () => error === 'HTTP 403' ? onload({ status: 403 }) : request.onerror({ error });
      },
      async fetch(url) {
        retries.push(url);
        return new Response('<html>error</html>', { headers: { 'Content-Type': 'text/html' } });
      },
    });
    const button = h.dock.querySelector('[data-huaban-image-download]');
    await button.click();
    assert.equal(h.saved.length, 0);
    assert.deepEqual(h.calls, [pin.image.src]);
    assert.deepEqual(retries, error === 'HTTP 403' ? [pin.image.src] : []);
    assert.match(button.textContent, new RegExp(error));
    assert.doesNotMatch(button.textContent, /部分图片/);
  }
});

test('Huaban downloads an individual card directly with the actual image format', async () => {
  const pin = huabanImage('201', 'https://gd-hbimg-edge.huaban.com/one_fw480webp?auth_key=test');
  const options = { observers: [], querySelectorAll: selector => selector === 'a[href*="/pins/"] img' ? [pin.image] : [] };
  const h = createPanelHarness('https://huaban.com/boards/5', options);
  await pin.card.button.trigger('click', { preventDefault() {}, stopPropagation() {} });
  assert.equal(h.saved[0].name, 'huaban_201.jpg');
  assert.equal(h.saved[0].blob.type, 'image/jpeg');
  assert.equal(await h.saved[0].blob.text(), 'image:https://gd-hbimg-edge.huaban.com/one?auth_key=test');
});

test('Huaban updates a card action when the site finishes identifying the material', () => {
  const pin = huabanImage('202', 'https://gd-hbimg-edge.huaban.com/one_fw480webp', '');
  const options = { observers: [], querySelectorAll: selector => selector === 'a[href*="/pins/"] img' ? [pin.image] : [] };
  createPanelHarness('https://huaban.com/search?q=coffee', options);
  assert.equal(pin.card.button.title, '下载页面预览');
  pin.card.getAttribute = name => name === 'data-content-type' ? '普通采集' : null;
  options.observers.forEach(observer => observer());
  assert.equal(pin.card.button.title, '下载当前采集图片');
});

test('Huaban detail downloads only its main image and does not request paid originals', async () => {
  const pin = huabanImage('301', 'https://gd-hbimg-edge.huaban.com/paid_fw1200webp?auth_key=test', '素材采集');
  const root = { dataset: { pinImageId: '301' }, getAttribute: name => name === 'data-content-type' ? '素材采集' : null, querySelector: () => pin.image, querySelectorAll: () => [pin.image] };
  const options = { observers: [], querySelector: selector => selector === '#pin_detail, .BcRurZFt' ? root : null, querySelectorAll: () => [] };
  const h = createPanelHarness('https://huaban.com/pins/301', options);
  const button = h.dock.children[1].action.children[0];
  await button.click();
  assert.equal(h.saved[0].name, 'huaban_301.jpg');
  assert.deepEqual(h.calls, [pin.image.src]);
});

test('Huaban does not mistake a detail-page avatar for the main image', async () => {
  const avatar = huabanImage('301', 'https://gd-hbimg-edge.huaban.com/avatar_fw86webp');
  avatar.image.getBoundingClientRect = () => ({ width: 24, height: 24 });
  const root = { dataset: { pinImageId: '301' }, querySelector: () => null, querySelectorAll: () => [avatar.image] };
  const options = { querySelector: selector => selector === '#pin_detail, .BcRurZFt' ? root : null, querySelectorAll: () => [] };
  const h = createPanelHarness('https://huaban.com/pins/301', options);
  const button = h.dock.children[1].action.children[0];
  await button.click();
  assert.equal(h.saved.length, 0);
  assert.match(button.textContent, /未找到采集图片/);
});

test('Huaban does not mix stale cards into a new search route', async () => {
  let visible = [huabanImage('401', 'https://gd-hbimg.huaban.com/old_fw480webp').image];
  const options = { observers: [], querySelectorAll: selector => selector === 'a[href*="/pins/"] img' ? visible : [] };
  const h = createPanelHarness('https://huaban.com/search?q=old', options);
  h.location.href = 'https://huaban.com/search?q=new';
  options.observers.forEach(observer => observer());
  visible = [huabanImage('402', 'https://gd-hbimg.huaban.com/new_fw480webp').image];
  options.observers.forEach(observer => observer());
  await h.body.children[0].children[1].action.children[0].click();
  assert.deepEqual((await inspectZip(h.saved[0].blob)).names, ['huaban_402.jpg']);
});

function xhsNoteId(suffix) {
  return String(suffix).padStart(24, 'a');
}

function xhsCard(id, src) {
  const anchor = {
    href: `https://www.xiaohongshu.com/explore/${id}`,
    getAttribute: name => name === 'href' ? `/explore/${id}` : null,
  };
  return {
    src, currentSrc: src,
    closest: selector => selector.includes('/explore/') ? anchor : null,
    getAttribute: name => name === 'src' || name === 'data-src' ? src : null,
  };
}

test('Xiaohongshu explore downloads master images and falls back to the page image', async () => {
  const goodId = xhsNoteId('101');
  const failId = xhsNoteId('102');
  const good = 'https://sns-webpic-qc.xhscdn.com/202403211200/abcdef0123456789abcdef0123456789/spectrum/1040g2sg30note101!nc_n_webp_mw_1';
  const faded = 'https://sns-img-qc.xhscdn.com/1040g00831note102?imageView2/2/w/540/format/webp';
  const visible = [
    xhsCard(goodId, good),
    xhsCard(failId, faded),
    xhsCard(xhsNoteId('104'), 'https://sns-avatar-qc.xhscdn.com/avatar/1040g2sg30avatar1'),
    xhsCard(xhsNoteId('105'), 'https://sns-webpic-qc.xhscdn.com.evil.test/202403211200/abcdef0123456789abcdef0123456789/1040g2sg30note105'),
    xhsCard(xhsNoteId('106'), 'https://fe-static.xhscdn.com/formula-static/xhs-pc-web/public/resource/img/logo.png'),
  ];
  const h = createPanelHarness('https://www.xiaohongshu.com/explore', {
    querySelectorAll: selector => selector.includes('/explore/') ? visible : [],
    onGmRequest(request) {
      if (request.url.startsWith('https://ci.xiaohongshu.com/') && request.url.includes('1040g00831note102')) {
        const fail = request.onerror;
        request.onload = () => fail({ error: 'not_found' });
      }
    },
  });
  const button = h.dock.children[1].action.children[0];
  assert.equal(button.textContent, '自动下滑并下载笔记图片');
  assert.equal(h.dock.querySelector('.mi-empty'), null);
  await button.click();
  const zip = await inspectZip(h.saved[0].blob);
  assert.equal(h.saved[0].name, '小红书图片.zip');
  assert.deepEqual(new Set(zip.names), new Set([`xiaohongshu_${goodId}.jpg`, `xiaohongshu_${failId}.jpg`]));
  assert.deepEqual(h.calls.filter(url => url.includes('spectrum')), ['https://ci.xiaohongshu.com/spectrum/1040g2sg30note101']);
  assert.ok(h.calls.includes('https://ci.xiaohongshu.com/1040g00831note102'));
  assert.ok(h.calls.includes('https://ci.xiaohongshu.com/1040g00831note102?imageView2/format/jpeg'));
  assert.deepEqual(h.calls.filter(url => url.includes('sns-img-qc')), ['https://sns-img-qc.xhscdn.com/1040g00831note102']);
  assert.equal(h.calls.filter(url => /avatar|evil\.test|fe-static/.test(url)).length, 0);
  assert.match(button.title, /1 张使用页面图片/);
});

test('Xiaohongshu explore respects the image limit', async () => {
  const ids = ['201', '202', '203', '204'].map(xhsNoteId);
  const visible = ids.map(id => xhsCard(id, `https://ci.xiaohongshu.com/trace${id.slice(-3)}`));
  const h = createPanelHarness('https://www.xiaohongshu.com/explore', {
    querySelectorAll: selector => selector.includes('/explore/') ? visible : [],
  });
  h.dock.querySelector('[data-xhs-max-items]').value = '2';
  await h.dock.querySelector('[data-xhs-image-download]').click();
  const zip = await inspectZip(h.saved[0].blob);
  assert.deepEqual(new Set(zip.names), new Set(ids.slice(0, 2).map(id => `xiaohongshu_${id}.jpg`)));
  assert.equal(h.calls.length, 2);
});

test('Xiaohongshu explore reports an empty feed', async () => {
  const h = createPanelHarness('https://www.xiaohongshu.com/explore', { querySelectorAll: () => [] });
  const button = h.dock.children[1].action.children[0];
  await button.click();
  assert.match(button.textContent, /尚无笔记图片/);
  assert.equal(h.saved.length, 0);
});

test('Xiaohongshu drops notes from the previous feed after navigation', async () => {
  const oldId = xhsNoteId('401');
  const nextId = xhsNoteId('402');
  let visible = [xhsCard(oldId, 'https://ci.xiaohongshu.com/traceold401')];
  const options = { observers: [], querySelectorAll: selector => selector.includes('/explore/') ? visible : [] };
  const h = createPanelHarness('https://www.xiaohongshu.com/explore', options);
  h.location.href = 'https://www.xiaohongshu.com/search_result?keyword=new';
  visible = [xhsCard(nextId, 'https://ci.xiaohongshu.com/tracenew402')];
  options.observers.forEach(observer => observer());
  const button = h.body.children[0].children[1].action.children[0];
  button.parentNode.querySelector('[data-xhs-max-items]').value = '1';
  await button.click();
  assert.deepEqual((await inspectZip(h.saved[0].blob)).names, [`xiaohongshu_${nextId}.jpg`]);
  assert.deepEqual(h.calls, ['https://ci.xiaohongshu.com/tracenew402']);
});

test('Xiaohongshu note page downloads its gallery and skips other notes', async () => {
  const detailId = xhsNoteId('301');
  const otherId = xhsNoteId('302');
  const first = 'https://sns-webpic-qc.xhscdn.com/202403211200/abcdef0123456789abcdef0123456789/1040g2sg30detail1!nc_n_webp_mw_1';
  const second = 'https://sns-img-qc.xhscdn.com/1040g2sg30detail2?imageView2/2/w/540/format/webp';
  const other = xhsCard(otherId, 'https://ci.xiaohongshu.com/1040g2sg30other01');
  const main = (src) => ({ src, currentSrc: src, closest: () => null, getAttribute: () => null });
  const images = [
    main(first),
    main(second),
    other,
    main('https://sns-avatar-qc.xhscdn.com/avatar/1040g2sg30avatar1'),
    main('https://fe-static.xhscdn.com/formula-static/logo.png'),
  ];
  const h = createPanelHarness(`https://www.xiaohongshu.com/explore/${detailId}`, {
    querySelectorAll: selector => selector === 'img' ? images : [],
  });
  const button = h.dock.children[1].action.children[0];
  assert.equal(button.textContent, '下载当前笔记图片');
  assert.equal(h.dock.querySelector('[data-xhs-max-items]'), null);
  await button.click();
  const zip = await inspectZip(h.saved[0].blob);
  assert.equal(h.saved[0].name, `小红书_${detailId}.zip`);
  assert.deepEqual(new Set(zip.names), new Set([`xiaohongshu_${detailId}.jpg`, `xiaohongshu_${detailId}_2.jpg`]));
  assert.deepEqual(h.calls.slice().sort(), [
    'https://ci.xiaohongshu.com/1040g2sg30detail1',
    'https://ci.xiaohongshu.com/1040g2sg30detail2',
  ].sort());
});



function pageImage(src) {
  return {
    src, currentSrc: src,
    closest: () => null,
    getAttribute: name => name === 'src' ? src : '',
  };
}

test('catalog sites upgrade page images and keep adult galleries out of the dock', async () => {
  const visible = [
    pageImage('https://img10.360buyimg.com/n1/s400x400_jfs/t1/1/a.jpg'),
    pageImage('https://img10.360buyimg.com/avatar/a.jpg'),
    pageImage('https://img.yzcdn.cn/upload_files/a.png!100x100.jpg'),
  ];
  const jd = createPanelHarness('https://item.jd.com/1.html', {
    querySelectorAll: selector => selector === 'img' ? visible.slice(0, 2) : [],
  });
  const button = jd.dock.querySelector('[data-page-image-download]');
  assert.equal(button.textContent, '下载当前页图片');
  assert.equal(button.dataset.pageSite, 'jd');
  jd.dock.querySelector('[data-page-max-items]').value = '5';
  await button.click();
  assert.deepEqual(jd.calls, ['https://img10.360buyimg.com/n5/s1440x1440_jfs/t1/1/a.jpg']);
  assert.deepEqual((await inspectZip(jd.saved[0].blob)).names, ['jd_1.jpg']);
  assert.equal(jd.saved[0].name, '京东图片.zip');

  const youzan = createPanelHarness('https://www.youzan.com/v2/goods/1', {
    querySelectorAll: selector => selector === 'img' ? [visible[2]] : [],
  });
  youzan.dock.querySelector('[data-page-max-items]').value = '1';
  await youzan.dock.querySelector('[data-page-image-download]').click();
  assert.deepEqual(youzan.calls, ['https://img.yzcdn.cn/upload_files/a.png']);

  const home = createPanelHarness('https://www.google.com/');
  assert.equal(home.dock.querySelector('[data-page-image-download]'), null);
  assert.ok(home.dock.children[1].action.querySelector('.mi-empty'));
  const search = createPanelHarness('https://www.google.com/search?q=cat&tbm=isch', { querySelectorAll: () => [] });
  assert.equal(search.dock.querySelector('[data-page-image-download]').dataset.pageSite, 'google');
});

test('page images prefer the largest source, Pexels originals, and Bing linked files', async () => {
  const photo = 'https://images.unsplash.com/photo-1';
  const unsplash = pageImage(`${photo}?w=900`);
  unsplash.src = `${photo}?w=3000&q=60`;
  unsplash.getAttribute = name => {
    if (name === 'src') return unsplash.src;
    if (name === 'srcset') return `${photo}?w=100 100w, ${photo}?w=2000 2000w`;
    return '';
  };
  const unsplashPage = createPanelHarness('https://unsplash.com/s/photos/coffee', {
    querySelectorAll: selector => selector === 'img' ? [unsplash] : [],
  });
  unsplashPage.dock.querySelector('[data-page-max-items]').value = '1';
  await unsplashPage.dock.querySelector('[data-page-image-download]').click();
  assert.deepEqual(unsplashPage.calls, [`${photo}?w=3000&q=60`]);

  const pexels = pageImage('https://images.pexels.com/photos/1/a.jpeg?auto=compress&w=500');
  pexels.currentSrc = 'https://images.pexels.com/photos/1/a.jpeg?auto=compress&w=1200';
  pexels.getAttribute = name => name === 'srcset'
    ? 'https://images.pexels.com/photos/1/a.jpeg?cs=tinysrgb&dpr=1&w=1600 1600w'
    : name === 'src' ? pexels.src : '';
  const pexelsPage = createPanelHarness('https://www.pexels.com/search/coffee/', {
    querySelectorAll: selector => selector === 'img' ? [pexels] : [],
  });
  pexelsPage.dock.querySelector('[data-page-max-items]').value = '1';
  await pexelsPage.dock.querySelector('[data-page-image-download]').click();
  assert.deepEqual(pexelsPage.calls, ['https://images.pexels.com/photos/1/a.jpeg']);

  const thumb = 'https://tse1-mm.cn.bing.net/th/id/OIP.coffee?w=180&h=180';
  const bing = pageImage(thumb);
  bing.closest = selector => selector === 'a' ? { getAttribute: name => name === 'm' ? '{"murl":"https://images.example.com/full.jpg"}' : null } : null;
  const bingPage = createPanelHarness('https://www.bing.com/images/search?q=coffee', {
    querySelectorAll: selector => selector === 'img' ? [bing] : [],
    onGmRequest(request) {
      if (request.url === 'https://images.example.com/full.jpg') {
        const fail = request.onerror;
        request.onload = () => fail({ error: 'not_whitelisted' });
      }
    },
  });
  bingPage.dock.querySelector('[data-page-max-items]').value = '1';
  await bingPage.dock.querySelector('[data-page-image-download]').click();
  assert.deepEqual(bingPage.calls, ['https://images.example.com/full.jpg', thumb]);
  assert.deepEqual((await inspectZip(bingPage.saved[0].blob)).names, ['bing_1.jpg']);
  assert.match(bingPage.dock.querySelector('[data-page-image-download]').title, /使用页面图片/);
});

test('JD, Suning, and Baidu images use the larger file found on the live page', async () => {
  const product = pageImage('https://img10.360buyimg.com/n2/s300x300_jfs/t1/1/a.jpg.avif');
  const chrome = pageImage('https://img11.360buyimg.com/img/jfs/t1/1/icon.png');
  const jd = createPanelHarness('https://item.jd.com/100012043978.html', {
    querySelectorAll: selector => selector === 'img' ? [chrome, product] : [],
  });
  jd.dock.querySelector('[data-page-max-items]').value = '5';
  await jd.dock.querySelector('[data-page-image-download]').click();
  assert.deepEqual(jd.calls, ['https://img10.360buyimg.com/n5/s1440x1440_jfs/t1/1/a.jpg']);

  const logo = pageImage('https://res.suning.cn/project/cmsWeb/suning/public/base/images/logo/snlogo.png');
  const goods = pageImage('https://imgservice2.suning.cn/uimg1/b2c/image/abc.jpg_400w_400h_4e');
  const suning = createPanelHarness('https://search.suning.com/coffee/', {
    querySelectorAll: selector => selector === 'img' ? [logo, goods] : [],
  });
  suning.dock.querySelector('[data-page-max-items]').value = '5';
  await suning.dock.querySelector('[data-page-image-download]').click();
  assert.deepEqual(suning.calls, ['https://imgservice2.suning.cn/uimg1/b2c/image/abc.jpg']);

  const thumb = 'https://img1.baidu.com/it/u=1&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=500';
  const baidu = pageImage(thumb);
  baidu.getAttribute = name => name === 'data-objurl' ? 'https://wx3.sinaimg.cn/mw690/full.jpg' : name === 'src' ? thumb : '';
  const baiduPage = createPanelHarness('https://image.baidu.com/search/index?tn=baiduimage&word=coffee', {
    querySelectorAll: selector => selector === 'img' ? [baidu] : [],
  });
  baiduPage.dock.querySelector('[data-page-max-items]').value = '1';
  await baiduPage.dock.querySelector('[data-page-image-download]').click();
  assert.deepEqual(baiduPage.calls, ['https://wx3.sinaimg.cn/mw690/full.jpg']);
});

test('Amazon search auto-paginates, respects maxPages limit, and toggles Sponsored filtering', async () => {
  const page1 = [makeAmazonSearchCard('B000000001', '101'), makeAmazonSearchCard('B000000002', '102', 'Sponsored')];
  const page2 = [makeAmazonSearchCard('B000000001', '101'), makeAmazonSearchCard('B000000003', '103', 'Gesponsert', 'AdHolder')];
  const page3 = [makeAmazonSearchCard('B000000004', '104'), makeAmazonSearchCard('B000000005', '105', 'スポンサー')];
  const fetched = [];
  const nextPage = p => ({ getAttribute: () => p < 3 ? `/s?k=art&page=${p + 1}` : null });
  const makeHarness = () => createPanelHarness('https://www.amazon.com/s?k=art', {
    onFetch: url => fetched.push(url),
    querySelector: selector => selector.startsWith('a.s-pagination-next') ? nextPage(1) : null,
    querySelectorAll: selector => selector.includes('s-search-result') ? page1 : [],
    parsedPages: {
      2: { querySelectorAll: () => page2, querySelector: selector => selector.startsWith('a.s-pagination-next') ? nextPage(2) : null },
      3: { querySelectorAll: () => page3, querySelector: () => null },
    },
  });

  // 1) Full auto-pagination across all 3 pages (skipAds defaults false on search)
  const full = makeHarness();
  const fullPanel = full.dock.children[1].action;
  const fullBtn = fullPanel.querySelector('[data-amazon-image-download]');
  await fullBtn.click();
  assert.equal(full.saved.length, 1);
  assert.equal(full.saved[0].name, '搜索结果.zip');
  assert.equal((await inspectZip(full.saved[0].blob)).names.length, 5);
  assert.match(fullBtn.title, /共扫描 3 页/);

  // 2) Respect maxPages = 2
  fetched.length = 0;
  const capped = makeHarness();
  const cappedPanel = capped.dock.children[1].action;
  cappedPanel.querySelector('[data-amazon-max-pages]').value = '2';
  const cappedBtn = cappedPanel.querySelector('[data-amazon-image-download]');
  await cappedBtn.click();
  assert.equal(fetched.length, 1);
  assert.equal((await inspectZip(capped.saved[0].blob)).names.length, 3);
  assert.match(cappedBtn.title, /共扫描 2 页/);

  // 3) Toggle skipAds on search (excludes Sponsored, Gesponsert/AdHolder, and Japanese スポンサー)
  const filtered = makeHarness();
  const filteredPanel = filtered.dock.children[1].action;
  const skipCheckbox = filteredPanel.querySelector('[data-amazon-skip-ads]');
  skipCheckbox.checked = true;
  await skipCheckbox.trigger('change');
  assert.equal(filtered.storage.get('mi-amazon-search-skip-ads'), '1');
  const filteredBtn = filteredPanel.querySelector('[data-amazon-image-download]');
  await filteredBtn.click();
  const zipInfo = await inspectZip(filtered.saved[0].blob);
  assert.deepEqual(zipInfo.names.sort(), ['amazon_B000000001.jpg', 'amazon_B000000004.jpg']);
  assert.match(filteredBtn.title, /跳过 3 个广告/);
});

test('Amazon supports global domains and language-prefixed paths', async () => {
  const jpCards1 = [makeAmazonSearchCard('B0JP000001', 'jp1')];
  const jpCards2 = [makeAmazonSearchCard('B0JP000002', 'jp2')];
  const jp = createPanelHarness('https://www.amazon.co.jp/-/en/s?k=tea', {
    querySelector: selector => selector.startsWith('a.s-pagination-next') ? { getAttribute: () => '/-/en/s?k=tea&page=2' } : null,
    querySelectorAll: selector => selector.includes('s-search-result') ? jpCards1 : [],
    parsedPages: {
      2: { querySelectorAll: () => jpCards2, querySelector: () => null },
    },
  });
  await jp.dock.children[1].action.querySelector('[data-amazon-image-download]').click();
  assert.deepEqual((await inspectZip(jp.saved[0].blob)).names.sort(), ['amazon_B0JP000001.jpg', 'amazon_B0JP000002.jpg']);

  const deCards = [makeAmazonSearchCard('B0DE000001', 'de1'), makeAmazonSearchCard('B0DE000002', 'de2', 'Gesponsert')];
  const de = createPanelHarness('https://www.amazon.de/s?me=SELLERDE1', {
    querySelectorAll: selector => selector === '#searchDropdownBox option' ? [{ value: 'me=SELLERDE1', textContent: 'DE Shop' }] : [],
    parsedPages: {
      1: { querySelectorAll: () => deCards, querySelector: () => null },
    },
  });
  await de.dock.children[1].action.querySelector('[data-amazon-image-download]').click();
  assert.equal(de.saved[0].name, 'DE Shop_20261111_193000.zip');
  assert.deepEqual((await inspectZip(de.saved[0].blob)).names, ['amazon_B0DE000001.jpg']);
});

test('Amazon product detail page downloads gallery high-res images and opens seller storefront', async () => {
  const mainImg = {
    getAttribute: name => {
      if (name === 'data-a-dynamic-image') return JSON.stringify({
        'https://m.media-amazon.com/images/I/main._AC_SX425_.jpg': [425, 425],
        'https://m.media-amazon.com/images/I/main._AC_SL1500_.jpg': [1500, 1500],
      });
      return null;
    },
  };
  const gallery1 = { getAttribute: name => name === 'src' ? 'https://m.media-amazon.com/images/I/main._AC_US40_.jpg' : null };
  const gallery2 = { getAttribute: name => name === 'src' ? 'https://m.media-amazon.com/images/I/alt2._AC_US40_.jpg' : null };
  const videoOverlay = { getAttribute: name => name === 'src' ? 'https://m.media-amazon.com/images/G/01/vap/video/airy2/prod/14/play-button.png' : null };
  const sellerAnchor = { href: 'https://www.amazon.com/sp?seller=SELLER99', textContent: 'Prime Maker' };

  const h = createPanelHarness('https://www.amazon.com/dp/B000000001', {
    querySelector: selector => {
      if (selector.includes('#landingImage')) return mainImg;
      if (selector === '#productTitle') return { textContent: 'Test Gadget' };
      if (selector.includes('#sellerProfileTriggerId')) return sellerAnchor;
      return null;
    },
    querySelectorAll: selector => selector.includes('#altImages') ? [gallery1, gallery2, videoOverlay] : [],
  });

  const action = h.dock.children[1].action;
  await action.querySelector('[data-amazon-image-download]').click();
  assert.equal(h.saved[0].name, 'Test Gadget.zip');
  const zip = await inspectZip(h.saved[0].blob);
  assert.deepEqual(zip.names, ['amazon_B000000001.jpg', 'amazon_B000000001_2.jpg']);
  assert.deepEqual(zip.contents, [
    'image:https://m.media-amazon.com/images/I/main.jpg',
    'image:https://m.media-amazon.com/images/I/alt2.jpg',
  ]);

  await action.querySelector('[data-amazon-open-store]').click();
  assert.equal(h.location.href, 'https://www.amazon.com/s?me=SELLER99');
  assert.equal(h.storage.get('amazon-seller-name:SELLER99'), 'Prime Maker');
});

test('Amazon seller profile (/sp) downloads all seller pages and links to seller storefront', async () => {
  const storeCards = [makeAmazonSearchCard('B0SP000001', 'sp1'), makeAmazonSearchCard('B0SP000002', 'sp2')];
  const h = createPanelHarness('https://www.amazon.com/sp?seller=SELLER77', {
    querySelector: selector => selector.includes('#seller-name') ? { textContent: 'Direct Seller' } : null,
    parsedPages: {
      1: { querySelectorAll: () => storeCards, querySelector: () => null },
    },
  });

  const action = h.dock.children[1].action;
  const viewLink = action.querySelector('[data-amazon-view-store]');
  assert.equal(viewLink.href, 'https://www.amazon.com/s?me=SELLER77');
  await action.querySelector('[data-amazon-image-download]').click();
  assert.equal(h.saved[0].name, 'Direct Seller_20261111_193000.zip');
  assert.deepEqual((await inspectZip(h.saved[0].blob)).names, ['amazon_B0SP000001.jpg', 'amazon_B0SP000002.jpg']);
});

test('Amazon Best Sellers pages attach seller entry icons, scroll, and paginate', async () => {
  const mkBsCard = (asin, imgId, mode) => {
    const img = { closest: () => null, getAttribute: name => name === 'src' ? `https://images-na.ssl-images-amazon.com/images/I/${imgId}._AC_UL600_SR600,400_.jpg` : null };
    const card = {
      dataset: mode === 'dataset' ? { asin } : {},
      id: mode === 'faceout' ? asin : '',
      style: {},
      appended: [],
      append(node) { this.appended.push(node); },
      getAttribute: name => name === 'data-p13n-asin-metadata' && mode === 'meta' ? JSON.stringify({ asin }) : null,
      querySelector: selector => {
        if (selector.includes('[data-amazon-seller-link]')) return card.appended[0] || null;
        if (selector.includes('img')) return img;
        if (selector.includes('a[href*="/dp/"]')) return mode === 'href' ? { getAttribute: () => `/Some-Title/dp/${asin}/ref=zg` } : null;
        return null;
      },
    };
    return card;
  };
  const bsPage1 = [mkBsCard('B0BS000001', 'bs1', 'meta'), mkBsCard('B0BS000002', 'bs2', 'faceout')];
  const bsPage2 = [mkBsCard('B0BS000002', 'bs2', 'dataset'), mkBsCard('B0BS000003', 'bs3', 'href')];
  let scrolled = 0;
  const h = createPanelHarness('https://www.amazon.com/gp/bestsellers/electronics', {
    scrollHeight: 2400,
    scrollTo: ({ top }, win) => { scrolled++; win.scrollY = top; },
    querySelector: selector => {
      if (selector.includes('#zg_banner_text')) return { textContent: 'Best Sellers in Electronics' };
      if (selector.includes('ul.a-pagination')) return { getAttribute: () => '/gp/bestsellers/electronics/ref=zg_bs_pg_2?ie=UTF8&pg=2' };
      return null;
    },
    querySelectorAll: selector => selector.includes('#gridItemRoot') ? bsPage1 : [],
    parsedPages: {
      2: { querySelectorAll: () => bsPage2, querySelector: () => null },
    },
  });

  assert.equal(bsPage1[0].appended[0].href, 'https://www.amazon.com/dp/B0BS000001?amazon_open_seller=1');
  assert.equal(bsPage1[1].appended[0].href, 'https://www.amazon.com/dp/B0BS000002?amazon_open_seller=1');

  await h.dock.children[1].action.querySelector('[data-amazon-image-download]').click();
  assert.ok(scrolled > 0);
  assert.equal(h.saved[0].name, 'Best Sellers in Electronics.zip');
  const zip = await inspectZip(h.saved[0].blob);
  assert.deepEqual(zip.names.sort(), ['amazon_B0BS000001.jpg', 'amazon_B0BS000002.jpg', 'amazon_B0BS000003.jpg']);
});

function makeOzonCard(id, extraText = '') {
  const image = { getAttribute: name => name === 'srcset' ? `https://ir-20.ozone.ru/s3/multimedia-1-x/wc1000/${id}.jpg 2x` : null };
  const anchor = { href: `/product/example-${id}/`, querySelector: () => image };
  return {
    textContent: extraText,
    querySelector: selector => selector.startsWith('a[') ? anchor : null,
    append() {},
    getBoundingClientRect: () => ({ top: 0, bottom: 100 }),
  };
}

test('Ozon listing auto-scrolls virtualized sections, limits items, skips ads, and supports regional brands', async () => {
  const cards = [
    makeOzonCard('201'),
    makeOzonCard('202', 'Реклама'),
    makeOzonCard('203'),
    makeOzonCard('204'),
    makeOzonCard('205'),
  ];
  let section = 0;
  const pager = {
    querySelectorAll: () => cards.slice(section * 2, section * 2 + 2),
    scrollIntoView() {},
    getBoundingClientRect: () => ({ bottom: section === 2 ? 700 : 1600 }),
    lastElementChild: { querySelector: () => ({}), scrollIntoView() {} },
  };
  const h = createPanelHarness('https://ozon.kz/brand/nike-100/', {
    scrollTo: ({ top }, win) => { win.scrollY = top; if (top > 0) section = Math.min(section + 1, 2); },
    querySelector: selector => {
      if (selector.includes('#contentScrollPaginator')) return pager;
      if (selector === 'h1') return { textContent: 'Nike Brand' };
      return null;
    },
  });

  const action = h.dock.children[1].action;
  action.querySelector('[data-ozon-max-items]').value = '3';
  const skip = action.querySelector('[data-ozon-skip-ads]');
  skip.checked = true;
  await skip.trigger('change');
  assert.equal(h.storage.get('mi-ozon-skip-ads'), '1');

  const btn = action.querySelector('[data-ozon-image-download]');
  await btn.click();
  assert.equal(h.saved[0].name, 'Nike Brand.zip');
  const zip = await inspectZip(h.saved[0].blob);
  assert.deepEqual(zip.names, ['ozon_201.jpg', 'ozon_203.jpg', 'ozon_204.jpg']);
  assert.match(btn.title, /跳过 1 个推广商品/);

  // Filtered seller store is allowed to download without throwing
  const sellerPager = {
    querySelectorAll: () => [makeOzonCard('301')],
    scrollIntoView() {},
    getBoundingClientRect: () => ({ bottom: 700 }),
    lastElementChild: { querySelector: () => ({}), scrollIntoView() {} },
  };
  const filtered = createPanelHarness('https://www.ozon.ru/seller/shop1/?currency_price=100;500', {
    querySelector: selector => {
      if (selector.includes('sellerTransparency')) return { innerText: 'Filtered Ozon\n商店' };
      if (selector.includes('#contentScrollPaginator')) return sellerPager;
      return null;
    },
  });
  const fBtn = filtered.dock.children[1].action.querySelector('[data-ozon-image-download]');
  await fBtn.click();
  assert.equal((await inspectZip(filtered.saved[0].blob)).names.length, 1);
  assert.match(fBtn.title, /当前为店铺筛选结果/);
});

test('Ozon product detail page downloads gallery images and opens seller storefront', async () => {
  const imgs = [
    { getAttribute: name => name === 'src' ? 'https://ir-20.ozone.ru/s3/multimedia-1-x/wc1000/p1.jpg' : null },
    { getAttribute: name => name === 'src' ? 'https://ir-20.ozone.ru/s3/multimedia-1-x/wc100/p1.jpg' : null },
    { getAttribute: name => name === 'src' ? 'https://ir-20.ozone.ru/s3/multimedia-1-x/wc1000/p2.jpg' : null },
  ];
  const h = createPanelHarness('https://www.ozon.ru/product/example-101/', {
    querySelector: selector => {
      if (selector === 'h1') return { textContent: 'Ozon Toy' };
      if (selector.includes('/seller/')) return { href: 'https://www.ozon.ru/seller/shop1/?at=1' };
      return null;
    },
    querySelectorAll: selector => selector.includes('webGallery') ? imgs : [],
  });
  const action = h.dock.children[1].action;
  await action.querySelector('[data-ozon-image-download]').click();
  assert.equal(h.saved[0].name, 'Ozon Toy.zip');
  const zip = await inspectZip(h.saved[0].blob);
  assert.deepEqual(zip.names, ['ozon_101.jpg', 'ozon_101_2.jpg']);
  assert.deepEqual(zip.contents, [
    'image:https://ir-20.ozone.ru/s3/multimedia-1-x/p1.jpg',
    'image:https://ir-20.ozone.ru/s3/multimedia-1-x/p2.jpg',
  ]);
  await action.querySelector('[data-ozon-open-store]').click();
  assert.equal(h.location.href, 'https://www.ozon.ru/seller/shop1/');
});

test('Wildberries listing scrolls lazy loader, paginates across SPA pages, skips ads, and allows filtered stores', async () => {
  const mkWbCard = (id, text = '') => ({
    dataset: { nmId: id },
    textContent: text,
    querySelector: () => ({
      closest: () => null,
      getAttribute: name => name === 'data-src-pb' ? `https://basket-21.wbbasket.ru/vol1/part1/${id}/images/c516x688/1.webp` : null,
    }),
  });
  let page = 1;
  let loaderActive = true;
  const page1Initial = [mkWbCard('101'), mkWbCard('102', 'Реклама')];
  const page1More = [mkWbCard('103')];
  const page2Cards = [mkWbCard('201'), mkWbCard('202')];
  const page3Cards = [mkWbCard('301')];
  let currentCards = [...page1Initial];
  const observers = [];
  let locRef;
  const loader = {
    getBoundingClientRect: () => ({ top: 1000 }),
    scrollIntoView() {
      currentCards.push(...page1More);
      loaderActive = false;
    },
  };
  const nextBtn = {
    click() {
      page++;
      locRef.href = `https://www.wildberries.by/brands/nike?page=${page}`;
      for (const fn of observers) fn();
      currentCards = page === 2 ? [...page2Cards] : [...page3Cards];
    },
  };
  const h = createPanelHarness('https://www.wildberries.by/brands/nike', {
    observers,
    querySelector: selector => {
      if (selector.includes('lazyBlockLoader')) return loaderActive ? loader : null;
      if (selector.includes('pagination-next')) return page < 3 ? nextBtn : null;
      if (selector === 'h1') return { textContent: 'Nike WB' };
      return null;
    },
    querySelectorAll: selector => selector.includes('product-card') ? currentCards : [],
  });
  locRef = h.location;

  const action = h.dock.children[1].action;
  action.querySelector('[data-wb-max-pages]').value = '2';
  const skip = action.querySelector('[data-wb-skip-ads]');
  skip.checked = true;
  await skip.trigger('change');
  assert.equal(h.storage.get('mi-wb-skip-ads'), '1');

  const btn = action.querySelector('[data-wb-image-download]');
  await btn.click();
  assert.equal(page, 2);
  assert.equal(h.saved[0].name, 'Nike WB.zip');
  const zip = await inspectZip(h.saved[0].blob);
  assert.deepEqual(zip.names.sort(), ['wb_101.webp', 'wb_103.webp', 'wb_201.webp', 'wb_202.webp']);
  assert.match(btn.title, /共扫描 2 页/);
  assert.match(btn.title, /跳过 1 个推广商品/);

  // Filtered seller store is allowed to download without throwing
  const filtered = createPanelHarness('https://www.wildberries.ru/seller/42?sort=popular&fbrand=1', {
    querySelector: selector => selector.includes('feedbacks') ? { parentElement: { parentElement: { querySelector: () => ({ textContent: 'WB Shop' }) } } } : null,
    querySelectorAll: selector => selector.includes('product-card') ? [mkWbCard('401')] : [],
  });
  const fBtn = filtered.dock.children[1].action.querySelector('[data-wb-image-download]');
  await fBtn.click();
  assert.equal((await inspectZip(filtered.saved[0].blob)).names.length, 1);
  assert.match(fBtn.title, /当前为店铺筛选结果/);
});

test('Wildberries product detail page downloads all gallery slides and opens seller storefront', async () => {
  const slides = [
    { getAttribute: name => name === 'src' ? 'https://basket-21.wbbasket.ru/vol1/part1/101/images/c516x688/1.webp' : null },
    { getAttribute: name => name === 'src' ? 'https://basket-21.wbbasket.ru/vol1/part1/101/images/c516x688/2.webp' : null },
  ];
  const h = createPanelHarness('https://www.wildberries.ru/catalog/101/detail.aspx', {
    querySelector: selector => {
      if (selector === 'h1') return { textContent: 'WB Item' };
      if (selector.includes('seller')) return { href: 'https://www.wildberries.ru/seller/42' };
      return null;
    },
    querySelectorAll: selector => selector.includes('.product-page') ? slides : [],
  });
  const action = h.dock.children[1].action;
  await action.querySelector('[data-wb-image-download]').click();
  assert.equal(h.saved[0].name, 'WB Item.zip');
  const zip = await inspectZip(h.saved[0].blob);
  assert.deepEqual(zip.names, ['wb_101.webp', 'wb_101_2.webp']);
  assert.deepEqual(zip.contents, [
    'image:https://basket-21.wbbasket.ru/vol1/part1/101/images/big/1.webp',
    'image:https://basket-21.wbbasket.ru/vol1/part1/101/images/big/2.webp',
  ]);
  await action.querySelector('[data-wb-open-store]').click();
  assert.equal(h.location.href, 'https://www.wildberries.ru/seller/42');
});

test('Temu supports mid-download stop, search load-more with cap, raw URL fallback, and product detail pages', async () => {
  // 1) Search load-more + maxItems + fallback to raw imageView2 URL
  const searchImgs = [
    { dataset: {}, currentSrc: 'https://img.kwcdn.com/product/t1.jpg?imageView2/2/w/400', closest: () => null },
    { dataset: {}, currentSrc: 'https://img.kwcdn.com/product/t2.jpg', closest: () => null },
    { dataset: {}, currentSrc: 'https://img.kwcdn.com/product/t3.jpg', closest: () => null },
  ];
  const moreBatch = [
    { dataset: {}, currentSrc: 'https://img.kwcdn.com/product/t4.jpg', closest: () => null },
    { dataset: {}, currentSrc: 'https://img.kwcdn.com/product/t5.jpg', closest: () => null },
    { dataset: {}, currentSrc: 'https://img.kwcdn.com/product/t6.jpg', closest: () => null },
  ];
  let moreAvailable = true;
  const moreBtn = {
    textContent: '查看更多',
    click() { searchImgs.push(...moreBatch); moreAvailable = false; },
  };
  const searchH = createPanelHarness('https://www.temu.com/search_result.html', {
    failUrl: 'https://img.kwcdn.com/product/t1.jpg',
    querySelectorAll: selector => {
      if (selector === 'img[data-js-main-img="true"]') return searchImgs;
      if (selector === '[role="button"]') return moreAvailable ? [moreBtn] : [];
      return [];
    },
  });
  const searchAction = searchH.dock.children[1].action;
  searchAction.querySelector('[data-temu-max-items]').value = '5';
  const searchBtn = searchAction.querySelector('[data-temu-image-download]');
  await searchBtn.click();
  const sZip = await inspectZip(searchH.saved[0].blob);
  assert.equal(sZip.names.length, 5);
  assert.ok(sZip.contents.includes('image:https://img.kwcdn.com/product/t1.jpg?imageView2/2/w/400'));
  assert.match(searchBtn.title, /1 张使用页面图片/);

  // 2) Mid-download stop on Temu store
  const storeImgs = Array.from({ length: 9 }, (_, i) => ({
    dataset: {}, currentSrc: `https://img.kwcdn.com/product/s${i}.jpg`, closest: () => null,
  }));
  const root = {
    children: [{}, {}],
    firstElementChild: { innerText: '9 商品', querySelector: selector => selector === '[role="button"]' ? {} : null },
    querySelector: selector => selector.startsWith('.js-goods-list img') ? storeImgs[0] : null,
    querySelectorAll: () => storeImgs,
  };
  let stopBtn;
  const stopH = createPanelHarness('https://www.temu.com/mall.html', {
    onGmRequest: (_opts, idx) => { if (idx === 1) stopBtn.click(); },
    querySelector: selector => selector === 'h1' ? { textContent: 'Temu Store' } : null,
    querySelectorAll: selector => selector === '.mainContent' ? [root] : [],
  });
  stopBtn = stopH.dock.children[1].action.querySelector('[data-temu-image-download]');
  await stopBtn.click();
  assert.equal(stopH.calls.length, 4);
  assert.match(stopBtn.textContent, /已停止，打包 4 张/);
  assert.equal((await inspectZip(stopH.saved[0].blob)).names.length, 4);

  // 3) Product detail page gallery + store entry
  const detailImgs = [
    { dataset: {}, currentSrc: 'https://img.kwcdn.com/product/d1.jpg?imageView2/2/w/800', getBoundingClientRect: () => ({ width: 500 }) },
    { dataset: {}, currentSrc: 'https://img.kwcdn.com/product/d2.jpg', getBoundingClientRect: () => ({ width: 500 }) },
    { dataset: {}, currentSrc: 'https://img.kwcdn.com/product/tiny.jpg', getBoundingClientRect: () => ({ width: 24 }) },
  ];
  let storeClicked = false;
  const storeAnchor = {
    href: 'https://www.temu.com/mall.html?mall_id=7',
    '__reactProps$1': { onClick() { storeClicked = true; } },
    click() { this['__reactProps$1'].onClick(); },
  };
  const detailH = createPanelHarness('https://www.temu.com/item-g-101.html', {
    querySelector: selector => selector === 'h1' ? { textContent: 'Temu Dress' } : null,
    querySelectorAll: selector => selector.includes('mall.html') ? [storeAnchor] : selector.includes('img') ? detailImgs : [],
  });
  const detailAction = detailH.dock.children[1].action;
  await detailAction.querySelector('[data-temu-image-download]').click();
  assert.equal(detailH.saved[0].name, 'Temu Dress.zip');
  const dZip = await inspectZip(detailH.saved[0].blob);
  assert.deepEqual(dZip.names, ['temu_101.jpg', 'temu_101_2.jpg']);
  assert.deepEqual(dZip.contents, [
    'image:https://img.kwcdn.com/product/d1.jpg',
    'image:https://img.kwcdn.com/product/d2.jpg',
  ]);
  await detailAction.querySelector('[data-temu-open-store]').click();
  assert.equal(storeClicked, true);
});

test('Temu keeps loading after a security check, including a verification-page detour', async () => {
  const image = src => ({ dataset: {}, currentSrc: src, closest: () => null });
  const mall = 'https://www.temu.com/mall.html?mall_id=16802638027';

  const modalImgs = [image('https://img.kwcdn.com/product/m0.jpg'), image('https://img.kwcdn.com/product/m1.jpg')];
  let modalChallenge = true;
  let modalHeld = true;
  const modalMore = {
    textContent: '查看更多',
    click() {
      if (modalHeld) return;
      modalImgs.push(image('https://img.kwcdn.com/product/m2.jpg'), image('https://img.kwcdn.com/product/m3.jpg'));
      modalHeld = true;
    },
  };
  const modalRoot = {
    children: [{}, {}],
    firstElementChild: {
      innerText: '4 商品',
      querySelector: selector => selector === '[role="button"]' ? {} : null,
    },
    querySelector(selector) {
      if (String(selector).startsWith('.js-goods-list img')) return modalImgs[0];
      if (String(selector).includes('[role="button"]')) return modalImgs.length >= 4 ? null : modalMore;
      return null;
    },
    querySelectorAll: selector => selector === 'img[data-js-main-img="true"]' ? modalImgs : [],
  };
  const modalH = createPanelHarness(mall, {
    querySelector: selector => selector === 'h1' ? { textContent: 'Modal Shop' } : null,
    querySelectorAll(selector) {
      if (selector === '.mainContent') return [modalRoot];
      if (selector.includes('dialog') || selector.includes('heading')) {
        return modalChallenge ? [{ textContent: 'Security Verification' }] : [];
      }
      return [];
    },
  });
  const modalBtn = modalH.dock.children[1].action.querySelector('[data-temu-image-download]');
  const modalJob = modalBtn.click();
  let seen = '';
  for (let i = 0; i < 40; i++) {
    seen = modalBtn.textContent;
    if (/安全验证/.test(seen)) break;
    await new Promise(resolve => setTimeout(resolve, 5));
  }
  modalChallenge = false;
  modalHeld = false;
  await modalJob;
  assert.match(seen, /请完成安全验证，通过后自动继续/);
  assert.deepEqual((await inspectZip(modalH.saved[0].blob)).names.sort(), ['temu_m0.jpg', 'temu_m1.jpg', 'temu_m2.jpg', 'temu_m3.jpg']);

  const imgs = [image('https://img.kwcdn.com/product/c0.jpg'), image('https://img.kwcdn.com/product/c1.jpg')];
  let clicks = 0;
  const more = {
    textContent: '查看更多',
    click() {
      clicks += 1;
      if (clicks === 1) imgs.push(image('https://img.kwcdn.com/product/c2.jpg'));
      else if (clicks === 2) {
        navH.location.href = 'https://www.temu.com/bgn_verification.html?verifyCode=1';
        options.observers.forEach(fn => fn());
      } else imgs.push(image('https://img.kwcdn.com/product/c3.jpg'));
    },
  };
  const root = {
    children: [{}, {}],
    firstElementChild: {
      innerText: '4 商品',
      querySelector: selector => selector === '[role="button"]' ? {} : null,
    },
    querySelector(selector) {
      if (String(selector).startsWith('.js-goods-list img')) return imgs[0];
      if (String(selector).includes('[role="button"]')) return imgs.length >= 4 ? null : more;
      return null;
    },
    querySelectorAll: selector => selector === 'img[data-js-main-img="true"]' ? imgs : [],
  };
  const options = {
    observers: [],
    querySelector: selector => selector === 'h1' ? { textContent: 'Route Shop' } : null,
    querySelectorAll: selector => selector === '.mainContent' ? [root] : [],
  };
  const navH = createPanelHarness(mall, options);
  const navBtn = navH.body.children[0].children[1].action.querySelector('[data-temu-image-download]');
  await navBtn.click();
  const paused = navH.body.children[0].querySelector('.mi-empty');
  assert.equal(paused.textContent, '请完成安全验证。通过后会回到列表并自动继续加载、下载。');
  const saved = JSON.parse(navH.storage.get('temu-image-resume'));
  assert.equal(saved.key, 'mall:16802638027');
  assert.equal(saved.items.length, 3);

  navH.location.href = mall;
  options.observers.forEach(fn => fn());
  for (let i = 0; i < 50 && !navH.saved.length; i++) await new Promise(resolve => setTimeout(resolve, 10));
  assert.equal(navH.saved.length, 1);
  assert.deepEqual((await inspectZip(navH.saved[0].blob)).names.sort(), ['temu_c0.jpg', 'temu_c1.jpg', 'temu_c2.jpg', 'temu_c3.jpg']);
  assert.equal(navH.storage.has('temu-image-resume'), false);
});

test('Temu continues after the visible slider is solved even if a hidden verification frame remains', async () => {
  const image = src => ({ dataset: {}, currentSrc: src, closest: () => null });
  const imgs = [image('https://img.kwcdn.com/product/s0.jpg'), image('https://img.kwcdn.com/product/s1.jpg')];
  let showSlider = true;
  const slider = {
    textContent: '滑动即可完成拼图',
    getAttribute: () => null,
    getBoundingClientRect: () => ({ width: 280, height: 40 }),
  };
  const hiddenFrame = {
    style: { display: 'none' },
    getAttribute: name => name === 'src' ? '/bgn_verification.html?from=mall' : null,
    getBoundingClientRect: () => ({ width: 0, height: 0 }),
  };
  const more = {
    textContent: '查看更多',
    click() {
      if (showSlider) return;
      imgs.push(image('https://img.kwcdn.com/product/s2.jpg'), image('https://img.kwcdn.com/product/s3.jpg'));
    },
  };
  const root = {
    children: [{}, {}],
    firstElementChild: {
      querySelector: selector => selector === '[role="button"]' ? {} : null,
    },
    querySelector(selector) {
      if (String(selector).startsWith('.js-goods-list img')) return imgs[0];
      if (String(selector).includes('[role="button"]')) return imgs.length >= 4 ? null : more;
      return null;
    },
    querySelectorAll: selector => selector === 'img[data-js-main-img="true"]' ? imgs : [],
  };
  const h = createPanelHarness('https://www.temu.com/mall.html?mall_id=16802638027', {
    querySelector: selector => selector === 'h1' ? { textContent: 'Slider Shop' } : null,
    querySelectorAll(selector) {
      if (selector === '.mainContent') return [root];
      if (selector === 'iframe') return [hiddenFrame];
      if (String(selector).includes('dialog') || String(selector).includes('heading')) return showSlider ? [slider] : [];
      return [];
    },
  });
  const button = h.dock.children[1].action.querySelector('[data-temu-image-download]');
  const job = button.click();
  let seen = '';
  for (let i = 0; i < 50; i++) {
    seen = button.textContent;
    if (/安全验证/.test(seen)) break;
    await new Promise(resolve => setTimeout(resolve, 5));
  }
  assert.match(seen, /请完成安全验证，通过后自动继续/);
  showSlider = false;
  const finished = await Promise.race([
    job.then(() => 'done'),
    new Promise(resolve => setTimeout(() => resolve('timeout'), 3000)),
  ]);
  assert.equal(finished, 'done');
  assert.deepEqual((await inspectZip(h.saved[0].blob)).names.sort(), ['temu_s0.jpg', 'temu_s1.jpg', 'temu_s2.jpg', 'temu_s3.jpg']);
});

test('Temu resumes loading when the list paints after the verification page returns', async () => {
  const image = src => ({ dataset: {}, currentSrc: src, closest: () => null });
  const mall = 'https://www.temu.com/mall.html?mall_id=16802638027';
  const imgs = [image('https://img.kwcdn.com/product/r0.jpg'), image('https://img.kwcdn.com/product/r1.jpg')];
  let ready = true;
  let clicks = 0;
  const more = {
    textContent: '查看更多',
    click() {
      if (!ready) return;
      clicks += 1;
      if (clicks === 1) imgs.push(image('https://img.kwcdn.com/product/r2.jpg'));
      else if (clicks === 2) {
        h.location.href = 'https://www.temu.com/bgn_verification.html?verifyCode=1';
        options.observers.forEach(fn => fn());
      } else imgs.push(image('https://img.kwcdn.com/product/r3.jpg'));
    },
  };
  const root = {
    children: [{}, {}],
    firstElementChild: {
      querySelector: selector => selector === '[role="button"]' ? {} : null,
    },
    querySelector(selector) {
      if (!ready) return null;
      if (String(selector).startsWith('.js-goods-list img')) return imgs[0];
      if (String(selector).includes('[role="button"]')) return imgs.length >= 4 ? null : more;
      return null;
    },
    querySelectorAll: selector => !ready || selector !== 'img[data-js-main-img="true"]' ? [] : imgs,
  };
  const options = {
    observers: [],
    querySelector: selector => selector === 'h1' ? { textContent: 'Return Shop' } : null,
    querySelectorAll: selector => selector === '.mainContent' ? [root] : [],
  };
  const h = createPanelHarness(mall, options);
  const button = h.body.children[0].children[1].action.querySelector('[data-temu-image-download]');
  await button.click();
  assert.equal(JSON.parse(h.storage.get('temu-image-resume')).items.length, 3);

  ready = false;
  h.location.href = mall;
  h.listeners.find(item => item.type === 'pageshow').fn({ persisted: true });
  let text = '';
  for (let i = 0; i < 80 && !/正在恢复列表/.test(text); i++) {
    text = h.body.querySelector('[data-temu-image-download]')?.textContent || '';
    await new Promise(resolve => setTimeout(resolve, 5));
  }
  assert.match(text, /正在恢复列表/);
  ready = true;
  for (let i = 0; i < 80 && !h.saved.length; i++) await new Promise(resolve => setTimeout(resolve, 5));
  assert.equal(h.saved.length, 1);
  assert.deepEqual((await inspectZip(h.saved[0].blob)).names.sort(), ['temu_r0.jpg', 'temu_r1.jpg', 'temu_r2.jpg', 'temu_r3.jpg']);
  assert.equal(h.storage.has('temu-image-resume'), false);
});

test('Temu packs images already loaded when the store becomes unavailable', async () => {
  const image = src => ({ dataset: {}, currentSrc: src, closest: () => null });
  const imgs = [image('https://img.kwcdn.com/product/b0.jpg'), image('https://img.kwcdn.com/product/b1.jpg')];
  let clicks = 0;
  const root = {
    textContent: '',
    children: [{}, {}],
    firstElementChild: {
      innerText: '3324 商品',
      querySelector: selector => selector === '[role="button"]' ? {} : null,
    },
    querySelector(selector) {
      if (String(selector).startsWith('.js-goods-list img')) return imgs[0];
      if (String(selector).includes('[role="button"]')) return {};
      return null;
    },
    querySelectorAll: selector => selector === 'img[data-js-main-img="true"]' ? imgs : [],
  };
  const more = {
    textContent: '查看更多',
    click() {
      clicks += 1;
      if (clicks === 1) imgs.push(image('https://img.kwcdn.com/product/b2.jpg'));
      else root.textContent = '该店铺目前无法使用。';
    },
  };
  root.querySelector = function query(selector) {
    if (String(selector).startsWith('.js-goods-list img')) return imgs[0];
    if (String(selector).includes('[role="button"]')) return more;
    return null;
  };
  const h = createPanelHarness('https://www.temu.com/mall.html?mall_id=99', {
    querySelector: selector => selector === 'h1' ? { textContent: 'Blocked Shop' } : null,
    querySelectorAll: selector => selector === '.mainContent' ? [root] : [],
  });
  const button = h.dock.children[1].action.querySelector('[data-temu-image-download]');
  await button.click();
  assert.match(button.textContent, /店铺无法使用，已打包 3 张/);
  assert.match(button.title, /已限制继续浏览/);
  assert.deepEqual((await inspectZip(h.saved[0].blob)).names.sort(), ['temu_b0.jpg', 'temu_b1.jpg', 'temu_b2.jpg']);
  assert.equal(h.storage.has('temu-image-resume'), false);

  root.textContent = '该店铺目前无法使用。';
  imgs.splice(0, imgs.length);
  const empty = createPanelHarness('https://www.temu.com/mall.html?mall_id=100', {
    querySelector: selector => selector === 'h1' ? { textContent: 'Empty Block' } : null,
    querySelectorAll: selector => selector === '.mainContent' ? [root] : [],
  });
  const emptyBtn = empty.dock.children[1].action.querySelector('[data-temu-image-download]');
  await emptyBtn.click();
  assert.equal(emptyBtn.textContent, '该店铺目前无法使用');
  assert.equal(empty.saved.length, 0);
});

test('Temu store follows recycled goods until it reaches the announced total', async () => {
  const image = id => ({
    dataset: { tooltip: `goodsImage-${id}` },
    currentSrc: `https://img.kwcdn.com/product/${id}.jpg`,
    closest(selector) { return String(selector).includes('goodsImage') ? this : null; },
  });
  const pages = [['1', '2'], ['3', '4'], ['5', '6']];
  let page = 0;
  let visible = pages[0].map(image);
  const more = {
    textContent: '查看更多',
    click() {
      page += 1;
      if (pages[page]) visible = pages[page].map(image);
    },
  };
  const root = {
    children: [{}, {}],
    firstElementChild: {
      innerText: '6 商品',
      querySelector: selector => selector === '[role="button"]' ? {} : null,
    },
    querySelector(selector) {
      if (String(selector).startsWith('.js-goods-list img')) return visible[0];
      if (String(selector).includes('[role="button"]')) return page >= 2 ? null : more;
      return null;
    },
    querySelectorAll: selector => selector === 'img[data-js-main-img="true"]' ? visible : [],
  };
  const h = createPanelHarness('https://www.temu.com/mall.html?mall_id=3324', {
    querySelector: selector => selector === 'h1' ? { textContent: 'Recycled Shop' } : null,
    querySelectorAll: selector => selector === '.mainContent' ? [root] : [],
  });
  const button = h.dock.children[1].action.querySelector('[data-temu-image-download]');
  await button.click();
  assert.match(button.textContent, /已打包 6 张/);
  assert.deepEqual((await inspectZip(h.saved[0].blob)).names.sort(), ['temu_1.jpg', 'temu_2.jpg', 'temu_3.jpg', 'temu_4.jpg', 'temu_5.jpg', 'temu_6.jpg']);
});

test('Temu store ignores the search-box catalog count and stops at no more products', async () => {
  const image = id => ({ dataset: {}, currentSrc: `https://img.kwcdn.com/product/end${id}.jpg`, closest: () => null });
  const imgs = [image('1'), image('2')];
  let clicks = 0;
  const more = { textContent: '查看更多', click() { clicks += 1; } };
  const root = {
    textContent: '没有更多商品',
    children: [{}, {}],
    firstElementChild: {
      innerText: '3324 商品',
      querySelector: selector => selector === '[role="button"]' ? {} : null,
    },
    querySelector(selector) {
      if (String(selector).startsWith('.js-goods-list img')) return imgs[0];
      if (String(selector).includes('[role="button"]')) return more;
      return null;
    },
    querySelectorAll: selector => selector === 'img[data-js-main-img="true"]' ? imgs : [],
  };
  const h = createPanelHarness('https://www.temu.com/mall.html?mall_id=3324', {
    querySelector: selector => {
      if (selector === 'h1') return { textContent: 'Ended Shop' };
      if (selector === 'input') return { placeholder: '搜索全部3,324件商品' };
      return null;
    },
    querySelectorAll: selector => selector === '.mainContent' ? [root] : [],
  });
  const button = h.dock.children[1].action.querySelector('[data-temu-image-download]');
  await button.click();
  assert.equal(clicks, 0);
  assert.doesNotMatch(button.textContent, /3324|3,324/);
  assert.match(button.textContent, /已打包 2 张/);
  assert.deepEqual((await inspectZip(h.saved[0].blob)).names.sort(), ['temu_end1.jpg', 'temu_end2.jpg']);
});
