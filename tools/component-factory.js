#!/usr/bin/env node
"use strict";

const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const { loadRegistry, slugify } = require("./lib/registry");

const root = path.resolve(__dirname, "..");
const registry = loadRegistry(root);

function sourceHash(recipe) {
  const canonical = [recipe.h || "", recipe.css || "", recipe.js || ""]
    .join("\n")
    .replace(/\s+/g, " ")
    .trim();
  return crypto.createHash("sha256").update(canonical).digest("hex");
}

function inferStyles(recipe) {
  const haystack = `${recipe.n} ${recipe.d} ${recipe.css}`.toLowerCase();
  const styles = [
    "minimal",
    "gradient",
    "glass",
    "neumorphic",
    "brutalist",
    "retro",
    "pixel",
    "cyberpunk",
    "neon",
    "3d",
    "editorial",
    "playful",
    "terminal",
    "holographic"
  ];
  return styles.filter((style) => haystack.includes(style));
}

function inferTags(recipe) {
  const values = [recipe.c, recipe.l, recipe.p === "full" ? "full-width" : "contained"];
  if (recipe.js) values.push("interactive", "javascript");
  if (/@keyframes|animation\s*:|transition\s*:/.test(recipe.css || "")) values.push("motion");
  if (/@media/.test(recipe.css || "")) values.push("responsive");
  if (/hover/.test(`${recipe.d} ${recipe.css}`.toLowerCase())) values.push("hover");
  return [...new Set(values.map((value) => String(value).toLowerCase()))];
}

function inferFamily(recipe) {
  const name = recipe.n.toLowerCase();
  const candidates = [
    "button", "card", "hero", "navigation", "menu", "form", "input", "modal",
    "popup", "tooltip", "toast", "carousel", "tabs", "accordion", "footer",
    "loader", "background", "cursor", "timeline", "pricing", "testimonial"
  ];
  return candidates.find((candidate) => name.includes(candidate)) || recipe.c;
}

function normalizeRecipe(recipe) {
  const category = registry.categoryMap[recipe.c] || {};
  const source = {
    html: recipe.h || "",
    css: recipe.css || "",
    javascript: recipe.js || ""
  };
  const accentAware = /#B9F36B|#b9f36b|rgba\(185\s*,\s*243\s*,\s*107/i.test(
    `${source.html}\n${source.css}\n${source.javascript}`
  );

  return {
    id: slugify(recipe.n),
    slug: slugify(recipe.n),
    name: recipe.n,
    description: recipe.d,
    category: recipe.c,
    categoryName: category.n || recipe.c,
    subcategory: null,
    family: inferFamily(recipe),
    designStyles: inferStyles(recipe).length ? inferStyles(recipe) : ["unclassified"],
    tags: inferTags(recipe),
    complexity: recipe.l,
    frameworks: ["html", "css"].concat(recipe.js ? ["vanilla-javascript"] : []),
    dependencies: [],
    selector: recipe.s || null,
    source,
    preview: {
      layout: recipe.p || "center",
      sandbox: "allow-scripts"
    },
    customization: {
      accentColor: accentAware,
      schemaStatus: "not-defined"
    },
    animation: {
      present: /@keyframes|animation\s*:|transition\s*:/.test(source.css),
      reducedMotionReviewed: /prefers-reduced-motion/.test(source.css)
    },
    responsive: {
      mediaQueriesPresent: /@media/.test(source.css),
      status: "needs-review"
    },
    darkMode: {
      status: "unspecified"
    },
    accessibility: {
      status: "needs-review",
      categoryGuidance: category.a11y || null
    },
    quality: {
      responsiveReviewed: false,
      accessibilityReviewed: false,
      reducedMotionReviewed: false,
      visualReviewed: false,
      duplicateReviewed: false
    },
    installation: {
      standalone: true,
      notes: recipe.js
        ? ["Paste the HTML, CSS, and JavaScript into the target page."]
        : ["Paste the HTML and CSS into the target page."]
    },
    relatedComponents: [],
    relatedPrompts: [],
    version: "1.0.0",
    status: "legacy-import",
    provenance: {
      sourceFile: recipe.__sourceFile,
      sourceIndex: recipe.__sourceIndex,
      licenseStatus: "review-required"
    }
  };
}

