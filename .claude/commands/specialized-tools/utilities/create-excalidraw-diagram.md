---
name: create-excalidraw-diagram
description: Generate premium, $50k-quality diagrams with validation, padding checks, and professional aesthetics
arguments: "Description of the diagram to create e.g., 'voice AI architecture comparison'"
---

# Create Premium Diagram

Generate **$50,000-quality** professional diagrams with built-in validation and quality assurance.

## Input: $ARGUMENTS

Examples:
- "Legacy voice AI vs speech-to-speech architecture comparison"
- "Customer journey flowchart for lead nurturing"
- "System architecture for AI agent platform"

---

## Output Locations

**UPDATE THESE PATHS for your project:**

- **SVG:** `./assets/diagrams/{name}.svg`
- **HTML Preview:** `./assets/diagrams/{name}.html`

---

## Optional: Brand Watermark

You can add a custom logo watermark to your diagrams.

### Logo Configuration (Optional)

| Setting | Recommended Value |
|---------|-------------------|
| **Logo File** | `./assets/branding/logo.png` |
| **Placement** | Bottom-right corner |
| **Opacity** | 75% (0.75) |
| **Size** | ~120px width (auto height to maintain aspect) |
| **Padding** | 30px from right edge, 25px from bottom |
| **Encoding** | Base64 embedded in SVG |

### How to Embed Logo (Optional)

1. **Convert logo to base64:**
   ```bash
   base64 -i "./assets/branding/logo.png" | tr -d '\n'
   ```

2. **Add to SVG (bottom-right watermark):**
   ```svg
   <!-- Brand Watermark -->
   <image
     x="1050"
     y="850"
     width="120"
     opacity="0.75"
     href="data:image/png;base64,{BASE64_STRING_HERE}"
     preserveAspectRatio="xMidYMid meet"
   />
   ```

3. **Position calculation:**
   ```
   x = viewBox_width - logo_width - 30 (right padding)
   y = viewBox_height - logo_height - 25 (bottom padding)
   ```

### Branding Checklist (If Using Watermark)

- [ ] Logo embedded as base64 (not external reference)
- [ ] Positioned bottom-right corner
- [ ] Opacity set to 0.75
- [ ] Size ~120px width
- [ ] Not overlapping any content
- [ ] Visible but not distracting

---

## CRITICAL: Workflow with Validation

### Phase 1: Planning & Layout

1. **Identify diagram type** (comparison, flowchart, architecture, hub-spoke)
2. **Count all elements:**
   - Boxes/nodes
   - Arrows/connectors
   - Labels/badges
   - Indicators (checkmarks, X marks)
3. **Calculate canvas size:**
   ```
   Width:  1200px (standard) or 1400px (complex)
   Height: (element_count * 120) + 200 (padding)
   Minimum: 800px height
   ```
4. **Plan spacing:**
   - Top padding: 80px
   - Bottom padding: 100px (CRITICAL - often forgotten!)
   - Side margins: 80px
   - Between elements: 60px minimum

### Phase 2: Generate Draft

Create the SVG with all elements, using the premium design system below.

### Phase 3: Validation (REQUIRED)

**Deploy a sub-agent to validate the diagram:**

