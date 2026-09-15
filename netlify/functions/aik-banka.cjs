// No verified AIK feed is available. Never present an assumed spread as a bank quote.
exports.handler = async function() {
  return {
    statusCode: 503,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    body: JSON.stringify({ error: 'Verified AIK exchange rates are unavailable.' })
  };
};
