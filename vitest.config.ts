import { loadEnv } from 'vite';
import tsconfigPaths from 'vite-tsconfig-paths';
import { defineConfig } from 'vitest/config';

export default defineConfig(({ mode }) => ({
  test: {
    globals: true,
    environment: 'node',
    pool: 'threads',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      reportsDirectory: './coverage',
      all: true,
      include: ['src/**/*.ts'],
      exclude: ['src/**/*.test.ts'],
    },
    passWithNoTests: false,
    env: loadEnv(mode, process.cwd(), ''),
    projects: [
      {
        extends: true,
        test: {
          name: { label: 'unit', color: 'green' },
          include: ['src/**/*.unit.test.ts'],
          poolOptions: {
            threads: {
              isolate: true,
              minThreads: 1,
              maxThreads: 4,
            },
          },
        },
      },
      {
        extends: true,
        test: {
          name: { label: 'integration', color: 'yellow' },
          include: ['src/**/*.integration.test.ts'],
          pool: 'forks',
          poolOptions: {
            forks: {
              singleFork: true,
            },
          },
        },
      },
      {
        extends: true,
        test: {
          name: { label: 'e2e', color: 'cyan' },
          include: ['src/**/*.e2e.test.ts'],
          pool: 'forks',
          poolOptions: {
            forks: {
              singleFork: true,
            },
          },
        },
      },
    ],
  },
  plugins: [tsconfigPaths()],
  esbuild: {
    sourcemap: true,
  },
}));
