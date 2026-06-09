import puppeteer from 'puppeteer';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outputsDir = path.join(__dirname, 'outputs');
const screenshotsDir = path.join(__dirname, 'screenshots');
const PORT = 8765;

const NAME_MAP = {
  'chatgpt': 'ChatGPT',
  'claude': 'Claude',
  'deepseek': 'Deepseek',
  'doubao': 'Doubao',
  'gemini': 'Gemini',
  'grok': 'Grok',
  'kimi': 'Kimi',
  'xiaomi': 'Xiaomi',
  'yuanbao': 'Yuanbao',
  'zhipu': 'Zhipu',
};

// Serve outputs via HTTP (needed for Google Fonts to load over same-origin)
import http from 'http';
import fs from 'fs';

const server = http.createServer((req, res) => {
  const filePath = path.join(outputsDir, req.url === '/' ? 'claude.html' : req.url.slice(1));
  if (fs.existsSync(filePath)) {
    const ext = path.extname(filePath);
    const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' };
    res.writeHead(200, { 'Content-Type': types[ext] || 'text/html' });
    res.end(fs.readFileSync(filePath));
  } else {
    res.writeHead(404);
    res.end('Not found');
  }
});

server.listen(PORT);

const browser = await puppeteer.launch({ headless: true });

for (const [fileKey, label] of Object.entries(NAME_MAP)) {
  const filePath = path.join(outputsDir, `${fileKey}.html`);
  if (!fs.existsSync(filePath)) {
    console.log(`Skip ${fileKey}.html — not found`);
    continue;
  }

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  try {
    await page.goto(`http://localhost:${PORT}/${fileKey}.html`, {
      waitUntil: 'networkidle0',
      timeout: 20000,
    });
    // Extra wait for fonts & images
    await new Promise(r => setTimeout(r, 2000));
    await page.screenshot({
      path: path.join(screenshotsDir, `${fileKey}.png`),
      fullPage: true,
    });
    console.log(`✅ ${label}`);
  } catch (e) {
    console.log(`❌ ${label}: ${e.message}`);
  }

  await page.close();
}

await browser.close();
server.close();
console.log('Done');
