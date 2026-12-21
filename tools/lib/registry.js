"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

function slugify(value) {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function readLiteral(source, marker, opening, closing) {
  const markerIndex = source.indexOf(marker);
  if (markerIndex === -1) throw new Error(`Could not find ${marker}`);
  const start = source.indexOf(opening, markerIndex + marker.length);
  if (start === -1) throw new Error(`Could not find ${opening} after ${marker}`);

  let depth = 0;
  let quote = null;
  let escaped = false;
  let lineComment = false;
  let blockComment = false;

  for (let i = start; i < source.length; i += 1) {
    const char = source[i];
    const next = source[i + 1];

    if (lineComment) {
      if (char === "\n") lineComment = false;
      continue;
    }
    if (blockComment) {
      if (char === "*" && next === "/") {
        blockComment = false;
        i += 1;
      }
      continue;
    }
    if (quote) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === quote) quote = null;
      continue;
    }
    if (char === "/" && next === "/") {
      lineComment = true;
      i += 1;
      continue;
    }
    if (char === "/" && next === "*") {
      blockComment = true;
      i += 1;
      continue;
    }
    if (char === "'" || char === '"' || char === "`") {
      quote = char;
      continue;
    }
    if (char === opening) depth += 1;
    if (char === closing) {
      depth -= 1;
      if (depth === 0) return source.slice(start, i + 1);
    }
  }
  throw new Error(`Unclosed literal after ${marker}`);
}

function loadBaseCategories(root) {
  const appSource = fs.readFileSync(path.join(root, "app.js"), "utf8");
  const literal = readLiteral(appSource, "var CATS=", "[", "]");
  const categories = vm.runInNewContext(`(${literal})`, Object.create(null), {
    filename: "app.js:CATS"
  });
  const labSource = fs.readFileSync(path.join(root, "lab.js"), "utf8");
  const a11yLiteral = readLiteral(labSource, "var A11Y_NOTES=", "{", "}");
  const accessibilityNotes = vm.runInNewContext(`(${a11yLiteral})`, Object.create(null), {
    filename: "lab.js:A11Y_NOTES"
  });
  categories.forEach((category) => {
    if (accessibilityNotes[category.k]) category.a11y = accessibilityNotes[category.k];
  });
  return categories;
}

function loadRegistry(rootDirectory) {
  const root = path.resolve(rootDirectory);
  const recipeFiles = fs
    .readdirSync(root)
    .filter((name) => /^recipes-\d+\.js$/.test(name))
    .sort((a, b) => Number(a.match(/\d+/)[0]) - Number(b.match(/\d+/)[0]));

  const recipes = [];
  let activeFile = "";
  let activeIndex = 0;
  const context = {
    CL_R: recipes,
    console,
    setTimeout,
    clearTimeout
  };
  context.window = context;
  context.R = (recipe) => {
    activeIndex += 1;
    Object.defineProperties(recipe, {
      __sourceFile: { value: activeFile, enumerable: false },
      __sourceIndex: { value: activeIndex, enumerable: false }
    });
    recipes.push(recipe);
  };
  vm.createContext(context);

  for (const file of recipeFiles) {
    activeFile = file;
    activeIndex = 0;
    vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context, {
      filename: file
    });
  }

  const accessibilitySource = path.join(root, "recipe-accessibility.js");
  if (fs.existsSync(accessibilitySource)) {
    vm.runInContext(fs.readFileSync(accessibilitySource, "utf8"), context, {
      filename: "recipe-accessibility.js"
    });
  }

  const categories = loadBaseCategories(root);
  for (const category of context.CL_CATS || []) {
    if (!categories.some((item) => item.k === category.k)) categories.push(category);
  }

  return {
    root,
    recipeFiles,
    recipes,
    categories,
    categoryMap: Object.fromEntries(categories.map((category) => [category.k, category]))
  };
}

module.exports = {
  loadRegistry,
  slugify
};
