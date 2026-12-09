/* Vercel serverless entry: routes every request through the Codely server handler
   so that authentication, CSP and all security headers are enforced.
   Without this, Vercel serves static files directly and bypasses auth. */
'use strict';
var app = require('../serve.js');
module.exports = function (req, res) { app.handle(req, res); };
