# Petrossoft Digital design system

## Positioning

AI product commercials, 3D miniature video ads, and web design and development.

## Idea

One play triangle, cut three times, makes the PS mark. Each cut stands for one service. The same triangle marks every choice, main button and result on the site.

## Color

| Token | Hex | Use |
|---|---|---|
| `--navy` | `#041e41` | Text, main button, dark sections |
| `--cyan` | `#00b4d7` | The S, the play triangle, selected state, link check sections |
| `--white` | `#ffffff` | Page ground, text on Navy |

Everything else in part 1 of `assets/site.css` is a tint or shade of these. Navy on Cyan is 6.7:1. Cyan on White is 2.5:1, so never use Cyan for text on White.

## Gradients and fades

Straight linear gradients only, built from Navy, Cyan, White and their shades. No radial glows, no blur and no new hues. Tokens are in part 1 of `assets/site.css`.

| Token | Direction | Use |
|---|---|---|
| `--g-ink` | 135 degrees | Dark sections: hero, sign language, footer, tray |
| `--g-live` | 135 degrees | Main button on Navy, link check band |
| `--g-paper` | Down | Soft light sections |
| `--fade-right` | Left to right | Keeps the headline readable over moving picture |
| `--fade-up` | Bottom to top | Same job on phones |
| `--fade-edges` | Both sides | Moving strips enter and leave softly |

The logo stays flat. The three fades are masks: the picture dissolves into whatever sits behind it, so there is no visible seam. Text sits on the faded side, never over the clear picture.

## Type

Geologica, open licence. Headings use weight 900 with the sharpness setting (`SHRP`) at 100, which cuts the letter ends to match the mark. Text uses weight 400 with sharpness at 0. Sentence case everywhere except the logo and service names.

## Logo

- 12 rows tall on a triangular grid. Vertical, horizontal and 30 degree lines only.
- The P stem and the S spine are the same thickness.
- Clear space on every side equals the P stem.
- On Navy the S and "DIGITAL" are Cyan. On White only the S is Cyan.
- Use the P and S together. Use the files in `brand/` and do not retype it.

## Shape

Square corners. The only other shape is the equilateral play triangle, `--play`.

## Reels

The reels are the picture of the offer. A showreel cut on the beat from the studio's own footage plays behind the headline. Footage keeps its natural colour. Panels meet in stepped bands of cyan light that sway slowly and fade downward, with a navy base and small rising lights. Leave out burnt-in captions, old logos and misspelled names. Sound starts only when the visitor asks. They also sit in a window beside each service and run along the footer. A triangle cut, the same as the logo, opens each service window. Visitors can pause the motion. Label concept work as concept work.

The "Send photos. Get an ad." section sits under the headline. It shows drawings until there are real photos, and real photos must be the ones the shown ad was made from.

## Miniature sets

Illustrations are drawn on the logo's 30 degree grid. The product is the largest thing in the scene and the crew is tiny. Use only Navy, Cyan, White and their shades. Skin is the one natural color. Present them as illustrations, never as client work.

## Components

| Component | Rule |
|---|---|
| Button `.btn` | Main action. Carries the play triangle |
| Button `.btn.live` | Main action on Navy |
| Button `.btn.quiet` | Second action. No triangle |
| Choice and node | Hollow square means not chosen. Play triangle means chosen |
| Live mark | Three triangles, one per service. Each turns Cyan when that service is added |
| Check block | Six triangles, one per check. White is fine, Navy is a cut, grey needs a closer look. In the report, Cyan shows what Petrossoft would put back |
| Field | Label always visible. Errors sit under the field and say how to fix it |

Every state is also written in words. Buttons are at least 48px tall.

## Writing

Say what the visitor sends, what they get and what to do next. No claims about results until there are results to show.

## Music

The showreel uses 8 bars at 118 BPM from "Gilded Lagos", made with Google Gemini. Cuts land on the beat, so a new track means re-cutting `work/showreel.mp4`.
