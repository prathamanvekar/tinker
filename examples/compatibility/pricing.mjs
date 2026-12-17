import http from 'node:http';
export const service = { id: 'pricing', name: 'Pricing', currentVersion: 'v1', versions: ['v1', 'v2', 'v3'], dependencies: [] };
const [version = service.currentVersion] = process.argv.slice(2);
const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');
  if (req.url === '/health') return res.end('{"ok":true}');
  // v2 retains the old response field while introducing the replacement.
  const data = version === 'v1' ? { price: 25 } : version === 'v2' ? { price: 25, amount: 2500, currency: 'USD' } : { amount: 2500, currency: 'USD' };
  res.end(JSON.stringify(data));
});
server.listen(0, '127.0.0.1', () => console.log('READY ' + server.address().port));
