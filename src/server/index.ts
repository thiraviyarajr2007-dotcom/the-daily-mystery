import { serve } from '@hono/node-server';
import { createServer, getServerPort, reddit } from '@devvit/web/server';
import { Hono } from 'hono';

const app = new Hono();

function createGamePost() {
  return reddit.submitCustomPost({ title: 'Common Ground' });
}

app.post('/internal/triggers/on-app-install', async (request) => {
  await createGamePost();
  return request.json({ status: 'success' });
});

app.post('/internal/menu/post-create', async (request) => {
  const post = await createGamePost();
  return request.json({ navigateTo: `https://www.reddit.com${post.permalink}` });
});

serve({ fetch: app.fetch, createServer, port: getServerPort() });
