/**
 * Vercel Serverless Function Entrypoint for AutoInvoice Pro
 * Routes all /api/*, /mcp*, and /uploads/* requests to the Express application.
 */
const { app } = require('../server/index');

module.exports = app;