function validate() {
  const errors = [];
  const warnings = [];
  const ids = new Map();
  const hashes = new Map();
  const allowedLevels = new Set(["Easy", "Medium", "Advanced"]);
  const allowedLayouts = new Set([undefined, "center", "full"]);

  registry.recipes.forEach((recipe, index) => {
    const label = `${recipe.__sourceFile}#${recipe.__sourceIndex || index + 1}`;
    for (const key of ["c", "n", "d", "l", "h"]) {
      if (typeof recipe[key] !== "string" || !recipe[key].trim()) {
        errors.push(`${label}: missing required string "${key}"`);
      }
    }

    const id = slugify(recipe.n || "");
    if (ids.has(id)) errors.push(`${label}: duplicate id "${id}" also used by ${ids.get(id)}`);
    else ids.set(id, label);

    if (!registry.categoryMap[recipe.c]) errors.push(`${label}: unknown category "${recipe.c}"`);
    if (!allowedLevels.has(recipe.l)) errors.push(`${label}: invalid level "${recipe.l}"`);
    if (!allowedLayouts.has(recipe.p)) errors.push(`${label}: invalid preview layout "${recipe.p}"`);

    const canonical = normalizeRecipe(recipe);
    if (!canonical.id || !canonical.family || !canonical.designStyles.length) {
      errors.push(`${label}: canonical metadata could not be generated`);
    }
    if (!canonical.source.html || !canonical.provenance.sourceFile) {
      errors.push(`${label}: canonical source provenance is incomplete`);
    }

    if (recipe.js) {
      try {
        Function(recipe.js);
      } catch (error) {
        errors.push(`${label}: JavaScript does not parse: ${error.message}`);
      }
    }

    const hash = sourceHash(recipe);
    if (hashes.has(hash)) {
      warnings.push(`${label}: exact source duplicate of ${hashes.get(hash)}`);
    } else {
      hashes.set(hash, label);
    }

    if (!recipe.s) warnings.push(`${label}: selector is not documented`);
    if (recipe.css && /animation\s*:|@keyframes/.test(recipe.css) && !/prefers-reduced-motion/.test(recipe.css)) {
      warnings.push(`${label}: animation has no component-level reduced-motion fallback`);
    }
  });

  const counts = Object.fromEntries(registry.categories.map((category) => [category.k, 0]));
  registry.recipes.forEach((recipe) => {
    counts[recipe.c] = (counts[recipe.c] || 0) + 1;
  });

  const coverage = {
    withJavaScript: registry.recipes.filter((recipe) => Boolean(recipe.js)).length,
    withMotion: registry.recipes.filter((recipe) => /@keyframes|animation\s*:|transition\s*:/.test(recipe.css || "")).length,
    withReducedMotion: registry.recipes.filter((recipe) => /prefers-reduced-motion/.test(recipe.css || "")).length,
    withMediaQueries: registry.recipes.filter((recipe) => /@media/.test(recipe.css || "")).length,
    fullWidthPreviews: registry.recipes.filter((recipe) => recipe.p === "full").length,
    accentCustomizable: registry.recipes.filter((recipe) => /#B9F36B|#b9f36b|rgba\(185\s*,\s*243\s*,\s*107/i.test(
      `${recipe.h || ""}\n${recipe.css || ""}\n${recipe.js || ""}`
    )).length
  };

  return {
    errors,
    warnings,
    counts,
    total: registry.recipes.length,
    categories: registry.categories.length,
    recipeFiles: registry.recipeFiles.length,
    coverage
  };
}

