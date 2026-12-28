/** Metres from Lake Superior down to the lower St. Mary's River: 21 feet. */
export const DROP = 6.4;

// `fill` and `empty` are minutes, as the Corps of Engineers gives them for its two locks; the small Canadian lock is assumed alike.
// Lock chambers with their mitre gates. Each gate is mapped as [one wall, the point where the leaves meet, other wall];
// the point always faces the higher water, so the lake holds the gate shut.
export const LOCKS = {
  sault: [
    { name: 'Poe Lock', fill: 12, empty: 10, gates: [[46.50270, -84.35462, 46.50285, -84.35471, 46.50301, -84.35462], [46.50291, -84.34951, 46.50306, -84.34960, 46.50321, -84.34955]] },
    { name: 'MacArthur Lock', fill: 8, empty: 7, gates: [[46.50219, -84.35260, 46.50229, -84.35265, 46.50240, -84.35259], [46.50228, -84.34886, 46.50239, -84.34891, 46.50251, -84.34885]] },
    { name: 'Sault Ste. Marie Canal', small: true, fill: 8, empty: 7, gates: [[46.51283, -84.35090, 46.51290, -84.35096, 46.51298, -84.35089], [46.51280, -84.34978, 46.51289, -84.34985, 46.51296, -84.34977]] },
  ],
};
