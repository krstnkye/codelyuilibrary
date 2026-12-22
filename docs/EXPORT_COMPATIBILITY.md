# Codely export compatibility standard

This document records what each current export actually needs at runtime. The machine-readable declarations are produced by `core/convert.js` and `core/project-compiler.js`; run `npm run export:check` to validate them.

## Supported workflows

| Export | Direct `file://` | HTTP | Required environment |
|---|---:|---:|---|
| Component HTML/CSS/JavaScript | Yes | Yes | Current browser; no package install |
| React JSX | No | Yes | React project and build/development server |
| TypeScript React | No | Yes | React project, TypeScript compiler and build/development server |
| Next.js App Router | No | Yes | Node.js and a Next.js build/server |
| Tailwind markup | No | Yes | A configured Tailwind build that emits the stylesheet |
| Systeme.io block | No | Not standalone | Systeme.io Raw HTML element |
| Complete Creator website/funnel | No | Yes | Static HTTP server and a current browser |
| Blueprint/configuration JSON | Not an interface | Not an interface | A compatible Codely/import consumer |
| Agent Pack | No | Yes | Follow its `README.md` and `PROJECT_SETUP.md`; current packs contain standalone HTML project source only |

## Direct-file boundary

A component HTML export contains `index.html`, `style.css` and, when needed, `script.js`. These relative assets work when `index.html` is opened directly. External images or fonts still need network access unless the user downloads them into the export.

Complete Creator exports use multiple page folders and root-relative navigation. They intentionally require an HTTP origin. Opening the root page may appear to work through `file://`, but nested routes and navigation are not supported there. Serve the extracted folder instead, for example:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080/`. Any other trusted static server is acceptable. Do not bypass browser security flags to make an unsupported file workflow appear supported.

## Hosted and advanced behavior

- Display-only forms never simulate a successful submission. Authorized hosted form endpoints are listed in `DEPENDENCIES.md`; the export does not contain credentials.
- Authentication, databases, payments and AI providers are not added to static exports implicitly.
- Framework source must be compiled by its framework toolchain. The source archive is not itself a browser application.
- Current-browser support means maintained Chrome/Chromium, Edge, Firefox and Safari releases appropriate to the emitted standards. Project-specific dependencies or APIs must be disclosed by the export.
- Sandboxed previews inside Codely do not prove that an external hosted integration is configured.

## Validation

`npm run export:check` validates every component format's runtime declaration, complete-project file integrity, the HTTP-only multi-page boundary and page preservation. The maintained browser suite also opens a generated component export through a real `file://` URL and independently serves a compiled multi-page project over loopback HTTP.

This automated evidence does not replace visual, accessibility, framework-build or target-platform testing for a specific exported project.
