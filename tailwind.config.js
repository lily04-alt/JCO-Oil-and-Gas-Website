/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'refinery-noon': '#EEF2F5',
        'cloud-steel': '#D6DEE6',
        surface: '#FFFFFF',
        navy: { DEFAULT: '#081848', 900: '#05143F', 950: '#001541' },
        'steel-blue': '#1D3C8A',
        'brushed-steel': '#5F6E7D',
        'flare-orange': { DEFAULT: '#F86808', dark: '#C25200' },
        'hazard-amber': '#F8A808',
        'blueprint-cyan': '#3B6FD0',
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
        glow: '0 0 0 1px rgba(248, 104, 8,.4), 0 8px 30px -6px rgba(248, 104, 8,.65)',
        panel: '0 30px 80px -30px rgba(5, 20, 63,.45)',
      },
    },
  },
  plugins: [],
};
