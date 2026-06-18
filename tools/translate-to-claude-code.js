#!/usr/bin/env node
/**
 * ╔═══════════════════════════════════════════════════════════╗
 * ║   Design Guide → Claude Code Translator                   ║
 * ╠═══════════════════════════════════════════════════════════╣
 * ║ Project-agnostic. Reads ANY combination of:               ║
 * ║   • JSX wireframes  (.jsx / .tsx)                        ║
 * ║   • HTML wireframes (.html with React/Babel script)      ║
 * ║   • HTML design guides (.html with design system docs)   ║
 * ║   • JSON tokens     (.json with design token values)     ║
 * ║                                                           ║
 * ║ Auto-detects project name, token variables, screen        ║
 * ║ registries, and component conventions from the source.    ║
 * ║                                                           ║
 * ║ Merges all sources and writes a Claude Code package:      ║
 * ║   CLAUDE.md · tokens.ts · data.ts · specs/*.md           ║
 * ╚═══════════════════════════════════════════════════════════╝
 *
 * Usage:
 *   node translate-to-claude-code.js [files...] [--out ./dir]
 *
 * Examples:
 *   # All files in current dir (auto-detect):
 *   node translate-to-claude-code.js
 *
 *   # Specific files:
 *   node translate-to-claude-code.js wireframes.html design-guide.html tokens.json
 *
 *   # Custom output:
 *   node translate-to-claude-code.js *.html *.json --out ./claude-code-package
 */

const fs   = require('fs');
const path = require('path');

// ─── CLI ──────────────────────────────────────────────────────
const args   = process.argv.slice(2);
const outIdx = args.indexOf('--out');
const OUT    = outIdx >= 0 ? args[outIdx + 1] : './claude-code-package';
let   FILES  = args.filter((a, i) => a !== '--out' && i !== outIdx + 1);

// Auto-discover if no files passed
if (FILES.length === 0) {
  FILES = fs.readdirSync('.')
    .filter(f => /\.(jsx|tsx|html|json)$/i.test(f)
              && !f.includes('node_modules')
              && !f.includes('package'));
}

console.log('\n╔══════════════════════════════════════════════════╗');
console.log('║   Design Guide → Claude Code Translator          ║');
console.log('╚══════════════════════════════════════════════════╝\n');
console.log('Input files:');
FILES.forEach(f => console.log(`  ${f}`));
console.log(`Output: ${OUT}\n`);

if (FILES.length === 0) {
  console.error('❌  No files found. Pass file paths as arguments.');
  process.exit(1);
}

// ─── UTILITIES ────────────────────────────────────────────────
function write(rel, content) {
  const abs = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, content, 'utf8');
  console.log(`  ✓ ${rel}`);
}

function readFile(p) {
  if (!fs.existsSync(p)) { console.warn(`  ⚠  Not found: ${p}`); return ''; }
  return fs.readFileSync(p, 'utf8');
}

