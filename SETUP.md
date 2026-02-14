# Setup Instructions

## For a New Repository

### 1. Copy Bundle to Your Repo

```bash
cp -r excalidraw-bundle/* /path/to/your/new/repo/
```

### 2. Install Dependencies

```bash
cd /path/to/your/new/repo
npm install
npx playwright install firefox
```

### 3. Update File Paths

You need to update hardcoded paths in the command files:

#### In `.claude/commands/specialized-tools/utilities/create-excalidraw-diagram.md`:

Find and replace these:
```
OLD: ./assets/diagrams/
NEW: /your/repo/path/assets/diagrams/

OLD: ./assets/branding/
NEW: /your/repo/path/assets/branding/  (or remove if not using watermark)
```

#### In `.claude/commands/render-excalidraw.md`:

Find and replace:
```
OLD: scripts/render-excalidraw.mjs
NEW: /your/repo/path/scripts/render-excalidraw.mjs
```

### 4. Test It

```bash
# Test PNG rendering
/render-excalidraw examples/voice-ai-architecture-comparison.excalidraw

# Test diagram creation
/create-excalidraw-diagram "test diagram"
```

## Customization Checklist

- [ ] Updated output paths in `create-excalidraw-diagram.md`
- [ ] Updated script path in `render-excalidraw.md`
- [ ] Decided on watermark (keep or remove)
- [ ] Customized color palette if needed
- [ ] Tested both commands
- [ ] Created `assets/diagrams/` directory
- [ ] Installed Playwright Firefox

## Optional: Add Your Own Branding

If you want to add a logo watermark:

1. Place your logo in `./assets/branding/logo.png`
2. Update the base64 encoding command in `create-excalidraw-diagram.md`
3. Claude will embed it in generated diagrams

## Directory Structure You'll Need

Create these directories in your repo:

```bash
mkdir -p assets/diagrams
mkdir -p scripts
mkdir -p .claude/commands/specialized-tools/utilities
```

## Verifying Installation

Run this to check everything is set up:

```bash
# Check npm packages
npm list @excalidraw/utils excalidraw-to-svg playwright

# Check Playwright Firefox
npx playwright --version

# Check command files exist
ls -la .claude/commands/render-excalidraw.md
ls -la .claude/commands/specialized-tools/utilities/create-excalidraw-diagram.md
ls -la scripts/render-excalidraw.mjs
```

All should return successfully.
