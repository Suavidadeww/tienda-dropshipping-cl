import type { Config } from 'tailwindcss';

/**
 * ============================================================
 * DESIGN TOKENS — fonte única do sistema visual
 * ============================================================
 * Paleta inalterada desde a Parte 1. Nenhuma cor nova foi adicionada:
 * os valores "semânticos" abaixo são APENAS alias para as 8 cores
 * já definidas (ver app/globals.css).
 *
 * Regra de contraste (inviolável):
 * - #39FF14 sobre #FFFFFF = 1,36:1 → PROIBIDO como texto sobre branco.
 * - #39FF14 sobre #0A0A0A = 15,49:1 → liberado como texto/ícone/linha.
 * - Texto sobre fundo neon sempre #0A0A0A (15,49:1).
 * ============================================================
 */
const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
    './config/**/*.{ts,tsx}',
  ],

  theme: {
    /**
     * Breakpoints canônicos do projeto.
     * 360 é o menor viewport suportado; abaixo disso não existe layout dedicado.
     */
    screens: {
      xs: '360px',
      sm: '768px',
      md: '1024px',
      lg: '1280px',
      xl: '1536px',
    },

    extend: {
      colors: {
        /* ---------- Paleta base (inalterável) ---------- */
        ink: {
          DEFAULT: '#0A0A0A',
          soft: '#141414',
        },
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

        /* ---------- Tokens semânticos (reagem a .surface-light / .surface-dark) ---------- */
        base: 'var(--ds-base)',
        content: 'var(--ds-content)',
        'content-muted': 'var(--ds-content-muted)',
        'content-faint': 'var(--ds-content-faint)',
        subtle: 'var(--ds-subtle)',
        edge: 'var(--ds-edge)',
        'edge-strong': 'var(--ds-edge-strong)',
        inverse: 'var(--ds-inverse)',
        'inverse-content': 'var(--ds-inverse-content)',
        accent: 'var(--ds-accent)',
        'accent-hover': 'var(--ds-accent-hover)',
        'accent-content': 'var(--ds-accent-content)',
      },

      fontFamily: {
        display: ['var(--font-space-grotesk)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },

      /* 12px = controles (inputs, botões) · 16px = cards e superfícies */
      borderRadius: {
        card: 'var(--ds-radius-card)',
        control: 'var(--ds-radius-control)',
        pill: 'var(--ds-radius-pill)',
      },

      /* Escala de 4px. 18 = 72px (seção), 22 = 88px (hero), 30 = 120px */
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        30: '7.5rem',
      },

      maxWidth: {
        shell: '1200px',
      },

      boxShadow: {
        card: '0 1px 2px rgba(10, 10, 10, 0.04)',
        lift: '0 8px 24px rgba(10, 10, 10, 0.08)',
        overlay: '0 24px 64px rgba(10, 10, 10, 0.32)',
      },

      /* Motion: 150–250ms. Nada acima disso. */
      transitionDuration: {
        fast: '150ms',
        DEFAULT: '200ms',
        slow: '250ms',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },

      keyframes: {
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'fade-out': {
          from: { opacity: '1' },
          to: { opacity: '0' },
        },
        'slide-in-right': {
          from: { transform: 'translateX(100%)' },
          to: { transform: 'translateX(0)' },
        },
        'slide-in-bottom': {
          from: { transform: 'translateY(100%)' },
          to: { transform: 'translateY(0)' },
        },
        'scale-in': {
          from: { opacity: '0', transform: 'scale(0.97)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.55' },
        },
        /* Expande/colapsa usando a altura real medida pelo Radix. */
        'accordion-down': {
          from: { height: '0', opacity: '0' },
          to: { height: 'var(--radix-accordion-content-height)', opacity: '1' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)', opacity: '1' },
          to: { height: '0', opacity: '0' },
        },
      },

      animation: {
        shimmer: 'shimmer 1.6s infinite',
        'fade-in': 'fade-in 200ms cubic-bezier(0.22, 1, 0.36, 1)',
        'fade-out': 'fade-out 150ms cubic-bezier(0.22, 1, 0.36, 1)',
        'slide-in-right': 'slide-in-right 250ms cubic-bezier(0.22, 1, 0.36, 1)',
        'slide-in-bottom': 'slide-in-bottom 250ms cubic-bezier(0.22, 1, 0.36, 1)',
        'scale-in': 'scale-in 200ms cubic-bezier(0.22, 1, 0.36, 1)',
        'pulse-soft': 'pulse-soft 1.6s ease-in-out infinite',
        'accordion-down': 'accordion-down 200ms cubic-bezier(0.22, 1, 0.36, 1)',
        'accordion-up': 'accordion-up 150ms cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },

  plugins: [],
};

export default config;
