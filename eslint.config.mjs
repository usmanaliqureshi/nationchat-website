import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

// Next 16 removed `next lint`; this is the ESLint 9 flat-config equivalent of
// the old .eslintrc.json.
export default defineConfig([
    ...nextVitals,
    ...nextTs,
    {
        rules: {
            // Content-heavy static pages carry IRC commands and quoted copy directly
            // in JSX text; escaping every quote hurts readability with no safety
            // benefit (only `{`, `}`, `<` in text need escaping in JSX).
            'react/no-unescaped-entities': 'off',
            // React Compiler readiness rules added in eslint-plugin-react-hooks 7.
            // The compiler is not enabled here, and the flagged patterns (reading
            // localStorage in a mount effect, Date.now() in event-driven helpers)
            // run correctly on React 19. Kept visible as warnings for a later
            // cleanup rather than rewriting components right before launch.
            'react-hooks/set-state-in-effect': 'warn',
            'react-hooks/purity': 'warn',
            'react-hooks/refs': 'warn',
            'react-hooks/immutability': 'warn',
        },
    },
    {
        // CommonJS config files are loaded by Node directly.
        files: ['next.config.js', 'postcss.config.js', 'tailwind.config.js'],
        rules: { '@typescript-eslint/no-require-imports': 'off' },
    },
    globalIgnores(['.next/**', 'out/**', 'node_modules/**', 'backend/**', 'legacy_backup/**', 'next-env.d.ts']),
]);
