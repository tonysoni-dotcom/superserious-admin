// Known app feature flags (mirrors app/config/features.js FEATURE_DEFAULTS). Keep in
// sync as features are added/wired in the app. `wired` = the flag actually gates
// something in the app today; unwired flags are placeholders for upcoming wiring.
export const FEATURES = [
  { key: 'groupChat', label: 'Group chat', default: true, wired: true,
    description: 'Group conversations — the “New group” button in Chat.' },
  { key: 'gatherings', label: 'Gatherings', default: true, wired: false,
    description: 'Events / planning surface.' },
  { key: 'muse', label: 'Muse', default: true, wired: false,
    description: 'AI drafting / Daily Muse.' },
  { key: 'taco', label: 'TACO', default: true, wired: false,
    description: 'The TACO coach course.' },
];
