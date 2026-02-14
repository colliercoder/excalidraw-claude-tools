# Bundle Manifest

## What's Included

This bundle contains everything you need to create and render Excalidraw diagrams using Claude Code.

## File Inventory

### Documentation
- `README.md` - Main documentation and usage guide
- `SETUP.md` - Step-by-step setup instructions for new repos
- `MANIFEST.md` - This file

### Configuration
- `package.json` - npm dependencies and scripts
- `.gitignore` - Recommended git ignores

### Claude Code Commands
- `.claude/commands/render-excalidraw.md` - Simple command to render .excalidraw → PNG
- `.claude/commands/specialized-tools/utilities/create-excalidraw-diagram.md` - AI-powered diagram creation with validation

### Scripts
- `scripts/render-excalidraw.mjs` - Node.js script for PNG rendering via Playwright

### Examples
- `examples/voice-ai-architecture-comparison.excalidraw` - Sample diagram you can render

## Size

```
Total: ~15 files
Commands: 2 files (~50KB total)
Scripts: 1 file (~5KB)
Examples: 1 file (~10KB)
Dependencies: 3 npm packages (~200MB installed)
```

## Usage Pattern

### For AI-Generated Diagrams:
1. `/create-excalidraw-diagram "your description"`
2. Claude generates SVG
3. Claude validates it
4. Outputs SVG + HTML preview

### For Rendering Existing Diagrams:
1. Create or edit .excalidraw file
2. `/render-excalidraw path/to/file.excalidraw`
3. Get high-res PNG output

## Dependencies

Runtime:
- Node.js 18+ (ES modules)
- Firefox (via Playwright)
- Claude Code (for AI features)

NPM Packages:
- `@excalidraw/utils` - Excalidraw utilities
- `excalidraw-to-svg` - SVG conversion
- `playwright` - Browser automation

## Next Steps

1. Read `SETUP.md` for installation instructions
2. Update file paths in command files
3. Run `npm run setup`
4. Test with example diagram
5. Start creating your own diagrams

## Moving to New Repo

Simply copy this entire folder to your new repository:

```bash
cp -r excalidraw-bundle/* /path/to/new/repo/
cd /path/to/new/repo
npm run setup
```

Then follow `SETUP.md` to update paths.

## Support

If something doesn't work:
1. Check `SETUP.md` troubleshooting section
2. Verify all paths are updated
3. Ensure Playwright Firefox is installed
4. Check Node.js version (18+)