// ─── FILE TYPE DETECTION ──────────────────────────────────────
function detectType(filePath, src) {
  const ext  = path.extname(filePath).toLowerCase();
  const base = path.basename(filePath).toLowerCase();

  // JSON token files
  if (ext === '.json') {
    if (src.includes('"color"') || src.includes('"spacing"') || src.includes('"font"') || src.includes('"radius"')) {
      return 'json-tokens';
    }
    return 'unknown';
  }

  if (ext === '.jsx' || ext === '.tsx') return 'jsx-wireframe';

  if (ext === '.html') {
    // Design guide: has design system docs but no screen/page registry
    const hasDesignContent = /Design Rules|Color System|Type Scale|Typography|Spacing|design.guide/i.test(src);
    const hasScreenRegistry = /const\s+(SCREENS|PAGES)\s*=\s*\[/i.test(src);

    if (hasDesignContent && !hasScreenRegistry) return 'html-design-guide';
    if (hasScreenRegistry) return 'html-wireframe';
    // Fallback: React/Babel = wireframe, otherwise design guide
    if (src.includes('ReactDOM') || src.includes('text/babel')) return 'html-wireframe';
    return 'html-design-guide';
  }

  return 'unknown';
}

// ════════════════════════════════════════════════════════════
// AUTO-DETECTION — find token vars, screen registries, etc.
// ════════════════════════════════════════════════════════════

/**
 * Detect the project name from the HTML title tag or file path.
 */
function detectProjectName(files) {
  for (const f of files) {
    const titleMatch = f.src.match(/<title[^>]*>([^<]+)<\/title>/i);
    if (titleMatch) {
      // Strip common suffixes like "— Wireframes v1.0", "Design Guide", etc.
      const raw = titleMatch[1].trim();
      const cleaned = raw.replace(/\s*[—–-]\s*(wireframes?|design\s*guide|v[\d.]+|specs?).*/i, '').trim();
      if (cleaned.length > 1 && cleaned.length < 40) return cleaned;
    }
  }
  // Fallback: directory name
  const dir = path.basename(path.dirname(FILES[0] || '.'));
  return dir.charAt(0).toUpperCase() + dir.slice(1);
}

/**
 * Detect all top-level `const X = { ... }` blocks that look like token/config objects.
 * Returns { varName: { key: value, ... }, ... }
 * Handles multiple key:value pairs per line (e.g. `bg: "#0A0A0A", bg1: "#111111"`).
 */
function detectTokenVars(src) {
  const results = {};
  // Match `const X = { ... };` where X is 1-6 uppercase chars (T, C, F, R, SP, GRAD, etc.)
  // Use a smarter approach: find the opening brace and count to the matching close
  const declRegex = /const\s+([A-Z][A-Z_]{0,5})\s*=\s*\{/g;
  let dm;
  while ((dm = declRegex.exec(src)) !== null) {
    const varName = dm[1];
    const startIdx = dm.index + dm[0].length;
    // Find matching closing brace (handle nested braces)
    let depth = 1;
    let i = startIdx;
    while (i < src.length && depth > 0) {
      if (src[i] === '{') depth++;
      else if (src[i] === '}') depth--;
      i++;
    }
    const body = src.slice(startIdx, i - 1);

    const entries = {};
    let hasValues = false;
    // Match ALL key: "value" pairs (multiple per line)
    // Handle nested quotes: "key": "'inner', outer" by matching the outer quote type
    for (const pair of body.matchAll(/(\w+)\s*:\s*"([^"]+)"/g)) {
      entries[pair[1]] = pair[2]; hasValues = true;
    }
    for (const pair of body.matchAll(/(\w+)\s*:\s*'([^']+)'/g)) {
      if (!entries[pair[1]]) { entries[pair[1]] = pair[2]; hasValues = true; }
    }
    // Match ALL key: number pairs
    for (const pair of body.matchAll(/(\w+)\s*:\s*(\d+)(?=[,\s}])/g)) {
      if (!entries[pair[1]]) { entries[pair[1]] = pair[2]; hasValues = true; }
    }
    if (hasValues) results[varName] = entries;
  }
  return results;
}

/**
 * Detect the screen/page registry array.
 * Supports: const SCREENS = [...], const PAGES = [...], or similar.
 * Returns array of { id, label, group, num? }
 */
