import { describe, expect, it } from 'vitest';
import { getDeploymentConfig } from '../../deployment.config';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve, join } from 'node:path';

describe('Hosting compatibility', () => {
  it('uses Vercel server output without overriding its preset paths', () => {
    expect(getDeploymentConfig({ VERCEL: '1' })).toEqual({ preset: 'vercel' });
  });

  it('keeps Lovable server and asset output in dist', () => {
    expect(getDeploymentConfig({})).toEqual({
      preset: 'cloudflare-module',
      output: { dir: 'dist', serverDir: 'dist/server', publicDir: 'dist/public' },
    });
  });

  it('finishes Vercel deployment without needing dist/public', () => {
    const directory = mkdtempSync(join(tmpdir(), 'portfolio-vercel-'));
    try {
      expect(() => execFileSync(process.execPath, [resolve('scripts/prepare-deployment.mjs')], {
        cwd: directory,
        env: { ...process.env, VERCEL: '1' },
      })).not.toThrow();
    } finally {
      rmSync(directory, { recursive: true, force: true });
    }
  });

  it('copies Lovable assets to the publicly served dist root', () => {
    const directory = mkdtempSync(join(tmpdir(), 'portfolio-lovable-'));
    try {
      mkdirSync(join(directory, 'dist/public/assets'), { recursive: true });
      writeFileSync(join(directory, 'dist/public/assets/site.css'), 'portfolio-asset');
      execFileSync(process.execPath, [resolve('scripts/prepare-deployment.mjs')], {
        cwd: directory,
        env: { ...process.env, VERCEL: '' },
      });
      expect(readFileSync(join(directory, 'dist/assets/site.css'), 'utf8')).toBe('portfolio-asset');
    } finally {
      rmSync(directory, { recursive: true, force: true });
    }
  });
});