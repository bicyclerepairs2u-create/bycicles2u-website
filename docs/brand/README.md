# Brand options

Logo, colour, font and texture options for Bicycles2U. Nothing here is used by the site yet, and no final logo has been picked.

- `project/`: one HTML file per option, plus `canvas.json`, which lays them out. `R2-*` files are round 2.
- `tex/`: the seven background textures
- `gen.js`, `gen2.js`, `tex.js`: scripts that generate the options and textures
- `sketches/`: the first nine logo sketches

The leading options are **Mix 5** (`project/R2-Mix-5.dc.html`: five-arm chainring, navy and cyan, hot pink accent) and **Mix 4** (`project/R2-Mix-4.dc.html`: rising ring on a pink and blue fade).

The option files load textures from the design board (`/_blob/...`), so textures don't show when a file is opened directly. To see them, run from the repo root (both rewrite `project/`):

    node docs/brand/gen.js
    LOCAL=1 node docs/brand/gen2.js

Then open `docs/brand/q*.html`. Those previews are git-ignored. Don't commit `project/` after a `LOCAL=1` run.

Once a logo is picked: export SVG and PNG files, replace the logo on the site, and regenerate the share images with `scripts/generate-og-images.tsx`.
