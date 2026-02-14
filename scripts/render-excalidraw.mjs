#!/usr/bin/env node
/**
 * Render Excalidraw diagrams to PNG
 *
 * Uses Playwright to load Excalidraw in a headless browser,
 * import the diagram, and capture a high-resolution screenshot.
 *
 * Usage:
 *   node render-excalidraw.mjs <input.excalidraw> [output.png]
 *
 * If output is not specified, it will use the same name as input with .png extension.
 */

import { firefox } from 'playwright';
import fs from 'fs';
import path from 'path';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function renderExcalidraw(inputFile, outputFile, options = {}) {
  const {
    width = 2560,
    height = 1440,
    scale = 2,
    darkMode = true
  } = options;

  // Validate input file
  if (!fs.existsSync(inputFile)) {
    throw new Error(`Input file not found: ${inputFile}`);
  }

  const data = JSON.parse(fs.readFileSync(inputFile, 'utf-8'));

  console.log('Launching browser...');
  const browser = await firefox.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: scale
  });
  const page = await context.newPage();

  try {
    console.log('Loading Excalidraw...');
    await page.goto('https://excalidraw.com');
    await page.waitForLoadState('networkidle');
    await delay(2000);

    // Click to dismiss welcome screen
    await page.mouse.click(width / 2, height / 2);
    await delay(500);

    console.log('Loading diagram...');

    // Create temp file for import
    const tempFile = path.join(path.dirname(inputFile), `.temp-${Date.now()}.excalidraw`);
    fs.writeFileSync(tempFile, JSON.stringify(data));

    try {
      // Try Mac shortcut first (Cmd+O)
      const [fileChooser] = await Promise.all([
        page.waitForEvent('filechooser', { timeout: 5000 }),
        page.keyboard.press('Meta+o')
      ]).catch(() => [null]);

      if (fileChooser) {
        await fileChooser.setFiles(tempFile);
        console.log('File loaded via keyboard shortcut');
      } else {
        // Try menu method
        console.log('Trying menu method...');
        await page.click('[aria-label="Main menu"]');
        await delay(500);

        const [fileChooser2] = await Promise.all([
          page.waitForEvent('filechooser', { timeout: 10000 }),
          page.click('text=Open')
        ]).catch(() => [null]);

        if (fileChooser2) {
          await fileChooser2.setFiles(tempFile);
          console.log('File loaded via menu');
        } else {
          throw new Error('Could not open file chooser');
        }
      }

      await delay(3000);
    } finally {
      // Clean up temp file
      if (fs.existsSync(tempFile)) {
        fs.unlinkSync(tempFile);
      }
    }

    // Zoom to fit content
    console.log('Zooming to fit...');
    await page.keyboard.down('Shift');
    await page.keyboard.press('Digit1');
    await page.keyboard.up('Shift');
    await delay(1500);

    // Hide all UI elements
    console.log('Hiding UI...');
    await page.addStyleTag({
      content: `
        .layer-ui__wrapper,
        .App-toolbar,
        .App-toolbar-content,
        .App-menu,
        .App-menu_top,
        .App-menu__left,
        .App-menu__right,
        .HintViewer,
        .ToolIcon,
        .footer-center,
        .main-menu-trigger,
        [class*="sidebar"],
        [class*="toolbar"],
        [class*="Toolbar"],
        [class*="menu"],
        [class*="Menu"],
        button,
        .Island {
          display: none !important;
          visibility: hidden !important;
          opacity: 0 !important;
        }
        .excalidraw,
        .excalidraw-container {
          width: 100vw !important;
          height: 100vh !important;
        }
      `
    });
    await delay(1000);

    // Take screenshot
    console.log('Capturing screenshot...');
    await page.screenshot({
      path: outputFile,
      type: 'png',
      fullPage: false
    });

    console.log(`✅ Saved to ${outputFile}`);

    // Get file info
    const stats = fs.statSync(outputFile);
    const sizeKB = Math.round(stats.size / 1024);
    console.log(`   Size: ${sizeKB}KB`);

  } finally {
    await browser.close();
  }
}

// CLI handling
const args = process.argv.slice(2);

if (args.length === 0 || args[0] === '--help' || args[0] === '-h') {
  console.log(`
Usage: node render-excalidraw.mjs <input.excalidraw> [output.png]

Options are passed via environment variables:
  WIDTH=2560      Viewport width (default: 2560)
  HEIGHT=1440     Viewport height (default: 1440)
  SCALE=2         Device scale factor (default: 2)
`);
  process.exit(1);
}

const inputFile = path.resolve(args[0]);
const outputFile = args[1]
  ? path.resolve(args[1])
  : inputFile.replace(/\.excalidraw$/, '.png');

const options = {
  width: parseInt(process.env.WIDTH) || 2560,
  height: parseInt(process.env.HEIGHT) || 1440,
  scale: parseInt(process.env.SCALE) || 2
};

renderExcalidraw(inputFile, outputFile, options)
  .catch(err => {
    console.error('❌ Error:', err.message);
    process.exit(1);
  });