```
Use the Task tool with subagent_type="Explore" to:

1. Read the generated SVG file
2. Check these validation criteria:

   SVG SYNTAX CHECKS (DO FIRST - Prevents Rendering Bugs):
   - [ ] All <circle> elements use cx/cy (NOT x/y)
   - [ ] All <ellipse> elements use cx/cy (NOT x/y)
   - [ ] All <rect> elements use x/y (NOT cx/cy)
   - [ ] All <line> elements use x1/y1/x2/y2
   - [ ] Run validation commands:
         grep -n '<circle.*[^c]x="' file.svg (should return nothing)
         grep -n '<circle.*[^c]y="' file.svg (should return nothing)

   PADDING CHECKS:
   - [ ] viewBox height accommodates all content + 100px bottom padding
   - [ ] No element Y position + height exceeds (viewBox height - 80px)
   - [ ] Top element starts at Y >= 50
   - [ ] Side elements have X >= 60 and X + width <= viewBox width - 60

   DESIGN CHECKS:
   - [ ] All text has sufficient contrast (white on dark, or colored on dark)
   - [ ] Gradient definitions exist for all gradient references
   - [ ] Filter definitions exist for all filter references
   - [ ] Arrow markers defined for all marker-end references
   - [ ] Font family includes fallbacks (Inter, system-ui, sans-serif)

   PREMIUM CHECKS:
   - [ ] Key elements have glow filters applied
   - [ ] Cards have soft shadows
   - [ ] Badges use pill shape (rx = height/2)
   - [ ] Typography hierarchy is clear (title > section > label > caption)
   - [ ] Color contrast between "good" and "bad" sides is obvious

   CONTENT CHECKS:
   - [ ] All labels are readable (font-size >= 12px)
   - [ ] No overlapping elements
   - [ ] Arrows connect logically
   - [ ] Flow direction is clear

3. Report any issues found
4. Suggest specific fixes with coordinates
```

### Phase 4: Fix Issues

Apply all fixes identified in validation, then re-validate if needed.

### Phase 5: Generate HTML Preview

Create an HTML file that displays the SVG with a dark background for accurate preview:

```html
<!DOCTYPE html>
<html>
<head>
  <title>Diagram Preview</title>
  <style>
    body {
      margin: 0;
      padding: 40px;
      background: #0a0a0a;
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: flex-start;
    }
    .container {
      max-width: 1400px;
      width: 100%;
    }
    svg {
      width: 100%;
      height: auto;
      border-radius: 12px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.5);
    }
  </style>
</head>
<body>
  <div class="container">
    <!-- SVG content here -->
  </div>
</body>
</html>
```

### Phase 6: Final Quality Check

Open the HTML preview and verify visually. Ask user if adjustments needed.

---

## Brand Design System

### Color Palette

```css
/* Core Brand */
--primary: #6298B6;           /* Superior Blue */
--primary-dark: #4A7A94;
--primary-light: #7FB3CF;

/* Backgrounds */
--bg-deep: #0A0A0A;
--bg-dark: #0F0F0F;
--bg-card: #171717;
--bg-elevated: #1E1E1E;

/* Text */
--text-primary: #FFFFFF;
--text-secondary: #B0B0B0;
--text-muted: #666666;

/* Semantic */
--success: #22c55e;
--success-dark: #16a34a;
--error: #ef4444;
--error-dark: #dc2626;
--warning: #eab308;

/* Glows (for filters) */
--glow-blue: rgba(98, 152, 182, 0.4);
--glow-green: rgba(34, 197, 94, 0.35);
--glow-red: rgba(239, 68, 68, 0.3);
```

### Required SVG Definitions

Every premium SVG MUST include these in `<defs>`:

