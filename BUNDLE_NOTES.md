# Excalidraw Bundle

Complete bundle for diagram creation and rendering with Excalidraw.

## Files to Copy

### 1. Commands/Skills (`.claude/commands/`)

```
.claude/commands/
├── render-excalidraw.md
└── specialized-tools/utilities/create-excalidraw-diagram.md
```

### 2. Scripts (`scripts/`)

```
scripts/
└── render-excalidraw.mjs
```

### 3. Dependencies (add to `package.json`)

```json
{
  "dependencies": {
    "@excalidraw/utils": "^0.1.2",
    "excalidraw-to-svg": "^3.1.0",
    "playwright": "^1.58.0"
  }
}
```

### 4. Setup Script

After copying files, run:

```bash
npm install
npx playwright install firefox
```

## Quick Start

### Option 1: Render Existing Diagram
```bash
/render-excalidraw path/to/diagram.excalidraw
```

### Option 2: Create New Diagram
```bash
/create-excalidraw-diagram "voice AI architecture comparison"
```

## File Paths to Update

When moving to a new repo, update these hardcoded paths:

### In `create-excalidraw-diagram.md`:
- Line 22-24: Output locations (update to your project paths)
- Line 37: Optional logo path for watermark branding
- Line 46: Logo conversion command path

### In `render-excalidraw.md`:
- Line 22: Script path (use relative path or update to your project)

## Customization Points

### Customize Branding
If you don't need the watermark:
1. Delete lines 27-76 in `create-excalidraw-diagram.md`
2. Remove logo embedding instructions from workflow

### Change Colors
Update the color palette (lines 207-235) in `create-excalidraw-diagram.md`:
- `--primary`: Main brand color
- `--success`: Success/positive color
- `--error`: Error/negative color

### Adjust Canvas Sizes
Modify canvas size calculator (lines 446-465) to match your needs.

## Features

✅ **Simple Rendering**: Convert .excalidraw files to high-res PNG
✅ **AI-Powered Creation**: Generate diagrams from text descriptions
✅ **Validation**: Built-in checks for padding, syntax, and visual quality
✅ **Premium Design System**: Professional gradients, glows, and shadows
✅ **Dark Theme**: Optimized for dark backgrounds
✅ **Brand Consistency**: Reusable color palette and components

## How It Works

1. **Simple Render**: Uses Playwright + Firefox to load Excalidraw.com, imports diagram, hides UI, takes screenshot
2. **AI Creation**: Claude generates SVG from description, validates it, creates HTML preview

## Example Diagrams

Sample .excalidraw files you can reference:
- `assets/diagrams/voice-ai-architecture-comparison.excalidraw`
- `assets/diagrams/remotion-video-production-workflow.excalidraw`

## License Note

The scripts use:
- Excalidraw.com (free web service)
- Playwright (Apache 2.0)
- @excalidraw/utils (MIT)

All custom code is your own to modify.
