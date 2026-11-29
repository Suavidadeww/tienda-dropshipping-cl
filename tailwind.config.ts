import type { Config } from 'tailwindcss';

/**
 * Paleta ÚNICA do projeto. Não adicionar cores novas sem autorização.
 *
 * Regra de contraste (inviolável):
 * - Verde neon #39FF14 NUNCA como texto sobre fundo branco.
 * - Neon é permitido como: fundo de botão/badge (com texto preto) ou
 *   texto/ícone/linha sobre fundo preto (#0A0A0A).
 */
const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
    './config/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0A0A0A',
        'ink-soft': '#141414',
        paper: '#FFFFFF',
        neon: {
          DEFAULT: '#39FF14',
          hover: '#2EDB10',
        },
        line: {
          light: '#E5E5E5',
          dark: '#262626',
        },
        muted: '#737373',
        surface: {
          light: '#F5F5F5',
          dark: '#141414',
        },
      },
      fontFamily: {
        display: ['var(--font-space-grotesk)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '16px',
        control: '12px',
      },
      maxWidth: {
        shell: '1200px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(10, 10, 10, 0.04)',
        lift: '0 8px 24px rgba(10, 10, 10, 0.08)',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
