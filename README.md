# chem-models

Rotatable 3D molecular models with symmetry elements, for embedding in Canvas.

| File | What it is |
| --- | --- |
| `viewer.html` | The model viewer. Each embed opens it as `viewer.html?k=CODE`, where the code says which molecule and elements to show. With no code it opens water for free exploration. |
| `molecules.js` | The molecule library: coordinates and every symmetry element, grouped into classes (e.g. the four C₃ axes of CH₄). |
| `codec.js` | Reads the embed codes. |

Embed codes are made with the separate embed builder, which is not kept in this repository.

## How elements are drawn

- Rotation axes: dashed lines. Improper axes (Sₙ): finer dotted lines with a small disc at the centre for the reflection part.
- Mirror planes: translucent discs. Inversion centre: a small sphere (a halo when an atom sits at the centre).
- Infinite groups (C∞v, D∞h): the ∞σv planes and ∞C₂ axes are shown as one representative that sweeps continuously around the molecular axis (held still for visitors who prefer reduced motion).

## Rules that keep existing embeds working

- Never rename or remove a molecule key (e.g. `water`) or an element `id`/`cls` (e.g. `sv`, `C3.2`) once it has been used in an embed. Adding new ones is always safe.
- Never change the key or the scrambling in `codec.js`.
- `viewer.html` loads 3Dmol.js at a pinned version (2.5.5); update it deliberately and check a few existing embeds afterwards.
