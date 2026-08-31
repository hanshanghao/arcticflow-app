#!/usr/bin/env node
/**
 * Headless screenshot capture for Payhip/gumroad listing images.
 *
 * Requires a local Chrome and a served copy of the site.
 *
 * Usage:
 *   python3 -m http.server 8080            # terminal 1 (from project root)
 *   node tools/capture-screenshots.js        # terminal 2
 *
 * Outputs PNGs into ./screenshots
 */
'use strict';
const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 8080;
const BASE = 'http://127.0.0.1:' + PORT + '/';
const OUT = path.join(__dirname, '..', 'screenshots');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  if (!fs.existsSync(CHROME)) {
    console.error('Chrome not found at ' + CHROME + '. Edit CHROME in this script.');
    process.exit(1);
  }
  fs.mkdirSync(OUT, { recursive: true });

  const debugPort = 9300 + Math.floor(Math.random() * 500);
  const chrome = spawn(CHROME, [
    '--headless=new', '--disable-gpu', '--no-sandbox',
    '--remote-debugging-port=' + debugPort,
    '--user-data-dir=/tmp/af-shots-' + Date.now(),
    '--hide-scrollbars', '--window-size=1440,900', 'about:blank',
  ], { stdio: 'ignore' });

  await sleep(1500);

  const get = (p, method = 'GET') => new Promise((res, rej) => {
    const req = http.request({ host: '127.0.0.1', port: debugPort, path: p, method }, (r) => {
      let d = ''; r.on('data', (c) => (d += c)); r.on('end', () => res(d));
    });
    req.on('error', rej); req.end();
  });

  let tabs;
  try {
    tabs = JSON.parse(await get('/json/new?about:blank', 'PUT'));
  } catch (e) {
    const list = JSON.parse(await get('/json'));
    tabs = list.find((t) => t.type === 'page');
  }

  const ws = new WebSocket(tabs.webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  let id = 0; const pending = {};
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending[m.id]) { pending[m.id](m.result); delete pending[m.id]; }
  };
  const send = (method, params) => new Promise((res) => {
    const my = ++id; pending[my] = res; ws.send(JSON.stringify({ id: my, method, params }));
  });
  const evalJS = async (expr) => {
    const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true });
    return r && r.result ? r.result.value : undefined;
  };

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 2, mobile: false });

  const shot = async (name, url) => {
    await send('Page.navigate', { url });
    await sleep(2200);
    const r = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(OUT, name + '.png'), Buffer.from(r.data, 'base64'));
    console.log('saved', name + '.png');
  };
  const shotSection = async (name, url, sel) => {
    await send('Page.navigate', { url });
    await sleep(1800);
    await evalJS("document.documentElement.scrollTop = document.querySelector('" + sel + "').offsetTop - 80");
    await sleep(700);
    const r = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(OUT, name + '.png'), Buffer.from(r.data, 'base64'));
    console.log('saved', name + '.png');
  };

  await shot('01-hero', BASE);
  await shotSection('02-features', BASE, '#features');
  await shotSection('03-pricing', BASE, '#pricing');
  await shot('04-app-schedule', BASE + 'app.html');

  // invoices view + new-invoice modal
  await send('Page.navigate', { url: BASE + 'app.html' });
  await sleep(1800);
  await evalJS("document.querySelector('.app-tab[data-view=invoices]').click()");
  await sleep(300);
  let r = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(OUT, '05-app-invoices.png'), Buffer.from(r.data, 'base64'));
  await evalJS("document.getElementById('invoiceNew').click()");
  await sleep(300);
  r = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(OUT, '06-app-invoice-modal.png'), Buffer.from(r.data, 'base64'));
  console.log('saved 05-app-invoices.png, 06-app-invoice-modal.png');

  chrome.kill();
  process.exit(0);
}

main();
