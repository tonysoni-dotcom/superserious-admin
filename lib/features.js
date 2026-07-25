// The "main tab" is the 3rd nav slot — single-select (features.mainTab). TACO is the
// default; picking another swaps that tab. Resolved in the app's app.config.js.
export const MAIN_TABS = [
  { key: 'taco', label: 'TACO', default: true, description: 'The TACO coach course (default 3rd tab).' },
  { key: 'marketplace', label: 'Marketplace', description: 'A product storefront as the 3rd tab.' },
];

// Standalone features — multi-select on/off flags (mirrors app/config/features.js).
// `wired` = the flag actually gates something in the app today.
export const STANDALONE_FEATURES = [
  { key: 'dinoBackground', label: 'Dino background', default: true, wired: true,
    description: 'Animated dino background. Turn OFF to use a solid theme.bg color (the dino sky otherwise covers it).' },
  { key: 'groupChat', label: 'Group chat', default: true, wired: true,
    description: 'Group conversations — the “New group” button in Chat.' },
  { key: 'gatherings', label: 'Gatherings', default: true, wired: false,
    description: 'Events / planning surface.' },
  { key: 'muse', label: 'Muse', default: true, wired: false,
    description: 'AI drafting / Daily Muse.' },
];
