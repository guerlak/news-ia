import { existsSync } from 'node:fs';
import { createServer } from 'node:http';
import { join } from 'node:path';
import next from 'next';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

describe('Application routes', () => {
  let app;
  let server;
  let baseUrl;

  beforeAll(async () => {
    const dir = process.cwd();
    const buildIdPath = join(dir, '.next', 'BUILD_ID');

    if (!existsSync(buildIdPath)) {
      throw new Error(
        'Production build not found in ".next". Run "npm run build" before running tests.',
      );
    }

    app = next({ dev: false, dir, quiet: true });
    await app.prepare();

    const handle = app.getRequestHandler();
    server = createServer((req, res) => handle(req, res));

    await new Promise((resolve, reject) => {
      server.once('error', reject);
      server.listen(0, '127.0.0.1', resolve);
    });

    const address = server.address();
    baseUrl = `http://127.0.0.1:${address.port}`;
  }, 30000);

  afterAll(async () => {
    try {
      if (server) {
        server.closeAllConnections();
        await new Promise((resolve) => server.close(resolve));
      }
    } finally {
      if (app && typeof app.close === 'function') {
        await app.close();
      }
    }
  });

  it('returns the "Em construção" message on the home route', async () => {
    const response = await fetch(`${baseUrl}/`);
    const html = await response.text();
    const mainContent = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? '';

    expect(response.status).toBe(200);
    expect(mainContent).toMatch(/em construção/i);
  });

  it('returns 404 for a non-existent route', async () => {
    const response = await fetch(`${baseUrl}/rota-que-nao-existe`);

    expect(response.status).toBe(404);
  });
});
