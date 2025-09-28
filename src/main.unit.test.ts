import { describe, expect, it } from 'vitest';
import { run } from '@/main';

const EXPECTED_RESULT = /^NODE_ENV: (development|test)$/;

describe('', () => {
  it('run', () => {
    const result = run();

    expect(result).toMatch(EXPECTED_RESULT);
  });
});
