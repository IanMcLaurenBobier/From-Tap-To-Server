export interface AccentColorOption {
  id: string;
  name: string;
  hex: string;
}

export const ACCENT_COLORS: AccentColorOption[] = [
  { id: 'mint', name: 'Signal Mint', hex: '#79E6C1' },
  { id: 'amber', name: 'Amber Pulse', hex: '#E8B86D' },
  { id: 'cobalt', name: 'Cobalt Fiber', hex: '#73B3FA' },
  { id: 'coral', name: 'Coral Trace', hex: '#F08A78' },
  { id: 'lime', name: 'Phosphor Lime', hex: '#B8E986' },
];

export const DEFAULT_ACCENT_ID = 'mint';
