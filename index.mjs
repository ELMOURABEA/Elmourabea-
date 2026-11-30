import http from 'node:http';
import pg from 'pg';
import service from './service.mjs';

const { db } = service.load();

const pool = new pg.Pool({
  connectionString: db.url,
  max: 1,
  idleTimeout: 10,
});

process.on('uncaughtException', (err) => console.error(err));
process.on('unhandledRejection', (err) => console.error(err));

const server = http.createServer(async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'content-type': 'text/plain' });
    res.end('Method not allowed');
    return;
  }
  const pathname = new URL(req.url ?? '/', 'http://localhost').pathname;
  if (pathname !== '/') {
    res.writeHead(404, { 'content-type': 'text/plain' });
    res.end('Not found');
    return;
  }
  try {
    const { rows } = await pool.query('select now() as t');
    res.writeHead(200, { 'content-type': 'text/plain' });
    res.end(`prisma-postgres-chestnut-kettle\nDatabase time: ${rows[0].t.toISOString()}\n`);
  } catch (err) {
    console.error(err);
    res.writeHead(500, { 'content-type': 'text/plain' });
    res.end('Database unavailable');
  }
});

server.listen(service.port(), '0.0.0.0', () => {
  console.log(`web listening on 0.0.0.0:${service.port()}`);
});
