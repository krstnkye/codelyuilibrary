/* Test helpers: load recipe files the way the browser does. */
'use strict';
const vm = require('vm'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
function recipeFiles() {
  return fs.readdirSync(ROOT).filter(function (f) { return /^recipes-\d+\.js$/.test(f); })
    .sort(function (a, b) { return parseInt(a.slice(8)) - parseInt(b.slice(8)); });
}
function loadRecipes() {
  const list = [], ctx = { R: function (o) { list.push(o); }, window: {} };
  vm.createContext(ctx);
  recipeFiles().forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f }); });
  return { list: list, cats: ctx.window.CL_CATS || [] };
}
function core(name) { return require(path.join(ROOT, 'core', name + '.js')); }
module.exports = { ROOT: ROOT, loadRecipes: loadRecipes, recipeFiles: recipeFiles, core: core };
