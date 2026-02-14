# Render Excalidraw to PNG

Convert an Excalidraw diagram (.excalidraw) to a high-resolution PNG image.

## Usage

```
/render-excalidraw <path-to-excalidraw-file> [output-path]
```

## Arguments

- `$ARGUMENTS` - The path to the .excalidraw file to render. Optionally include output path as second argument.

## Instructions

1. Parse the arguments to get the input file path and optional output path
2. If no output path specified, use the same path as input but with .png extension
3. Run the render script using Node.js:

```bash
node "scripts/render-excalidraw.mjs" "<input-file>" "<output-file>"
```

Or use the npm script:

```bash
npm run render -- "<input-file>" "<output-file>"
```

4. Report the result to the user, including:
   - The output file path
   - The file size
   - Confirmation that it rendered correctly

## Example

User: `/render-excalidraw assets/diagrams/my-diagram.excalidraw`

This will create `assets/diagrams/my-diagram.png`

## Notes

- The script uses Playwright with Firefox to render the diagram
- Output is 2x resolution (deviceScaleFactor: 2) for high quality
- All Excalidraw UI is hidden in the output
- The diagram is automatically zoomed to fit
- Requires `playwright` npm package with Firefox installed

## Error Handling

If the render fails:
1. Check that the input file exists and is valid JSON
2. Check that Playwright Firefox is installed (`npx playwright install firefox`)
3. Check the error message from the script for details
