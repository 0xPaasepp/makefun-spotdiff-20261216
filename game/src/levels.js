// Three twin conservatories. Each difference is one slot the renderer
// flips on the right-hand panel: moon, lantern, bloom, cat, clock,
// butterfly and pot. Positions move and palettes deepen per level,
// so the same seven kinds of trick never sit in the same place twice.
export const LEVELS = [
  {
    name: 'I · First Moonrise', time: 210,
    sky: ['#12365c', '#2b6a7d', '#bfe3d0'], glass: 'rgba(190,235,255,.20)',
    leaf: ['#2e8b57', '#46b96f', '#8fd694'], bloom: '#ff7fa5', bloomAlt: '#6fb7ff',
    wood: '#6b4632', stone: '#8fa6a0', glow: '#ffd98a', accent: '#ffb3c7',
    diffs: [
      { slot: 'moon', x: 472, y: 84, r: 42, label: 'The moon changed its face' },
      { slot: 'lantern', x: 112, y: 158, r: 40, label: 'A lantern went dark' },
      { slot: 'bloom', x: 176, y: 382, r: 44, label: 'One bloom changed colour' },
      { slot: 'cat', x: 438, y: 462, r: 48, label: 'The cat fell asleep' },
      { slot: 'clock', x: 292, y: 128, r: 42, label: 'The clock jumped ahead' },
      { slot: 'butterfly', x: 356, y: 232, r: 40, label: 'A butterfly slipped away' },
      { slot: 'pot', x: 88, y: 474, r: 44, label: 'A pot lost its stripe' },
    ],
  },
  {
    name: 'II · Amber Hour', time: 195,
    sky: ['#2a2350', '#7a4a6d', '#f2c48d'], glass: 'rgba(255,214,170,.18)',
    leaf: ['#7a8b2e', '#c98a2d', '#e8b84b'], bloom: '#ff9e57', bloomAlt: '#c77dff',
    wood: '#5d3a2a', stone: '#a08b7a', glow: '#ffbe6e', accent: '#ffd166',
    diffs: [
      { slot: 'moon', x: 104, y: 78, r: 42, label: 'The moon turned full' },
      { slot: 'lantern', x: 470, y: 166, r: 40, label: 'A lantern went dark' },
      { slot: 'bloom', x: 404, y: 388, r: 44, label: 'One bloom changed colour' },
      { slot: 'cat', x: 150, y: 466, r: 48, label: 'The cat fell asleep' },
      { slot: 'clock', x: 292, y: 118, r: 42, label: 'The clock jumped ahead' },
      { slot: 'butterfly', x: 222, y: 244, r: 40, label: 'A butterfly slipped away' },
      { slot: 'pot', x: 494, y: 478, r: 44, label: 'A pot lost its stripe' },
    ],
  },
  {
    name: 'III · Deep Winter Glass', time: 180,
    sky: ['#081a38', '#173f63', '#9fd8e8'], glass: 'rgba(205,240,255,.24)',
    leaf: ['#1f6f5b', '#2f9e7e', '#bfe8d8'], bloom: '#e8f6ff', bloomAlt: '#ff5d8f',
    wood: '#4c3428', stone: '#7d97a8', glow: '#ffe9a8', accent: '#a8e6ff',
    diffs: [
      { slot: 'moon', x: 292, y: 72, r: 42, label: 'The moon changed its face' },
      { slot: 'lantern', x: 292, y: 196, r: 40, label: 'A lantern went dark' },
      { slot: 'bloom', x: 96, y: 360, r: 44, label: 'One bloom changed colour' },
      { slot: 'cat', x: 292, y: 470, r: 48, label: 'The cat fell asleep' },
      { slot: 'clock', x: 486, y: 126, r: 42, label: 'The clock jumped ahead' },
      { slot: 'butterfly', x: 452, y: 286, r: 40, label: 'A butterfly slipped away' },
      { slot: 'pot', x: 196, y: 482, r: 44, label: 'A pot lost its stripe' },
    ],
  },
];