```svg
<defs>
  <!-- GRADIENTS -->
  <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" style="stop-color:#0F0F0F"/>
    <stop offset="50%" style="stop-color:#0A0A0A"/>
    <stop offset="100%" style="stop-color:#0D1117"/>
  </linearGradient>

  <linearGradient id="heroGradient" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" style="stop-color:#6298B6"/>
    <stop offset="100%" style="stop-color:#4A7A94"/>
  </linearGradient>

  <linearGradient id="successGradient" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" style="stop-color:#22c55e"/>
    <stop offset="100%" style="stop-color:#16a34a"/>
  </linearGradient>

  <linearGradient id="errorGradient" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" style="stop-color:#ef4444"/>
    <stop offset="100%" style="stop-color:#dc2626"/>
  </linearGradient>

  <linearGradient id="dividerGradient" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" style="stop-color:transparent"/>
    <stop offset="15%" style="stop-color:#333"/>
    <stop offset="85%" style="stop-color:#333"/>
    <stop offset="100%" style="stop-color:transparent"/>
  </linearGradient>

  <!-- GLOW FILTERS -->
  <filter id="glowBlue" x="-50%" y="-50%" width="200%" height="200%">
    <feGaussianBlur stdDeviation="12" result="blur"/>
    <feMerge>
      <feMergeNode in="blur"/>
      <feMergeNode in="SourceGraphic"/>
    </feMerge>
  </filter>

  <filter id="glowGreen" x="-50%" y="-50%" width="200%" height="200%">
    <feGaussianBlur stdDeviation="10" result="blur"/>
    <feMerge>
      <feMergeNode in="blur"/>
      <feMergeNode in="SourceGraphic"/>
    </feMerge>
  </filter>

  <filter id="glowRed" x="-50%" y="-50%" width="200%" height="200%">
    <feGaussianBlur stdDeviation="8" result="blur"/>
    <feMerge>
      <feMergeNode in="blur"/>
      <feMergeNode in="SourceGraphic"/>
    </feMerge>
  </filter>

  <!-- SHADOW FILTER -->
  <filter id="softShadow" x="-30%" y="-30%" width="160%" height="160%">
    <feDropShadow dx="0" dy="8" stdDeviation="16" flood-color="#000" flood-opacity="0.5"/>
  </filter>

  <filter id="cardShadow" x="-20%" y="-20%" width="140%" height="140%">
    <feDropShadow dx="0" dy="4" stdDeviation="8" flood-color="#000" flood-opacity="0.4"/>
  </filter>

  <!-- ARROW MARKERS -->
  <marker id="arrowGray" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto">
    <path d="M0,0 L0,12 L12,6 z" fill="#4a4a4a"/>
  </marker>

  <marker id="arrowGreen" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto">
    <path d="M0,0 L0,12 L12,6 z" fill="#22c55e"/>
  </marker>

  <marker id="arrowBlue" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto">
    <path d="M0,0 L0,12 L12,6 z" fill="#6298B6"/>
  </marker>

  <!-- SUBTLE GRID (optional) -->
  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1a1a1a" stroke-width="0.5"/>
  </pattern>
</defs>
```

---

## Premium Component Library

### Premium Card/Node

```svg
<!-- Card with glow halo + shadow + inner highlight -->
<g class="premium-card">
  <!-- Glow halo (behind card) -->
  <rect x="98" y="98" width="204" height="84" rx="14"
        fill="#6298B6" opacity="0.2" filter="url(#glowBlue)"/>

  <!-- Shadow layer -->
  <g filter="url(#cardShadow)">
    <!-- Main card -->
    <rect x="100" y="100" width="200" height="80" rx="12"
          fill="#171717" stroke="url(#heroGradient)" stroke-width="2"/>
  </g>

  <!-- Inner highlight (top edge reflection) -->
  <rect x="101" y="101" width="198" height="1.5" rx="1"
        fill="rgba(255,255,255,0.1)"/>

  <!-- Text -->
  <text x="200" y="147" text-anchor="middle"
        fill="#FFFFFF" font-family="Inter, system-ui, sans-serif"
        font-size="18" font-weight="600">
    LABEL HERE
  </text>
</g>
```

### Premium Badge/Pill

```svg
<!-- Glowing pill badge -->
<g class="premium-badge" filter="url(#glowGreen)">
  <rect x="100" y="50" width="140" height="36" rx="18"
        fill="rgba(34, 197, 94, 0.15)"
        stroke="rgba(34, 197, 94, 0.5)" stroke-width="1.5"/>
</g>
<text x="170" y="74" text-anchor="middle"
      fill="#22c55e" font-family="Inter, system-ui, sans-serif"
      font-size="12" font-weight="600" letter-spacing="0.15em">
  BADGE TEXT
</text>
```

### Premium Arrow

```svg
<!-- Glowing directional arrow -->
<g filter="url(#glowGreen)">
  <line x1="200" y1="180" x2="200" y2="280"
        stroke="url(#successGradient)" stroke-width="3"
        marker-end="url(#arrowGreen)"/>
</g>
```

