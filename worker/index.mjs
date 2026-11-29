// Initial deployment health check. Push functionality is deliberately not enabled yet.
export default {
  async fetch(request) {
    const path = new URL(request.url).pathname;
    if (request.method === 'GET' && (path === '/' || path === '/health')) {
      return Response.json({ service: 'mygarage-notifications', status: 'setup', pushReady: false }, {headers: {'Cache-Control': 'no-store'}});
    }
    return Response.json({error:'Not found'}, {status:404});
  }
};
