import tailwindcssAnimate from "tailwindcss-animate";

/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ["class"],
    content: [
        "./pages/**/*.{ts,tsx}",
        "./components/**/*.{ts,tsx}",
        "./app/**/*.{ts,tsx}",
        "./src/**/*.{ts,tsx}",
    ],
    prefix: "",
    theme: {
        container: {
            center: true,
            padding: '1.5rem',
            screens: {
                '2xl': '1180px'
            }
        },
        extend: {
            colors: {
                border: 'hsl(var(--border))',
                input: 'hsl(var(--input))',
                ring: 'hsl(var(--ring))',
                background: 'hsl(var(--background))',
                foreground: 'hsl(var(--foreground))',
                primary: {
                    DEFAULT: 'hsl(var(--primary))',
                    foreground: 'hsl(var(--primary-foreground))'
                },
                secondary: {
                    DEFAULT: 'hsl(var(--secondary))',
                    foreground: 'hsl(var(--secondary-foreground))'
                },
                destructive: {
                    DEFAULT: 'hsl(var(--destructive))',
                    foreground: 'hsl(var(--destructive-foreground))'
                },
                muted: {
                    DEFAULT: 'hsl(var(--muted))',
                    foreground: 'hsl(var(--muted-foreground))'
                },
                accent: {
                    DEFAULT: 'hsl(var(--accent))',
                    foreground: 'hsl(var(--accent-foreground))'
                },
                popover: {
                    DEFAULT: 'hsl(var(--popover))',
                    foreground: 'hsl(var(--popover-foreground))'
                },
                card: {
                    DEFAULT: 'hsl(var(--card))',
                    foreground: 'hsl(var(--card-foreground))'
                },
                /* Direct Design System Brand Tokens */
                brand: {
                    bg: 'var(--bg)',
                    surface: 'var(--surface)',
                    'surface-2': 'var(--surface-2)',
                    text: 'var(--text)',
                    'text-2': 'var(--text-2)',
                    muted: 'var(--muted)',
                    border: 'var(--border)',
                    'border-strong': 'var(--border-strong)',
                    green: 'var(--green)',
                    'green-bright': 'var(--green-bright)',
                    'green-soft': 'var(--green-soft)',
                    'green-dark': 'var(--green-dark)',
                    info: 'var(--info)',
                    warning: 'var(--warning)',
                    error: 'var(--error)'
                }
            },
            borderRadius: {
                sm: 'var(--radius-sm)',
                md: 'var(--radius-md)',
                lg: 'var(--radius-lg)',
                xl: 'var(--radius-xl)'
            },
            boxShadow: {
                sm: 'var(--shadow-sm)',
                md: 'var(--shadow-md)',
                lg: 'var(--shadow-lg)'
            },
            keyframes: {
                'accordion-down': {
                    from: { height: '0' },
                    to: { height: 'var(--radix-accordion-content-height)' }
                },
                'accordion-up': {
                    from: { height: 'var(--radix-accordion-content-height)' },
                    to: { height: '0' }
                },
                'fade-in': {
                    from: { opacity: '0' },
                    to: { opacity: '1' }
                },
                'fade-up': {
                    from: { opacity: '0', transform: 'translateY(10px)' },
                    to: { opacity: '1', transform: 'translateY(0)' }
                },
                'slide-in-right': {
                    from: { transform: 'translateX(100%)' },
                    to: { transform: 'translateX(0)' }
                },
                'atlas-pulse': {
                    '0%, 100%': { transform: 'scale(1)' },
                    '50%': { transform: 'scale(1.1)' }
                },
                'atlas-float': {
                    '0%, 100%': { transform: 'translateY(4px)' },
                    '50%': { transform: 'translateY(-8px)' }
                },
                'atlas-spin': {
                    to: { transform: 'rotate(360deg)' }
                },
                'cursor-breath': {
                    '0%, 100%': { transform: 'scale(0.9)', opacity: '0.5' },
                    '50%': { transform: 'scale(1.1)', opacity: '1' }
                }
            },
            animation: {
                'accordion-down': 'accordion-down 0.2s ease-out',
                'accordion-up': 'accordion-up 0.2s ease-out',
                'fade-in': 'fade-in 0.6s ease-out',
                'fade-up': 'fade-up 0.5s ease-out',
                'slide-in-right': 'slide-in-right 0.3s ease-out',
                'pulse-slow': 'atlas-pulse 2s ease-in-out infinite',
                'float': 'atlas-float 3s ease-in-out infinite',
                'spin-slow': 'atlas-spin 20s linear infinite'
            },
            fontFamily: {
                sans: ["'Plus Jakarta Sans'", "system-ui", "-apple-system", "sans-serif"],
                display: ["'Plus Jakarta Sans'", "system-ui", "-apple-system", "sans-serif"],
                serif: ["'Instrument Serif'", "Georgia", "serif"],
                mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "'JetBrains Mono'", "monospace"],
            }
        }
    },
    plugins: [tailwindcssAnimate],
};
