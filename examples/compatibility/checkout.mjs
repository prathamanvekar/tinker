import http from 'node:http';
// Versions are ordered oldest to newest. This metadata describes this service.
export const service = { id: 'checkout', name: 'Checkout', currentVersion: 'v1', versions: ['v1', 'v2'], dependencies: ['pricing'] };
const [version = service.currentVersion, pricingUrl] = process.argv.slice(2);
const server = http.createServer(async (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  if (req.url === '/health') return res.end('{"ok":true}');
  try {
    const price = await (await fetch(pricingUrl + '/price')).json();
    const total = version === 'v1' ? price.price : price.amount / 100;
    if (!Number.isFinite(total)) throw new Error('Pricing response does not satisfy ' + version + ' contract');
    res.end(JSON.stringify({ total, currency: 'USD' }));
  } catch (error) { res.statusCode = 502; res.end(JSON.stringify({ error: error.message })); }
});
server.listen(0, '127.0.0.1', () => console.log('READY ' + server.address().port));
