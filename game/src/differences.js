// Difference data for every scene, in panel coordinates (580 x 540).
// Each painter reads the active id set: the original panel paints with an
// empty set, the altered panel with every id below switched on.

export const LEVELS = [
  {
    id: 'harbor', name: 'Harbor at Dusk', painter: 'harbor', par: 75,
    blurb: 'Boats, gulls and a striped lighthouse',
    diffs: [
      { id: 'sun', x: 118, y: 112, r: 40, label: 'The sun shrank' },
      { id: 'gull', x: 338, y: 84, r: 30, label: 'A gull flew away' },
      { id: 'lighthouse', x: 493, y: 196, r: 38, label: 'Lighthouse stripes turned teal' },
      { id: 'sailflag', x: 216, y: 318, r: 32, label: 'The sail flag vanished' },
      { id: 'buoy', x: 428, y: 446, r: 32, label: 'The buoy changed colour' },
    ],
  },
  {
    id: 'cabin', name: 'Cozy Cabin', painter: 'cabin', par: 110,
    blurb: 'Firelight, a cat and a ticking clock',
    diffs: [
      { id: 'moon', x: 96, y: 104, r: 34, label: 'The moon moved' },
      { id: 'clock', x: 292, y: 96, r: 36, label: 'The clock tells a new time' },
      { id: 'picture', x: 438, y: 108, r: 38, label: 'The painting lost its sun' },
      { id: 'book', x: 512, y: 252, r: 30, label: 'A book changed colour' },
      { id: 'flame', x: 452, y: 368, r: 38, label: 'The fire burned lower' },
      { id: 'cat', x: 196, y: 452, r: 38, label: 'The cat lost its patch' },
      { id: 'mug', x: 330, y: 430, r: 30, label: 'A mug went missing' },
    ],
  },
  {
    id: 'market', name: 'Market Street', painter: 'market', par: 150,
    blurb: 'Striped awnings and crates of fruit',
    diffs: [
      { id: 'bunting', x: 290, y: 66, r: 34, label: 'A bunting flag is gone' },
      { id: 'sign', x: 96, y: 150, r: 34, label: 'The bakery sign changed' },
      { id: 'window', x: 486, y: 138, r: 32, label: 'A window went dark' },
      { id: 'awning', x: 150, y: 238, r: 40, label: 'An awning changed colour' },
      { id: 'balloons', x: 530, y: 262, r: 36, label: 'A balloon popped' },
      { id: 'apples', x: 118, y: 392, r: 36, label: 'The apples turned green' },
      { id: 'flowers', x: 300, y: 404, r: 36, label: 'The tulips changed colour' },
      { id: 'bread', x: 452, y: 392, r: 36, label: 'A loaf is missing' },
      { id: 'cat', x: 372, y: 486, r: 34, label: 'The market cat wandered off' },
    ],
  },
  {
    id: 'garden', name: 'Botanical Garden', painter: 'garden', par: 210,
    blurb: 'Glasshouse, fountain and twelve secrets',
    diffs: [
      { id: 'butterfly', x: 92, y: 96, r: 30, label: 'A butterfly fluttered away' },
      { id: 'domeflag', x: 290, y: 62, r: 30, label: 'The dome flag changed colour' },
      { id: 'treetop', x: 500, y: 120, r: 36, label: 'Apples ripened in the tree' },
      { id: 'rosearch', x: 116, y: 238, r: 34, label: 'Roses bloomed white' },
      { id: 'glasspane', x: 290, y: 214, r: 34, label: 'A glass pane caught the light' },
      { id: 'sunflower', x: 478, y: 268, r: 34, label: 'A sunflower turned away' },
      { id: 'fountain', x: 290, y: 356, r: 38, label: 'The fountain spray grew' },
      { id: 'benchbook', x: 104, y: 402, r: 32, label: 'A book appeared on the bench' },
      { id: 'tulips', x: 196, y: 462, r: 34, label: 'Tulips changed colour' },
      { id: 'gnome', x: 408, y: 452, r: 32, label: 'The gnome lost his hat' },
      { id: 'pond', x: 500, y: 478, r: 34, label: 'A lily bloomed on the pond' },
      { id: 'wateringcan', x: 70, y: 494, r: 30, label: 'The watering can moved' },
    ],
  },
];
