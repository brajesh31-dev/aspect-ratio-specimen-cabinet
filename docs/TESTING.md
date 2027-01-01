# Verification

Independent 30,096 bounded model combinations, known clipping and fit examples. Eight browser journeys use actual computed aspect-ratio, min/max/cap, frame/image bounding boxes, natural dimensions and object-fit, draft/Apply, keyboard/touch, resize, Undo/Reset/archive, 404 and document fit. Browser geometry does not claim pixel-level screenshot analysis. Actual hosted verification and a separate live geometry proof follow.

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
