import { serve } from '@hono/node-server'
import { Hono } from 'hono'

const app = new Hono()

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

app.get('/test', (c) => {
  return c.json({ message: 'Test endpoint works!' });
});

serve({
  fetch: app.fetch,
  port: 3002
}, (info) => {
  console.log(`Test server is running on http://localhost:${info.port}`)
})