// Hosting configuration only; never imported by portfolio pages.
export function getDeploymentConfig(environment: Record<string, string | undefined>) {
  if (environment['VERCEL'] === '1') {
    // Let the preset own .vercel/output and its function/static subdirectories.
    return { preset: 'vercel' as const };
  }

  return {
    preset: 'cloudflare-module' as const,
    output: {
      dir: 'dist',
      serverDir: 'dist/server',
      publicDir: 'dist/public',
    },
  };
}