function printAudit(result) {
  console.log(`Codely registry audit`);
  console.log(`Components: ${result.total}`);
  console.log(`Categories: ${result.categories}`);
  console.log(`Recipe files: ${result.recipeFiles}`);
  console.log(`Errors: ${result.errors.length}`);
  console.log(`Warnings: ${result.warnings.length}`);
  console.log(`JavaScript-powered: ${result.coverage.withJavaScript}`);
  console.log(`Motion detected: ${result.coverage.withMotion}`);
  console.log(`Reduced-motion rules detected: ${result.coverage.withReducedMotion}`);
  console.log(`Media queries detected: ${result.coverage.withMediaQueries}`);
  console.log(`Accent-customizable: ${result.coverage.accentCustomizable}`);
  console.log("");
  console.log("Category coverage:");
  Object.entries(result.counts)
    .sort((a, b) => a[1] - b[1] || a[0].localeCompare(b[0]))
    .forEach(([category, count]) => {
      console.log(`  ${String(count).padStart(3)}  ${category}`);
    });
}

function exportRegistry(result) {
  const outputDirectory = path.join(root, "data");
  fs.mkdirSync(outputDirectory, { recursive: true });
  const outputPath = path.join(outputDirectory, "component-registry.json");
  const payload = {
    schemaVersion: 1,
    totals: {
      components: result.total,
      categories: result.categories
    },
    sourceFiles: registry.recipeFiles,
    categories: registry.categories.map((category) => ({
      id: category.k,
      name: category.n,
      label: category.lbl || null,
      kind: category.kind || null,
      accessibilityGuidance: category.a11y || null,
      componentCount: result.counts[category.k] || 0
    })),
    components: registry.recipes.map(normalizeRecipe)
  };
  fs.writeFileSync(outputPath, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  console.log(`Exported ${payload.components.length} components to ${path.relative(root, outputPath)}`);

  const csvPath = path.join(outputDirectory, "component-inventory.csv");
  const csvCell = (value) => `"${String(value == null ? "" : value).replace(/"/g, '""')}"`;
  const rows = [[
    "id",
    "name",
    "category",
    "family",
    "complexity",
    "source_file",
    "has_javascript",
    "has_motion",
    "has_media_queries",
    "has_reduced_motion",
    "accent_customizable"
  ]];
  payload.components.forEach((component) => {
    rows.push([
      component.id,
      component.name,
      component.category,
      component.family,
      component.complexity,
      component.provenance.sourceFile,
      Boolean(component.source.javascript),
      component.animation.present,
      component.responsive.mediaQueriesPresent,
      component.animation.reducedMotionReviewed,
      component.customization.accentColor
    ]);
  });
  fs.writeFileSync(csvPath, `${rows.map((row) => row.map(csvCell).join(",")).join("\n")}\n`, "utf8");
  console.log(`Exported inventory to ${path.relative(root, csvPath)}`);

  const runtimeIndexPath = path.join(outputDirectory, "runtime-index.js");
  const extraCategories = registry.categories
    .filter((category) => category.lbl)
    .map((category) => ({
      k: category.k,
      n: category.n,
      ic: category.ic,
      lbl: category.lbl,
      a11y: category.a11y,
      kind: category.kind
    }));
  const runtimeRecipes = registry.recipes.map((recipe) => {
    const component = normalizeRecipe(recipe);
    return {
      c: recipe.c,
      n: recipe.n,
      d: recipe.d,
      l: recipe.l,
      s: recipe.s,
      p: recipe.p,
      _id: component.id,
      _chunk: recipe.c,
      _hasCss: Boolean(recipe.css),
      _hasJs: Boolean(recipe.js),
      _motion: component.animation.present,
      _responsive: component.responsive.mediaQueriesPresent,
      _reducedMotion: component.animation.reducedMotionReviewed,
      _styles: component.designStyles,
      _tags: component.tags,
      _loaded: false
    };
  });
  const runtimeSource = [
    "/* Generated by Codely Component Factory. Do not edit directly. */",
    `window.CL_CATS=${JSON.stringify(extraCategories)};`,
    `window.CL_R=${JSON.stringify(runtimeRecipes)};`,
    ""
  ].join("\n");
  fs.writeFileSync(runtimeIndexPath, runtimeSource, "utf8");

  const chunksDirectory = path.join(outputDirectory, "chunks");
  fs.mkdirSync(chunksDirectory, { recursive: true });
  registry.categories.forEach((category) => {
    const chunk = registry.recipes
      .filter((recipe) => recipe.c === category.k)
      .map((recipe) => ({
        id: slugify(recipe.n),
        h: recipe.h || "",
        css: recipe.css || "",
        js: recipe.js || "",
        s: recipe.s || null,
        p: recipe.p || "center"
      }));
    fs.writeFileSync(
      path.join(chunksDirectory, `${category.k}.json`),
      `${JSON.stringify(chunk)}\n`,
      "utf8"
    );
  });
  console.log(`Exported runtime index and ${registry.categories.length} source chunks`);
}

function argument(name) {
  const index = process.argv.indexOf(`--${name}`);
  return index === -1 ? null : process.argv[index + 1];
}

function scaffold() {
  const name = argument("name");
  const category = argument("category");
  const style = argument("style") || "unassigned";
  if (!name || !category) {
    throw new Error('Usage: npm run components:scaffold -- --name "Name" --category buttons [--style minimal]');
  }
  if (!registry.categoryMap[category]) throw new Error(`Unknown category "${category}"`);
  const directory = path.join(root, "factory", "drafts");
  fs.mkdirSync(directory, { recursive: true });
  const outputPath = path.join(directory, `${slugify(name)}.json`);
  if (fs.existsSync(outputPath)) throw new Error(`Draft already exists: ${path.relative(root, outputPath)}`);
  const draft = {
    schemaVersion: 1,
    status: "draft",
    id: slugify(name),
    name,
    description: "",
    category,
    subcategory: null,
    family: category,
    designStyles: [style],
    tags: [],
    complexity: "Medium",
    frameworks: ["html", "css"],
    dependencies: [],
    selector: `.cl-${slugify(name)}`,
    source: {
      html: "",
      css: "",
      javascript: ""
    },
    preview: {
      layout: "center"
    },
    customization: {
      schemaStatus: "not-defined",
      controls: []
    },
    quality: {
      responsiveReviewed: false,
      accessibilityReviewed: false,
      reducedMotionReviewed: false,
      visualReviewed: false,
      duplicateReviewed: false
    },
    provenance: {
      licenseStatus: "original"
    }
  };
  fs.writeFileSync(outputPath, `${JSON.stringify(draft, null, 2)}\n`, "utf8");
  console.log(`Created ${path.relative(root, outputPath)}`);
}

const command = process.argv[2] || "validate";
const result = validate();

if (command === "audit") {
  printAudit(result);
  if (result.warnings.length) {
    console.log("");
    console.log("Warnings:");
    result.warnings.forEach((warning) => console.log(`  - ${warning}`));
  }
} else if (command === "export") {
  if (result.errors.length) {
    result.errors.forEach((error) => console.error(`ERROR: ${error}`));
    process.exitCode = 1;
  } else {
    exportRegistry(result);
    /* Publishing hook: every successful export also syncs Codely Knowledge Core, so Codely AI
       learns about published components right away. Drafts in factory/drafts are never ingested.
       Skip with --no-knowledge-sync. */
    if (process.argv.indexOf("--no-knowledge-sync") === -1) {
      const sync = require("child_process").spawnSync(process.execPath, [path.join(__dirname, "knowledge-sync.js")], { stdio: "inherit" });
      if (sync.status !== 0) {
        console.error("Knowledge sync failed: Codely AI still uses the previous knowledge index. Fix the errors above and run npm run knowledge:sync.");
        process.exitCode = 1;
      }
    }
  }
} else if (command === "scaffold") {
  scaffold();
} else if (command === "validate") {
  printAudit(result);
  result.errors.forEach((error) => console.error(`ERROR: ${error}`));
  if (result.errors.length) process.exitCode = 1;
} else {
  throw new Error(`Unknown command "${command}"`);
}
