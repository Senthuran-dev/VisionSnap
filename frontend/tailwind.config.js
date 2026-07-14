/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  
  theme: {
    extend: {
      "colors": {
                        "on-secondary-fixed": "#001e2f",
                        "on-error": "#ffffff",
                        "tertiary-container": "#b55d00",
                        "outline-variant": "#c7c4d7",
                        "on-tertiary-container": "#fffbff",
                        "surface": "#fcf8ff",
                        "primary-container": "#6063ee",
                        "on-secondary-container": "#004666",
                        "on-primary": "#ffffff",
                        "secondary-container": "#39b8fd",
                        "tertiary-fixed-dim": "#ffb783",
                        "surface-variant": "#e4e1ed",
                        "surface-tint": "#494bd6",
                        "on-primary-fixed": "#07006c",
                        "surface-container-highest": "#e4e1ed",
                        "secondary-fixed": "#c9e6ff",
                        "error": "#ba1a1a",
                        "on-surface-variant": "#464554",
                        "surface-bright": "#fcf8ff",
                        "on-primary-fixed-variant": "#2f2ebe",
                        "surface-container": "#efecf8",
                        "tertiary": "#904900",
                        "primary": "#4648d4",
                        "inverse-on-surface": "#f2effb",
                        "secondary-fixed-dim": "#89ceff",
                        "primary-fixed-dim": "#c0c1ff",
                        "on-error-container": "#93000a",
                        "on-background": "#1b1b23",
                        "primary-fixed": "#e1e0ff",
                        "secondary": "#006591",
                        "on-tertiary-fixed": "#301400",
                        "inverse-primary": "#c0c1ff",
                        "on-surface": "#1b1b23",
                        "surface-dim": "#dbd8e4",
                        "outline": "#767586",
                        "on-primary-container": "#fffbff",
                        "on-tertiary": "#ffffff",
                        "on-secondary-fixed-variant": "#004c6e",
                        "surface-container-low": "#f5f2fe",
                        "on-tertiary-fixed-variant": "#703700",
                        "surface-container-lowest": "#ffffff",
                        "error-container": "#ffdad6",
                        "tertiary-fixed": "#ffdcc5",
                        "inverse-surface": "#303038",
                        "background": "#fcf8ff",
                        "surface-container-high": "#e9e6f3",
                        "on-secondary": "#ffffff",
                        "success": "#059669",             /* emerald-600 */
                        "on-success": "#ffffff",          /* white */
                        "success-container": "#ecfdf5",   /* emerald-50 */
                        "on-success-container": "#047857",/* emerald-700 */
                        "warning": "#d97706",             /* amber-600 */
                        "on-warning": "#ffffff",          /* white */
                        "warning-container": "#fef3c7",   /* amber-100 */
                        "on-warning-container": "#b45309" /* amber-700 */
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "xl": "32px",
                        "md": "16px",
                        "lg": "24px",
                        "base": "4px",
                        "xxl": "48px",
                        "gutter": "24px",
                        "xs": "8px",
                        "container-max": "1280px",
                        "sm": "12px"
                    },
                    "fontFamily": {
                        "display-lg": ["Inter", "sans-serif"],
                        "headline-md": ["Inter", "sans-serif"],
                        "headline-lg": ["Inter", "sans-serif"],
                        "body-sm": ["Inter", "sans-serif"],
                        "body-md": ["Inter", "sans-serif"],
                        "body-lg": ["Inter", "sans-serif"],
                        "label-md": ["Inter", "sans-serif"],
                        "label-sm": ["Inter", "sans-serif"],
                        "headline-lg-mobile": ["Inter", "sans-serif"]
                    },
                    "fontSize": {
                        "display-lg": ["48px", { "lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "headline-md": ["24px", { "lineHeight": "32px", "fontWeight": "600" }],
                        "headline-lg": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "600" }],
                        "body-sm": ["14px", { "lineHeight": "20px", "fontWeight": "400" }],
                        "body-md": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                        "body-lg": ["18px", { "lineHeight": "28px", "fontWeight": "400" }],
                        "label-md": ["14px", { "lineHeight": "20px", "letterSpacing": "0.05em", "fontWeight": "600" }],
                        "label-sm": ["12px", { "lineHeight": "16px", "fontWeight": "500" }],
                        "headline-lg-mobile": ["24px", { "lineHeight": "32px", "letterSpacing": "-0.01em", "fontWeight": "600" }]
                    }
                }
            }
        }
