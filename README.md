# Aspect Ratio Specimen Cabinet

Fictional original object archive and genuine native CSS box sizing workbench. Four proportions (1:1, 4:3, 16:9, 3:4); editable width cap, independent minimum and maximum height, actual centered image fit. No real physical dimensions.

![Original cabinet illustration](site/art/cover.svg)

## Native layout

The frame is a non-replaced box with definite width: 100% of its stage, capped at 320, 480 or 640 CSS px. Height:auto derives ideal height from preferred aspect-ratio. Min-height 0 or 120px, max-height 240, 320px or none clamp the used height. There is no padding or border; an absolutely positioned image prevents content-derived sizing. Actual native frame and image element bounds are measured with getBoundingClientRect.

Source SVG is explicitly 600×400. Native object-fit contain or cover determines the rendered object, centered. The separate concrete object-size receipt is derived mathematically, not claimed as measured internal object geometry. Contain uses the smaller width/height factor, cover the larger. Example 300×300 box gives contain 300×200, cover 450×300.

## Interaction

Native selects edit draft; Apply commits CSS, Undo restores previous applied settings, Reset returns landscape. ResizeObserver remeasures actual frame and stage. Four archive plates initialize settings. All data local in memory.

## Verify

Serve site/ via HTTP. Runtime dependency-free.

```sh
npm test
npm install --no-save --no-package-lock --ignore-scripts --no-audit --no-fund playwright@1.62.1
CHROMIUM_PATH=/path/to/chrome npm run test:browser
```

Independent oracle checks 30,096 combinations of available width, ratio, cap, minimum, maximum and fit. Browser fixture exercises native computed CSS and actual bounds, actual intrinsic dimensions and object-fit, keyboard/touch/draft/undo/reset, viewport resize, archive, routes, 404 and strict document fitting. Eight journeys at 320/390/768/1280 and both motion preferences. Hosted pending until workflow runs.

## Provenance

Original independent vector artwork and code. W3C CSS Box Sizing Level 4 and CSS Images Level 3 are technical references, Framer Stillroom listing broad object-first editorial hierarchy only. No copied source, images, fonts, real production or privacy data. See [model](docs/MODEL.md), [design](docs/DESIGN.md), [testing](docs/TESTING.md), [security](SECURITY.md).
