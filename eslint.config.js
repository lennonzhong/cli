import { defineConfig } from '@configurajs/eslint'

export default defineConfig({
  ignores: [
    'packages/cli/lib/**',
    'packages/cli/site/**',
    'packages/cli/template/**',
    'packages/cli/client.js',
    'packages/cli/client.d.ts',
    'packages/vite-plugins/lib/**',
    'packages/ui/lib/**',
    'packages/ui/es/**',
    'packages/ui/umd/**',
    'packages/ui/site/**',
    'packages/ui/public/**',
    'packages/ui/coverage/**',
    'packages/ui/highlight/**',
    'packages/ui/types/index.d.ts',
    'packages/ui/types/styleVars.d.ts',
    'packages/ui/src/*/__tests__/__snapshots__/*',
    'packages/ui/.varlet/**',
    'packages/playground/public/**',
    'packages/playground/site/**',
    'packages/shared/lib/**',
    'packages/use/lib/**',
    'packages/import-resolver/lib/**',
    'packages/touch-emulator/iife.js',
  ],
})
