import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const textFile = /\.(astro|css|json|md|svg|ts|txt|webmanifest|yaml|yml)$/;
// Written as a code point so that this file passes its own check.
const emDash = String.fromCodePoint(0x2014);

describe('repository text', () => {
  it('contains no em dash character', () => {
    const files = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], {
      encoding: 'utf8',
    })
      .split('\n')
      .filter((file) => textFile.test(file) && file !== 'pnpm-lock.yaml' && existsSync(file));
    const offenders = files.filter((file) => readFileSync(file, 'utf8').includes(emDash));
    expect(files.length).toBeGreaterThan(0);
    expect(offenders).toEqual([]);
  });
});