### Success/Error Indicators

```svg
<!-- Success checkmark with glow -->
<!-- NOTE: <circle> uses cx/cy for CENTER, NOT x/y -->
<g filter="url(#glowGreen)">
  <circle cx="100" cy="100" r="24" fill="url(#successGradient)"/>
  <!--     ^^       ^^  CORRECT: cx and cy for circle center -->
  <path d="M88,100 L96,108 L114,90"
        stroke="#FFF" stroke-width="3.5" fill="none"
        stroke-linecap="round" stroke-linejoin="round"/>
</g>

<!-- Error X with glow -->
<g filter="url(#glowRed)">
  <circle cx="100" cy="100" r="24" fill="url(#errorGradient)"/>
  <!--     ^^       ^^  CORRECT: cx and cy for circle center -->
  <path d="M88,88 L112,112 M112,88 L88,112"
        stroke="#FFF" stroke-width="3.5" fill="none"
        stroke-linecap="round"/>
</g>
```

### Decorative Circles (Common Bug Source!)

```svg
<!-- CORRECT way to create decorative circles -->
<!-- REMEMBER: circles use cx/cy (center), NOT x/y! -->
<circle cx="600" cy="480" r="8" fill="#6298B6" opacity="0.3"/>
<!--     ^^       ^^  These are CENTER coordinates -->

<!-- WRONG - this will render at wrong position or create artifacts! -->
<!-- <circle x="600" y="480" r="8"/> NEVER DO THIS -->
```

### Stat/Metric Box

```svg
<!-- Floating stat indicator -->
<g class="stat-box">
  <rect x="100" y="100" width="140" height="70" rx="12"
        fill="rgba(34, 197, 94, 0.12)"
        stroke="rgba(34, 197, 94, 0.4)" stroke-width="1"/>
  <text x="170" y="135" text-anchor="middle"
        fill="#22c55e" font-family="Inter, system-ui, sans-serif"
        font-size="28" font-weight="700">
    &lt;0.5s
  </text>
  <text x="170" y="158" text-anchor="middle"
        fill="#888" font-family="Inter, system-ui, sans-serif"
        font-size="12" font-weight="400">
    latency
  </text>
</g>
```

---

## Canvas Size Calculator

Use this formula to prevent cutoff:

```
COMPARISON DIAGRAM:
- Width: 1200px
- Height: max(left_side_height, right_side_height) + 200px

FLOWCHART:
- Horizontal: 1200px wide, (nodes * 250) + 200 height
- Vertical: 800px wide, (nodes * 120) + 200 height

ARCHITECTURE:
- Width: 1200px
- Height: (layers * 150) + 200px

MINIMUM PADDING:
- Top: 80px (for title + subtitle)
- Bottom: 100px (for footer text + breathing room)
- Sides: 80px each
```

### ViewBox Validation Check

```javascript
// Pseudo-code for validation
const elements = getAllElements();
const maxY = Math.max(...elements.map(e => e.y + e.height));
const viewBoxHeight = getViewBoxHeight();

if (maxY > viewBoxHeight - 80) {
  ERROR: "Content exceeds viewBox! Increase height to " + (maxY + 100);
}
```

---

## Typography Scale

| Element | Size | Weight | Color | Letter-spacing |
|---------|------|--------|-------|----------------|
| Main Title | 36-42px | 700 | #FFFFFF | -0.02em |
| Section Header | 24-28px | 600 | #FFFFFF | 0 |
| Card Label | 16-18px | 600 | #FFFFFF | 0 |
| Badge Text | 12-13px | 600 | semantic | 0.15em |
| Subtitle/Caption | 13-14px | 400-500 | #666-#888 | 0 |
| Stat Number | 24-32px | 700 | semantic | 0 |

---

## Validation Checklist (Run Before Delivery)

### SVG Syntax Validation (CRITICAL - Prevents Rendering Bugs)

