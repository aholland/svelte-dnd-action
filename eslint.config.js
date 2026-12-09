import js from '@eslint/js';

// A dndzone can live in another window than the one that loaded the library (a same-origin iframe, a popup or an
// Electron window). Work for a zone uses the zone's own window and document, from getWindowOf in src/helpers/util.js or
// from an element's ownerDocument, rather than the loading window's globals.
// (Ported from upstream's .eslintrc.js, which this fork replaced with this flat config.)
const LOADING_WINDOW_GLOBALS = [
    'window',
    'document',
    'self',
    'globalThis',
    'top',
    'parent',
    'frames',
    'setTimeout',
    'clearTimeout',
    'setInterval',
    'clearInterval',
    'requestAnimationFrame',
    'cancelAnimationFrame',
    'getComputedStyle',
    'matchMedia',
    'innerWidth',
    'innerHeight',
    'scrollX',
    'scrollY',
    'pageXOffset',
    'pageYOffset',
    'Event',
    'CustomEvent',
    'MouseEvent',
    'KeyboardEvent',
    'FocusEvent',
    'TouchEvent'
];

export default [
    // Include recommended rules
    js.configs.recommended,
    
    // Global ignores
    {
        ignores: [
            'node_modules/**',
            'dist/**',
            'examples/**',
            'cypress/**',
            'scripts/**',
            'tests/**',
            'playwright-report/**',
            '*.config.js',
            '*.json',
            '*.md',
            '.git/**',
            '.github/**',
            '.idea/**',
            '.vscode/**',
            'coverage/**',
            'typings/**'
        ]
    },
    
    // Configuration for source files
    {
        files: ['src/**/*.js'],
        languageOptions: {
            ecmaVersion: 2021,
            sourceType: 'module',
            globals: {
                window: 'readonly',
                document: 'readonly',
                console: 'readonly',
                setTimeout: 'readonly',
                clearTimeout: 'readonly',
                requestAnimationFrame: 'readonly',
                cancelAnimationFrame: 'readonly',
                CustomEvent: 'readonly',
                HTMLElement: 'readonly',
                Element: 'readonly',
                Node: 'readonly',
                NodeList: 'readonly',
                DOMRect: 'readonly',
                ResizeObserver: 'readonly',
                IntersectionObserver: 'readonly',
                ShadowRoot: 'readonly',
                HTMLDocument: 'readonly',
                PointerEvent: 'readonly',
                TouchEvent: 'readonly',
                KeyboardEvent: 'readonly',
                DragEvent: 'readonly',
                Event: 'readonly',
                getComputedStyle: 'readonly'
            }
        },
        rules: {
            'no-restricted-globals': [
                'error',
                ...LOADING_WINDOW_GLOBALS.map(name => ({
                    name,
                    message: "This is the loading window's. Use the window or document of the element the work is for."
                }))
            ]
        }
    }
];