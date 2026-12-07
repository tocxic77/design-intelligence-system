/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './resources/views/**/*.blade.php',
    './resources/js/**/*.js',
    './resources/vue/**/*.vue',
  ],
  theme: {
    extend: {
      colors: {
        // Semantic color tokens
        bg: {
          primary: 'var(--color-bg-primary)',
          secondary: 'var(--color-bg-secondary)',
          tertiary: 'var(--color-bg-tertiary)',
          inverse: 'var(--color-bg-inverse)',
        },
        text: {
          primary: 'var(--color-text-primary)',
          secondary: 'var(--color-text-secondary)',
          muted: 'var(--color-text-muted)',
          inverse: 'var(--color-text-inverse)',
          link: 'var(--color-text-link)',
        },
        accent: {
          primary: 'var(--color-accent-primary)',
          'primary-hover': 'var(--color-accent-primary-hover)',
          secondary: 'var(--color-accent-secondary)',
        },
        border: {
          primary: 'var(--color-border-primary)',
          secondary: 'var(--color-border-secondary)',
          focus: 'var(--color-border-focus)',
        },
        status: {
          success: 'var(--color-status-success)',
          warning: 'var(--color-status-warning)',
          error: 'var(--color-status-error)',
          info: 'var(--color-status-info)',
        },
      },
      spacing: {
        'comp-xs': 'var(--spacing-comp-xs)',
        'comp-sm': 'var(--spacing-comp-sm)',
        'comp-md': 'var(--spacing-comp-md)',
        'comp-lg': 'var(--spacing-comp-lg)',
        'comp-xl': 'var(--spacing-comp-xl)',
        'layout-xs': 'var(--spacing-layout-xs)',
        'layout-sm': 'var(--spacing-layout-sm)',
        'layout-md': 'var(--spacing-layout-md)',
        'layout-lg': 'var(--spacing-layout-lg)',
        'layout-xl': 'var(--spacing-layout-xl)',
      },
      borderRadius: {
        'comp-xs': 'var(--radius-comp-xs)',
        'comp-sm': 'var(--radius-comp-sm)',
        'comp-md': 'var(--radius-comp-md)',
        'comp-lg': 'var(--radius-comp-lg)',
        'comp-xl': 'var(--radius-comp-xl)',
      },
      boxShadow: {
        'elev-1': 'var(--shadow-elev-1)',
        'elev-2': 'var(--shadow-elev-2)',
        'elev-3': 'var(--shadow-elev-3)',
        'elev-4': 'var(--shadow-elev-4)',
        'focus-ring': 'var(--shadow-focus-ring)',
      },
      fontFamily: {
        sans: ['var(--font-family-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-family-mono)', 'monospace'],
        heading: ['var(--font-family-heading)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': [
          'var(--font-size-display-xl)',
          {
            lineHeight: 'var(--line-height-display-xl)',
            letterSpacing: 'var(--letter-spacing-display-xl)',
            fontWeight: 'var(--font-weight-display-xl)',
          },
        ],
        'display-lg': [
          'var(--font-size-display-lg)',
          {
            lineHeight: 'var(--line-height-display-lg)',
            letterSpacing: 'var(--letter-spacing-display-lg)',
            fontWeight: 'var(--font-weight-display-lg)',
          },
        ],
        'display-md': [
          'var(--font-size-display-md)',
          {
            lineHeight: 'var(--line-height-display-md)',
            letterSpacing: 'var(--letter-spacing-display-md)',
            fontWeight: 'var(--font-weight-display-md)',
          },
        ],
        'heading-xl': [
          'var(--font-size-heading-xl)',
          {
            lineHeight: 'var(--line-height-heading-xl)',
            letterSpacing: 'var(--letter-spacing-heading-xl)',
            fontWeight: 'var(--font-weight-heading-xl)',
          },
        ],
        'heading-lg': [
          'var(--font-size-heading-lg)',
          {
            lineHeight: 'var(--line-height-heading-lg)',
            letterSpacing: 'var(--letter-spacing-heading-lg)',
            fontWeight: 'var(--font-weight-heading-lg)',
          },
        ],
        'heading-md': [
          'var(--font-size-heading-md)',
          {
            lineHeight: 'var(--line-height-heading-md)',
            letterSpacing: 'var(--letter-spacing-heading-md)',
            fontWeight: 'var(--font-weight-heading-md)',
          },
        ],
        'heading-sm': [
          'var(--font-size-heading-sm)',
          {
            lineHeight: 'var(--line-height-heading-sm)',
            letterSpacing: 'var(--letter-spacing-heading-sm)',
            fontWeight: 'var(--font-weight-heading-sm)',
          },
        ],
        'body-lg': [
          'var(--font-size-body-lg)',
          {
            lineHeight: 'var(--line-height-body-lg)',
            letterSpacing: 'var(--letter-spacing-body-lg)',
            fontWeight: 'var(--font-weight-body-lg)',
          },
        ],
        'body-md': [
          'var(--font-size-body-md)',
          {
            lineHeight: 'var(--line-height-body-md)',
            letterSpacing: 'var(--letter-spacing-body-md)',
            fontWeight: 'var(--font-weight-body-md)',
          },
        ],
        'body-sm': [
          'var(--font-size-body-sm)',
          {
            lineHeight: 'var(--line-height-body-sm)',
            letterSpacing: 'var(--letter-spacing-body-sm)',
            fontWeight: 'var(--font-weight-body-sm)',
          },
        ],
        caption: [
          'var(--font-size-caption)',
          {
            lineHeight: 'var(--line-height-caption)',
            letterSpacing: 'var(--letter-spacing-caption)',
            fontWeight: 'var(--font-weight-caption)',
          },
        ],
      },
      transitionDuration: {
        fast: 'var(--duration-fast)',
        normal: 'var(--duration-normal)',
        slow: 'var(--duration-slow)',
      },
      transitionTimingFunction: {
        'ease-in': 'var(--ease-in)',
        'ease-out': 'var(--ease-out)',
        'ease-in-out': 'var(--ease-in-out)',
      },
      zIndex: {
        dropdown: 'var(--z-index-dropdown)',
        sticky: 'var(--z-index-sticky)',
        modal: 'var(--z-index-modal)',
        popover: 'var(--z-index-popover)',
        tooltip: 'var(--z-index-tooltip)',
        toast: 'var(--z-index-toast)',
      },
      maxWidth: {
        narrow: 'var(--max-width-narrow)',
        read: 'var(--max-width-read)',
        standard: 'var(--max-width-standard)',
        wide: 'var(--max-width-wide)',
        full: 'var(--max-width-full)',
      },
    },
  },
  plugins: [],
};