function detectScreenRegistry(src) {
  // Try SCREENS first, then PAGES, then any similarly structured array
  const registryMatch = src.match(/const\s+(SCREENS|PAGES)\s*=\s*\[([\s\S]+?)\];/);
  if (!registryMatch) return [];

  const block = registryMatch[2];
  const screens = [];

  // Pattern 1: { id: "x", label: "y", group: "z" }
  for (const m of block.matchAll(/\{\s*id:\s*['"]([^'"]+)['"]\s*,\s*(?:num:\s*(\d+)\s*,\s*)?(?:label|title):\s*['"]([^'"]+)['"](?:\s*,\s*(?:desc:\s*['"]([^'"]*)['"]\s*,?\s*)?(?:group:\s*['"]([^'"]+)['"])?)?/g)) {
    screens.push({
      id:    m[1],
      num:   m[2] ? parseInt(m[2]) : screens.length + 1,
      label: m[3],
      desc:  m[4] || '',
      group: m[5] || 'App',
      source: 'auto',
    });
  }

  return screens;
}

/**
 * Detect all PascalCase function components in the source.
 */
function detectComponents(src) {
  const components = new Set();
  // Match function declarations: function Name( or function Name () or const Name = (
  for (const m of src.matchAll(/^(?:    )?function\s+([A-Z][a-zA-Z0-9]+)\s*\(/gm)) {
    components.add(m[1]);
  }
  return [...components];
}

/**
 * Detect data objects — any const with arrays of objects that look like mock data.
 */
function detectDataObjects(src) {
  const results = {};
  // Match const SOMETHING = [ ... ] where content has object literals
  const regex = /const\s+([A-Z_][A-Z_0-9]*)\s*=\s*\[([\s\S]+?)\];/g;
  let m;
  while ((m = regex.exec(src)) !== null) {
    const name = m[1];
    if (name === 'SCREENS' || name === 'PAGES') continue; // Skip the registry
    const body = m[2];
    if (body.includes('{') && body.includes('}')) {
      results[name] = body.trim();
    }
  }
  return results;
}

/**
 * Extract section comments from a function body.
 * Looks for JSX comment patterns like section headers.
 */
function extractSections(src, fnName) {
  const fnStart = src.indexOf(`function ${fnName}(`);
  if (fnStart === -1) return [];

  // Find the function body (up to next top-level function or 15000 chars)
  const chunk = src.slice(fnStart, fnStart + 15000);
  const sections = [];

  for (const m of chunk.matchAll(/\{\/\*\s*(?:[─\-]+\s*)?(?:\d+\.)?\s*([A-Za-z][^\n*]{2,80}?)\s*(?:[─\-]+\s*)?\*\/\}/g)) {
    const label = m[1].trim().replace(/^[─\-]+|[─\-]+$/g, '').trim();
    if (label.length > 2 && label.length < 80 && !sections.includes(label)) {
      sections.push(label);
    }
  }
  return sections;
}

/**
 * Find the line number of a function declaration in the source.
 */
function findLineNumber(src, fnName) {
  const lines = src.split('\n');
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes(`function ${fnName}(`)) return i + 1;
  }
  return null;
}

// ════════════════════════════════════════════════════════════
// PARSERS
// ════════════════════════════════════════════════════════════

/**
 * Parse a JSON token file into structured tokens.
 */
function parseJsonTokens(src, filePath) {
  let parsed;
  try { parsed = JSON.parse(src); } catch { return { filePath, type: 'json-tokens', tokens: {}, flatTokens: {} }; }

  // Flatten nested JSON into dot-notation keys
  const flat = {};
  function flatten(obj, prefix = '') {
    for (const [k, v] of Object.entries(obj)) {
      const key = prefix ? `${prefix}.${k}` : k;
      if (typeof v === 'object' && v !== null && !Array.isArray(v)) {
        flatten(v, key);
      } else {
        flat[key] = v;
      }
    }
  }
  flatten(parsed);

  return {
    filePath,
    type: 'json-tokens',
    tokens: {},
    flatTokens: flat,
    rawJson: parsed,
  };
}

/**
 * Parse a JSX wireframe file.
 */
function parseJsx(src, filePath) {
  return {
    filePath,
    type: 'jsx-wireframe',
    tokenVars:  detectTokenVars(src),
    screens:    detectScreenRegistry(src),
    components: detectComponents(src),
    dataObjects: detectDataObjects(src),
  };
}

/**
 * Parse an HTML wireframe file.
 */
function parseHtmlWireframe(src, filePath) {
  const screens = detectScreenRegistry(src);
  const components = detectComponents(src);
  const tokenVars = detectTokenVars(src);
  const dataObjects = detectDataObjects(src);

  // Build section map: for each screen, find matching function and extract sections
  const pageSections = {};
  const pageLineNumbers = {};

  for (const screen of screens) {
    // Try to find the function for this screen
    // Strategy: look for a function whose name matches the screen id
    const candidateFnNames = buildFnCandidates(screen.id, screen.label);
    for (const fnName of candidateFnNames) {
      const lineNum = findLineNumber(src, fnName);
      if (lineNum) {
        const sections = extractSections(src, fnName);
        if (sections.length) pageSections[screen.id] = sections;
        pageLineNumbers[screen.id] = { fn: fnName, line: lineNum };
        break;
      }
    }
  }

  return {
    filePath,
    type: 'html-wireframe',
    tokenVars,
    screens,
    components,
    dataObjects,
    pageSections,
    pageLineNumbers,
  };
}

/**
 * Build candidate function names from a screen id and label.
 * e.g. "contacts-populated" → ["ContactsPopulated", "ContactsPopulatedMobile", ...]
 */
