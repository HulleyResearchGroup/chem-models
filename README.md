# chem-models

Rotatable 3D molecular models with symmetry elements, for embedding in Canvas.

| File | What it is |
| --- | --- |
| `viewer.html` | The model viewer. Each embed opens it as `viewer.html?k=CODE`, where the code says which molecule and elements to show. With no code it opens the first molecule for free exploration. |
| `molecules.js` | The molecule library: coordinates and symmetry elements. Add new molecules here. |
| `codec.js` | Reads the embed codes. |

Embed codes are made with the separate embed builder, which is not kept in this repository.

## Rules that keep existing embeds working

- Never rename or remove a molecule key (e.g. `water`) or an element `id` (e.g. `sv`) once it has been used in an embed. Adding new ones is always safe.
- Never change the key or the scrambling in `codec.js`.
- `viewer.html` loads 3Dmol.js at a pinned version (2.5.5); update it deliberately and check a few existing embeds afterwards.
