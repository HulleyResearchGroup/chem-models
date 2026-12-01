/* chem-models molecule library
 *
 * Each molecule:
 *   name        shown in the builder (and in the viewer's screen-reader text when labels are on)
 *   xyz         coordinates in ångströms, XYZ format; +y points up on screen
 *   view        starting orientation: tilt toward the viewer and turn about the vertical (degrees)
 *   zoom        optional; how much to zoom in after fitting the atoms (default 1.6)
 *   size        optional; half-width of the drawn planes in Å (default: fits the molecule)
 *   elements    symmetry elements:
 *                 plane  – give its normal vector
 *                 axis   – give its direction
 *                 point  – an inversion centre
 *               Each passes through the centre of the atoms unless you add  point: [x, y, z].
 *               The label is what students see.
 *
 * IMPORTANT: never rename or remove a molecule key (e.g. "water") or an element id
 * (e.g. "sv") once it has been used in an embed code — the codes refer to them by name.
 * Adding new molecules and new elements is always safe.
 */
window.CHEM_MOLECULES = {

  water: {
    name: 'Water (H₂O)',
    xyz: `3
water
O   0.000   0.000   0.000
H   0.757  -0.586   0.000
H  -0.757  -0.586   0.000`,
    view: { tilt: 15, turn: -35 },
    elements: [
      { id: 'C2',  type: 'axis',  label: 'C₂',  dir:    [0, 1, 0] },
      { id: 'sv',  type: 'plane', label: 'σv',  normal: [1, 0, 0] },   // perpendicular to the molecule; swaps the H atoms
      { id: 'sv2', type: 'plane', label: 'σv′', normal: [0, 0, 1] },   // the molecular plane
    ],
  },

};
