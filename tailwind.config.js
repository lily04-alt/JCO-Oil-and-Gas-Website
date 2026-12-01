/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'refinery-noon': '#EEF2F5',
        'cloud-steel': '#D6DEE6',
        surface: '#FFFFFF',
        navy: { DEFAULT: '#0E2A47', 900: '#081B30', 950: '#05111F' },
        'steel-blue': '#1F4E79',
        'brushed-steel': '#5F6E7D',
        'flare-orange': { DEFAULT: '#E8611A', dark: '#C94F10' },
        'hazard-amber': '#F2B200',
        'blueprint-cyan': '#2A8FC7',
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'Arial Narrow', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        hero: ['clamp(44px, 6vw, 104px)', { lineHeight: '0.95', letterSpacing: '-0.01em' }],
        support: ['clamp(22px, 2.4vw, 32px)', { lineHeight: '1.2' }],
        section: ['clamp(32px, 4vw, 52px)', { lineHeight: '1.02' }],
        'card-title': ['clamp(24px, 2vw, 28px)', { lineHeight: '1.1' }],
        'eq-name': ['19px', { lineHeight: '1.25', fontWeight: '600' }],
        body: ['17px', { lineHeight: '1.6' }],
        caption: ['14.5px', { lineHeight: '1.5' }],
        eyebrow: ['12px', { lineHeight: '1.4', letterSpacing: '0.12em' }],
        button: ['15px', { lineHeight: '1', letterSpacing: '0.06em' }],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(232,97,26,.4), 0 8px 30px -6px rgba(232,97,26,.65)',
        panel: '0 30px 80px -30px rgba(8,27,48,.45)',
      },
    },
  },
  plugins: [],
};
