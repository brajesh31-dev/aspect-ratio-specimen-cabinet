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

Independent oracle checks 30,096 combinations of available width, ratio, cap, minimum, maximum and fit. Browser fixture exercises native computed CSS and actual bounds, actual intrinsic dimensions and object-fit, keyboard/touch/draft/undo/reset, viewport resize, archive, routes, 404 and strict document fitting. Eight journeys at 320/390/768/1280 and both motion preferences. Observed hosted verification is documented below.


## Reading the geometry proof

The available stage and chosen width cap determine the definite frame width. The preferred ratio proposes an auto height; independent height limits constrain that result without changing the definite width. The contained or covered image still has its own intrinsic 3:2 proportions. Its CSS element box matches the frame because it is positioned to fill that frame, but its concrete visual object size differs when the frame proportions differ. This separation is crucial: measuring the element rectangle alone cannot reveal the pixel-level crop.

```mermaid
flowchart LR
  S[Available stage] --> W[Width cap]
  W --> P[Preferred aspect ratio]
  P --> H[Min and max height]
  H --> B[Actual frame box]
  B --> I[Native object-fit]
  B --> M[Measured rectangle]
  I --> O[Derived concrete object size]
```

With contain all of the original graphic remains visible and unused space can appear. With cover the graphic fills the frame and may be clipped. This original art has deliberate edge markers so the visual distinction is easy to inspect. The bench avoids interpreting CSS pixels as physical units or claiming screenshot pixel measurements that it does not perform.

## Verified deployment receipt · 1 January 2027

[Source revision a62f869](https://github.com/brajesh31-dev/aspect-ratio-specimen-cabinet/commit/a62f86989f569f5c6060da6a4893ccefb7f6b0fb) passed two Node model tests and eight actual Chromium journeys in the [Pages workflow](https://github.com/brajesh31-dev/aspect-ratio-specimen-cabinet/actions/runs/53171632670). [CodeQL](https://github.com/brajesh31-dev/aspect-ratio-specimen-cabinet/actions/runs/53171632658) extracted all four tracked JavaScript and both Actions files, and uploaded both analyses. Four security alert lists showed zero open alerts at review; this does not guarantee absence of defects. Independent tests of the published model passed 1,109,808 assertions across 158,544 bounded width, ratio, cap, min, max and fit configurations.

A separate live browser session measured the actual native layout with the original 600 × 400-pixel image. Actual image element bounds coincided with frame bounds; the concrete object dimensions in the final column are separately derived from the known intrinsic ratio and fit, not claimed as measured internal rendering geometry.

| Applied constraints | Measured frame | Unclamped height | Derived concrete object |
|---|---:|---:|---:|
| 4:3, 480px cap, max320, contain | 480 × 320 | 360 | 480 × 320 |
| 1:1, 320px cap, no max, contain | 320 × 320 | 320 | 320 × 213.3 |
| Same square with cover | 320 × 320 | 320 | 480 × 320 |
| 3:4, 320px cap, max240, cover | 320 × 240 | 426.7 | 360 × 240 |

Draft selections left the original native CSS unchanged until Apply. Undo restored the square-cover proof, and Reset restored the original landscape with zero reported measured box deviation throughout. No document horizontal overflow or site application errors were observed in this session. The hosted suite has additional mobile, reduced motion, and viewport resize checks.

[Open the deployed sizing bench](https://brajesh31-dev.github.io/aspect-ratio-specimen-cabinet/bench.html).

## Provenance

Original independent vector artwork and code. W3C CSS Box Sizing Level 4 and CSS Images Level 3 are technical references, Framer Stillroom listing broad object-first editorial hierarchy only. No copied source, images, fonts, real production or privacy data. See [model](docs/MODEL.md), [design](docs/DESIGN.md), [testing](docs/TESTING.md), [security](SECURITY.md).
