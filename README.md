# Excalidraw Diagram Tools

Professional diagram creation and rendering tools for Claude Code.

## Features

- 🎨 **AI-Powered Creation**: Generate premium SVG diagrams from text descriptions
- 🖼️ **PNG Rendering**: Convert .excalidraw files to high-resolution PNG images
- ✅ **Validation**: Built-in checks for syntax, padding, and visual quality
- 🎭 **Premium Design System**: Professional gradients, glows, shadows, and typography
- 🌙 **Dark Theme Optimized**: Beautiful on dark backgrounds

## Quick Start

### 1. Install Dependencies

```bash
npm run setup
```

This installs npm packages and Playwright Firefox.

### 2. Use in Claude Code

#### Create a New Diagram
```bash
/create-excalidraw-diagram "voice AI architecture comparison"
```

#### Render Existing Diagram to PNG
```bash
/render-excalidraw examples/voice-ai-architecture-comparison.excalidraw
```

Or via command line:
```bash
node scripts/render-excalidraw.mjs input.excalidraw output.png
```

## File Structure

```
excalidraw-bundle/
├── .claude/commands/           # Claude Code commands
│   ├── render-excalidraw.md
│   └── specialized-tools/utilities/
│       └── create-excalidraw-diagram.md
├── scripts/
│   └── render-excalidraw.mjs   # PNG rendering script
├── examples/                    # Sample diagrams
│   └── *.excalidraw
├── package.json
└── README.md
```

## Configuration

### Update File Paths

Before using, update these paths in the command files:

**In `create-excalidraw-diagram.md`:**
- Line 22-23: Output directory for SVG/HTML
- Line 36: Logo path (optional, for watermarks)

**In `render-excalidraw.md`:**
- Line 22: Path to render script

### Customize Branding

**Remove Watermark:**
Delete lines 27-76 in `create-excalidraw-diagram.md`

**Change Colors:**
Edit the color palette in `create-excalidraw-diagram.md` (lines 207-235):
```css
--primary: #6298B6;        /* Your brand color */
--success: #22c55e;        /* Positive/good */
--error: #ef4444;          /* Negative/bad */
```

## How It Works

### `/create-excalidraw-diagram`
1. Claude generates SVG based on your description
2. Validates syntax (circle cx/cy vs rect x/y)
3. Checks padding and canvas size
4. Creates HTML preview for visual verification
5. Outputs both SVG and HTML files

### `/render-excalidraw`
1. Launches headless Firefox via Playwright
2. Loads Excalidraw.com
3. Imports your .excalidraw file
4. Hides all UI elements
5. Captures high-resolution screenshot
6. Saves as PNG

## Examples

See `examples/` directory for sample diagrams you can render or modify.

## Requirements

- Node.js 18+ (for ES modules)
- Claude Code (for AI diagram generation)
- Firefox (installed via Playwright)

## Troubleshooting

**"Playwright not found"**
```bash
npx playwright install firefox
```

**"File not found" when rendering**
```bash
# Use absolute paths or run from project root
node scripts/render-excalidraw.mjs /full/path/to/diagram.excalidraw
```

**"Content cutoff in diagram"**
- The validation step should catch this
- Increase canvas height in the SVG viewBox
- Check bottom padding (should be 100px minimum)

## License

MIT - Feel free to modify and reuse.

## Credits

- Uses [Excalidraw](https://excalidraw.com) for rendering
- Built for [Claude Code](https://claude.ai/code)
