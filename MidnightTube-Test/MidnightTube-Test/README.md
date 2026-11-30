# MidnightTube Test

A minimal TizenBrew site-modification module to test whether a separate mod can inject CSS into the TizenTube YouTube TV page.

## What it does
- Adds a temporary `MIDNIGHT CSS LOADED` badge in the top-right corner.
- Applies a subtle dark background to the document.
- Adds a purple focus outline to `:focus-visible` elements.

It intentionally does **not** attempt to restyle the navigation bar yet because the actual TV DOM/selectors have not been inspected.

## Important
The `websiteURL` matches the current TizenTube package URL observed in its upstream `package.json`. TizenBrew's documentation defines `packageType: "mods"`, `websiteURL`, and `main` for site modifications.

This is a test scaffold, not a confirmed compatible install. TizenBrew may not allow a second mod to target the same URL while TizenTube is installed. If the installer rejects it or it replaces TizenTube, cancel/remove it and keep the original TizenTube installation.

## Files
- `package.json`
- `inject.js`

## Next step
After the module loads, check whether the badge appears. If it does, inspect the actual TV DOM and replace the conservative test CSS with selectors confirmed from that page.
