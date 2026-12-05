/**
 * Vercel Serverless Function Entrypoint for AutoInvoice Pro
 * Routes all /api/*, /mcp*, and /uploads/* requests to the Express application.
 */
let app;
let initError = null;

try {
  ({ app } = require('../server/index'));
} catch (err) {
  initError = err;
  console.error('Failed to initialize AutoInvoice Pro server:', err);
}

module.exports = (req, res) => {
  if (initError || !app) {
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({
      success: false,
      error: 'Server initialization failed',
      message: initError ? initError.message : 'App not loaded',
      code: initError ? initError.code : undefined,
      node: process.version
    }));
    return;
  }
  return app(req, res);
};