**Element-specific attributes - VERIFY THESE:**

| Element | Position Attributes | WRONG (Common Mistake) |
|---------|---------------------|------------------------|
| `<rect>` | `x`, `y`, `width`, `height` | Using `cx`, `cy` |
| `<circle>` | `cx`, `cy`, `r` | Using `x`, `y` ❌ |
| `<ellipse>` | `cx`, `cy`, `rx`, `ry` | Using `x`, `y` ❌ |
| `<line>` | `x1`, `y1`, `x2`, `y2` | Using `x`, `y` |
| `<text>` | `x`, `y` | Using `cx`, `cy` |
| `<image>` | `x`, `y`, `width`, `height` | Using `cx`, `cy` |

**Validation Command (run this on every SVG):**
```bash
# Check for circles with wrong attributes (x/y instead of cx/cy)
grep -n '<circle.*[^c]x="' diagram.svg && echo "ERROR: Circle using x instead of cx!"
grep -n '<circle.*[^c]y="' diagram.svg && echo "ERROR: Circle using y instead of cy!"

# Check for ellipses with wrong attributes
grep -n '<ellipse.*[^c]x="' diagram.svg && echo "ERROR: Ellipse using x instead of cx!"
grep -n '<ellipse.*[^c]y="' diagram.svg && echo "ERROR: Ellipse using y instead of cy!"
```

**Common SVG Mistakes to Avoid:**
- ❌ `<circle cx="100" y="200" r="20"/>` - WRONG: mixing `cx` with `y`
- ✅ `<circle cx="100" cy="200" r="20"/>` - CORRECT
- ❌ `<rect cx="100" cy="200"/>` - WRONG: `rect` doesn't use `cx`/`cy`
- ✅ `<rect x="100" y="200" width="50" height="30"/>` - CORRECT

### Dimensional Checks
- [ ] viewBox height = content height + 180px minimum
- [ ] Lowest element Y + height < viewBox height - 80px
- [ ] Side margins >= 60px

### Definition Checks
- [ ] All `url(#gradient)` references have matching `<linearGradient id="gradient">`
- [ ] All `url(#filter)` references have matching `<filter id="filter">`
- [ ] All `marker-end="url(#arrow)"` have matching `<marker id="arrow">`

### Visual Checks
- [ ] Title is visible and not cropped
- [ ] All cards fully visible
- [ ] Bottom content (indicators, captions) fully visible
- [ ] No text overlapping other elements
- [ ] Contrast is sufficient for all text

### Premium Checks
- [ ] Key elements have glow effects
- [ ] Cards have shadows
- [ ] Badges are pill-shaped
- [ ] Arrows have smooth gradients
- [ ] "Good" side is visually brighter than "bad" side

---

## Example Workflow Execution

When user runs `/create-excalidraw-diagram "voice AI comparison"`:

1. **Plan:** Comparison diagram, 2 columns, ~6 boxes left, ~3 boxes right
2. **Calculate:** Height needed = max(6*100, 3*140) + badges + title + captions + padding = ~900px
3. **Generate:** Create SVG with viewBox="0 0 1200 950"
4. **Validate:**
   ```
   Task agent checks:
   - Lowest element: Y=820, height=80 → bottom at 900
   - viewBox height: 950
   - Bottom padding: 950 - 900 = 50px ❌ (need 80px min)
   - FIX: Increase viewBox to 980px
   ```
5. **Fix:** Update viewBox height
6. **Preview:** Generate HTML wrapper
7. **Deliver:** Provide both SVG and HTML preview files

---

## Quick Commands

**Calculate height:**
```
Elements: [title:60, badges:50, boxes:N*100, arrows:N*50, captions:40, indicators:60]
Total: sum + 180 (padding)
```

**Validate SVG:**
```bash
# Check if content exceeds bounds (manual inspection)
grep -E "y=\"[0-9]+\"" diagram.svg | sort -t'"' -k2 -n | tail -5
```