function buildFnCandidates(id, label) {
  const candidates = [];

  // From id: contacts-populated → ContactsPopulated
  const fromId = id.split(/[-_]/).map(s => s.charAt(0).toUpperCase() + s.slice(1)).join('');
  candidates.push(fromId);
  candidates.push(fromId + 'Mobile');
  candidates.push(fromId + 'Page');

  // From label: strip special chars, PascalCase
  if (label) {
    const fromLabel = label.replace(/[^a-zA-Z0-9\s]/g, '').trim().split(/\s+/)
      .map(s => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase()).join('');
    if (!candidates.includes(fromLabel)) candidates.push(fromLabel);
    if (!candidates.includes(fromLabel + 'Mobile')) candidates.push(fromLabel + 'Mobile');
  }

  // Desktop variants
  const deskFromId = 'Desk' + fromId.replace(/^Desk/, '');
  candidates.push(deskFromId);

  return candidates;
}

/**
 * Parse an HTML design guide file.
 */
function parseHtmlDesignGuide(src, filePath) {
  // Section headings
  const sections = [...src.matchAll(/<h[23][^>]*>([^<]+)<\/h[23]>/g)].map(m => m[1].trim());

  // Design rules (must/never/always statements)
  const rules = [];
  for (const m of src.matchAll(/<(?:li|p)[^>]*>([^<]{20,300})<\/(?:li|p)>/g)) {
    const text = m[1].replace(/<[^>]+>/g, '').trim();
    if (/never|always|must|NEVER|ALWAYS|don't|do not/i.test(text)) rules.push(text);
  }

  // Token vars from inline script
  const tokenVars = detectTokenVars(src);

  // Typography
  const fonts = [...new Set([...src.matchAll(/font-family:\s*['"]?([^'";,<\n]{3,40})/g)].map(m => m[1].trim()))];

  // Try to extract description/about from meta or first paragraph
  let description = '';
  const metaDesc = src.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
  if (metaDesc) description = metaDesc[1];

  return {
    filePath,
    type: 'html-design-guide',
    tokenVars,
    screens: [],
    components: [],
    dataObjects: {},
    pageSections: {},
    sections,
    rules: rules.slice(0, 30),
    fonts,
    description,
  };
}

// ════════════════════════════════════════════════════════════
// MERGE — combine all parsed sources
// ════════════════════════════════════════════════════════════
function mergeAll(parsedList) {
  const result = {
    tokenVars:      {},     // { varName: { key: val } }
    flatTokens:     {},     // from JSON token files
    rawJson:        null,   // raw JSON token object
    screens:        {},     // keyed by id
    components:     new Set(),
    dataObjects:    {},
    pageSections:   {},
    pageLineNumbers:{},
    rules:          [],
    fonts:          [],
    sources:        [],
    description:    '',
    designGuideSections: [],
  };

  // Process in order: JSON tokens, design guides (base), then wireframes (authoritative)
  const ordered = [
    ...parsedList.filter(p => p.type === 'json-tokens'),
    ...parsedList.filter(p => p.type === 'html-design-guide'),
    ...parsedList.filter(p => p.type === 'jsx-wireframe'),
    ...parsedList.filter(p => p.type === 'html-wireframe'),
  ];

  for (const p of ordered) {
    result.sources.push(path.basename(p.filePath));

    // Token vars: merge, later files win
    if (p.tokenVars) {
      for (const [varName, entries] of Object.entries(p.tokenVars)) {
        result.tokenVars[varName] = { ...(result.tokenVars[varName] || {}), ...entries };
      }
    }

    // JSON tokens
    if (p.flatTokens) Object.assign(result.flatTokens, p.flatTokens);
    if (p.rawJson) result.rawJson = p.rawJson;

    // Screens
    for (const screen of (p.screens || [])) {
      if (!result.screens[screen.id]) {
        result.screens[screen.id] = screen;
      } else {
        const ex = result.screens[screen.id];
        result.screens[screen.id] = { ...ex, ...screen,
          desc:  screen.desc  || ex.desc  || '',
          label: screen.label || ex.label || screen.id,
          group: screen.group || ex.group || 'App',
        };
      }
    }

    // Components
    (p.components || []).forEach(c => result.components.add(c));

    // Data objects
    Object.assign(result.dataObjects, p.dataObjects || {});

    // Page sections (wireframe sections win)
    for (const [id, secs] of Object.entries(p.pageSections || {})) {
      if (!result.pageSections[id] || secs.length > result.pageSections[id].length) {
        result.pageSections[id] = secs;
      }
    }

    // Page line numbers
    Object.assign(result.pageLineNumbers, p.pageLineNumbers || {});

    // Rules, fonts, description
    if (p.rules) result.rules.push(...p.rules);
    if (p.fonts) result.fonts.push(...p.fonts);
    if (p.description && !result.description) result.description = p.description;
    if (p.sections) result.designGuideSections.push(...p.sections);
  }

  // Final sorted screen list
  result.screenList = Object.values(result.screens)
    .sort((a, b) => (a.num || 999) - (b.num || 999));

  result.components = [...result.components]
    .filter(c => /^[A-Z]/.test(c) && c.length > 2)
    .sort();

  // Deduplicate
  result.rules = [...new Set(result.rules)];
  result.fonts = [...new Set(result.fonts)];

  return result;
}

// ════════════════════════════════════════════════════════════
// GENERATORS — all project-agnostic
// ════════════════════════════════════════════════════════════

/**
 * Classify components into categories:
 * - screens: match a screen id (page-level components)
 * - shared: reusable primitives (PhoneFrame, TopNav, Icon, etc.)
 * - desktop: desktop-specific screen variants
 */
function classifyComponents(components, screenList) {
  const screenIds = new Set(screenList.map(s => s.id));
  const screens = [];
  const shared = [];
  const desktop = [];

  for (const c of components) {
    const lc = c.toLowerCase();
    if (lc.startsWith('desk') || lc.includes('desktop')) {
      desktop.push(c);
    } else if (lc === 'app' || lc === 'phone' || lc === 'phoneframe') {
      // Skip App wrapper and phone frame from screen list
      shared.push(c);
    } else {
      // Check if it maps to a known screen
      const isScreen = screenList.some(s => {
        const fnId = s.id.split(/[-_]/).map(w => w.charAt(0).toUpperCase() + w.slice(1)).join('');
        return c === fnId || c === fnId + 'Mobile' || c === fnId + 'Page';
      });
      if (isScreen) {
        screens.push(c);
      } else {
        shared.push(c);
      }
    }
  }

  return { screens, shared, desktop };
}

/**
 * Generate CLAUDE.md — project-agnostic fast-reference.
 */
function genClaudeMd(data, projectName) {
  const { tokenVars, flatTokens, screenList, components, sources, rules,
          fonts, pageLineNumbers, designGuideSections } = data;

  // Group screens
  const groups = {};
  for (const s of screenList) {
    const g = s.group || 'App';
    if (!groups[g]) groups[g] = [];
    groups[g].push(s);
  }

  // Token reference table
  let tokenRef = '';
  if (Object.keys(tokenVars).length > 0) {
    tokenRef = '## Token Variables (from wireframes)\n\n';
    for (const [varName, entries] of Object.entries(tokenVars)) {
      tokenRef += `### \`${varName}\`\n`;
      tokenRef += '| Key | Value |\n|-----|-------|\n';
      for (const [k, v] of Object.entries(entries)) {
        tokenRef += `| \`${k}\` | \`${v}\` |\n`;
      }
      tokenRef += '\n';
    }
  }

  // JSON tokens reference
  let jsonTokenRef = '';
  if (Object.keys(flatTokens).length > 0) {
    jsonTokenRef = '## Design Tokens (from JSON)\n\n';
    jsonTokenRef += '| Path | Value |\n|------|-------|\n';
    for (const [k, v] of Object.entries(flatTokens)) {
      jsonTokenRef += `| \`${k}\` | \`${v}\` |\n`;
    }
    jsonTokenRef += '\n';
  }

  // Screen index with line numbers
  let screenIndex = '';
  for (const [group, screens] of Object.entries(groups)) {
    screenIndex += `### ${group} (${screens.length} screens)\n`;
    for (const s of screens) {
      const ln = pageLineNumbers[s.id];
      const lineInfo = ln ? ` → \`${ln.fn}\` L${ln.line}` : '';
      screenIndex += `  - \`${s.id}\` — **${s.label}**${s.desc ? `: ${s.desc}` : ''}${lineInfo}\n`;
    }
    screenIndex += '\n';
  }

  // Classify components
  const classified = classifyComponents(components, screenList);
  const sharedList = classified.shared
    .filter(c => c !== 'App')
    .map(c => `  - \`${c}\``)
    .join('\n');

  // Design rules
  const rulesList = rules.slice(0, 15).map((r, i) => `${i + 1}. ${r}`).join('\n');

  // Font list
  const fontList = fonts.length > 0 ? fonts.map(f => `  - \`${f}\``).join('\n') : '  - *(detect from design guide)*';

  return `# ${projectName} — Claude Code Brief
> AUTO-GENERATED · Sources: ${sources.join(', ')}
> **Read this entire file before writing any code. Every session.**

---

## ⚠️ WIREFRAME ARTIFACTS — DO NOT SHIP

The source wireframes contain design-review scaffolding that is **NOT part of the production site**. Strip these before/while translating to production code:

- **\`<Annotation>\` components** and any child text — callout boxes (often with an ⓘ icon) that explain design intent to a human reviewer. They are review notes, not user-facing content. Delete every \`<Annotation>...</Annotation>\` block entirely.
- **The review switcher / wireframe page tabs** — the top-of-file control that flips between screens (driven by the \`SCREENS\` registry). This is a review harness for viewing many screens in one HTML file. Production uses real routing (React Router / Next.js App Router / Expo Router), not this switcher. The product's *real* navigation lives inside the page components.
- **Placeholder labels** — any text that exists only to label a preview region (e.g. "[chart goes here]", "Demo", "State: empty"). Replace with the real element / real content, not the label text.
- **\`.backup.html\` / \`archive/\` files** — not sources. Ignore.
- **Inline review comments** — the \`{/* ─── Section name ─── */}\` section comments are for reading the wireframe; don't carry them into production JSX.

When in doubt: if it exists only to help a human review the wireframe, it does not ship.

---

## Sources

| File | Purpose |
|------|---------|
${sources.map(s => `| \`${s}\` | ${s.includes('wireframe') || s.includes('SCREEN') ? 'Wireframes' : s.includes('guide') ? 'Design Guide' : s.includes('token') ? 'Design Tokens' : 'Source'} |`).join('\n')}

---

${tokenRef}${jsonTokenRef}## All Screens (${screenList.length} total)

${screenIndex}---

## Shared Components (reuse before reinventing)
${sharedList || '  - *(none detected — check wireframes)*'}

---

## Typography
${fontList}

---

## Design Rules (from design guide)
${rulesList || '*(Run with design guide HTML to extract rules)*'}

---

## Design Guide Sections
${designGuideSections.length > 0 ? designGuideSections.map(s => `- ${s}`).join('\n') : '*(Run with design guide HTML to extract sections)*'}

---

## How to Build a Screen
1. \`cat specs/[screen-id].md\`  ← read spec first
2. Import tokens from \`tokens.ts\`, data from \`data.ts\`
3. Build section by section matching the wireframe
4. **Skip every \`<Annotation>\` block and wireframe tab bar** — see "Wireframe Artifacts" at top
5. Test all states (populated, empty, loading, error)
`;
}

/**
 * Generate tokens.ts — converts detected token vars + JSON tokens into TypeScript.
 */
function genTokensTs(data, projectName) {
  const { tokenVars, flatTokens, rawJson } = data;

  let output = `/**
 * ${projectName} Design Tokens
 * AUTO-GENERATED — do not edit. Regenerate: node translate-to-claude-code.js
 */\n\n`;

  // Export each detected token variable
  for (const [varName, entries] of Object.entries(tokenVars)) {
    const lines = Object.entries(entries)
      .map(([k, v]) => {
        let val;
        if (typeof v === 'string' && !v.match(/^\d+$/)) {
          // Use double quotes if value contains single quotes, else single quotes
          val = v.includes("'") ? `"${v}"` : `'${v}'`;
        } else {
          val = v;
        }
        return `  ${k.padEnd(16)}: ${val},`;
      })
      .join('\n');

    output += `export const ${varName} = {\n${lines}\n} as const;\n\n`;
    output += `export type ${varName}Key = keyof typeof ${varName};\n\n`;
  }

  // Export JSON tokens if available
  if (rawJson) {
    output += `// ── Structured Tokens (from JSON) ────────────────────────\n`;
    output += `export const tokens = ${JSON.stringify(rawJson, null, 2)} as const;\n\n`;
    output += `export type Tokens = typeof tokens;\n`;
  }

  return output;
}

/**
 * Generate data.ts — exports detected data objects as typed constants.
 */
function genDataTs(data, projectName) {
  const { dataObjects } = data;

  let output = `/**
 * ${projectName} Mock Data
 * AUTO-GENERATED — replace with API calls in production.
 */\n\n`;

  if (Object.keys(dataObjects).length === 0) {
    output += `// No data arrays detected in wireframes.\n`;
    output += `// Add mock data here as needed during development.\n`;
    return output;
  }

  for (const [name, body] of Object.entries(dataObjects)) {
    output += `export const ${name} = [\n${body}\n];\n\n`;
  }

  return output;
}

/**
 * Generate a spec file for a screen or group of screens.
 */
function genScreenSpec(screen, sections, lineInfo) {
  const sectionLines = sections.length > 0
    ? sections.map(s => `- ${s}`).join('\n')
    : '- *(see wireframe for section breakdown)*';

  const lineRef = lineInfo
    ? `\n> Function: \`${lineInfo.fn}\` · Line: ${lineInfo.line}`
    : '';

  return `# ${screen.label}
> ID: \`${screen.id}\` · Group: ${screen.group || 'App'}${lineRef}

## Description
${screen.desc || `${screen.label} screen — see wireframe for details.`}

## Sections (from wireframe)
${sectionLines}

## State
- See wireframe for state management requirements

## Data
- See wireframe for data requirements

## Notes
- Reference wireframe for visual details and interactions
`;
}

// ════════════════════════════════════════════════════════════
// MAIN
// ════════════════════════════════════════════════════════════
async function main() {
  // 1. Read + detect
  const files = FILES.map(filePath => {
    const src  = readFile(filePath);
    const type = detectType(filePath, src);
    return { filePath, src, type };
  }).filter(f => f.src && f.type !== 'unknown');

  console.log('Detected types:');
  files.forEach(f => console.log(`  ${path.basename(f.filePath).padEnd(45)} → ${f.type}`));
  console.log();

  // 2. Detect project name
  const projectName = detectProjectName(files);
  console.log(`Project: ${projectName}\n`);

  // 3. Parse
  const parsed = files.map(f => {
    if (f.type === 'json-tokens')       return parseJsonTokens(f.src, f.filePath);
    if (f.type === 'jsx-wireframe')     return parseJsx(f.src, f.filePath);
    if (f.type === 'html-wireframe')    return parseHtmlWireframe(f.src, f.filePath);
    if (f.type === 'html-design-guide') return parseHtmlDesignGuide(f.src, f.filePath);
  }).filter(Boolean);

  // 4. Merge
  console.log('Merging sources...');
  const data = mergeAll(parsed);

  console.log(`  ${Object.keys(data.tokenVars).length} token variables (${Object.values(data.tokenVars).reduce((a, v) => a + Object.keys(v).length, 0)} entries)`);
  console.log(`  ${Object.keys(data.flatTokens).length} JSON token paths`);
  console.log(`  ${data.screenList.length} screens across ${[...new Set(data.screenList.map(s => s.group))].length} groups`);
  console.log(`  ${data.components.length} components detected`);
  console.log(`  ${Object.keys(data.dataObjects).length} data arrays detected`);
  console.log(`  ${data.rules.length} design rules extracted`);
  console.log();

  // 5. Write
  console.log('Writing package...');
  write('CLAUDE.md',    genClaudeMd(data, projectName));
  write('tokens.ts',    genTokensTs(data, projectName));
  write('data.ts',      genDataTs(data, projectName));

  // Screen specs — one per screen
  let specsWritten = 0;
  for (const screen of data.screenList) {
    const sections = data.pageSections[screen.id] || [];
    const lineInfo = data.pageLineNumbers[screen.id] || null;
    write(`specs/${screen.id}.md`, genScreenSpec(screen, sections, lineInfo));
    specsWritten++;
  }

  console.log(`\n✅  Done — ${specsWritten} screen specs + ${Object.keys(data.tokenVars).length} token vars written to: ${path.resolve(OUT)}`);
  console.log(`\n── In Claude Code ────────────────────────────────`);
  console.log(`  cd ${OUT} && claude .`);
  console.log(`  → "Build [screen-id] using specs/[screen-id].md"`);
  console.log(`\n── Regenerate after updates ──────────────────────`);
  console.log(`  node translate-to-claude-code.js [files...] --out ${OUT}`);
  console.log();
}

main().catch(console.error);
