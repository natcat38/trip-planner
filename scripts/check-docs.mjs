#!/usr/bin/env node
/**
 * Fails when the docs an agent reads before coding name something that is not
 * in the repo. Covers CLAUDE.md, AGENTS.md, knowledge/ and the Tech Scope:
 *
 *   - backticked paths: `src/proxy.ts`, `knowledge/index.md`, `docs/adr/0003`
 *   - backticked helper and field names: `requireTripAccess(tripId)`, `updatedAt`
 *   - `function name(` declarations inside code fences
 *   - relative markdown links and `@file` imports (memory/MEMORY.md too)
 *
 * Not checked: routes (`/trips`), npm packages (`@scope/name`), env var names.
 *
 *   node scripts/check-docs.mjs     # exit 1 on any miss
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const read = (file) => readFileSync(join(ROOT, file), 'utf8');
const has = (path) => existsSync(join(ROOT, path));

const repoFiles = execFileSync(
  'git',
  ['ls-files', '--cached', '--others', '--exclude-standard'],
  { cwd: ROOT, encoding: 'utf8' },
)
  .split('\n')
  .filter((file) => file && has(file));
const basenames = new Set(repoFiles.map((file) => basename(file)));

const DOCS = repoFiles.filter(
  (file) =>
    /^knowledge\/.*\.md$/.test(file) ||
    ['CLAUDE.md', 'AGENTS.md', 'docs/Trip_Planner_Tech_Scope.md'].includes(
      file,
    ),
);

// Named in the docs, deliberately not files in this repo.
const NOT_REPO_PATHS = new Set([
  '.env', // gitignored: present on a laptop, absent in CI
  'node/1234567', // example OSM sourceId
  'transitous.org/sources/', // a website
]);

// Every name the code uses. TypeScript is parsed, so that a helper surviving
// only in a comment or a test title does not count as existing.
const names = new Set();
for (const file of repoFiles) {
  if (/\.(ts|tsx|mts|js|mjs)$/.test(file)) {
    const visit = (node) => {
      if (ts.isIdentifier(node)) names.add(node.text);
      ts.forEachChild(node, visit);
    };
    visit(ts.createSourceFile(file, read(file), ts.ScriptTarget.Latest));
  } else if (
    /\.(prisma|json|yml)$/.test(file) &&
    file !== 'package-lock.json'
  ) {
    for (const name of read(file).match(/[A-Za-z_]\w*/g) ?? []) names.add(name);
  }
}

const FILE_EXT =
  /\.(ts|tsx|mts|js|mjs|cjs|json|md|prisma|css|yml|yaml|toml|sql|tf|sh|html)$/;

function isMissingPath(word, doc) {
  // Routes, packages, URLs, home-folder paths and code are not repo paths.
  if (/^[/@~]|[:(){}<>|'"=]/.test(word)) return false;
  const isPath =
    word.includes('/') || FILE_EXT.test(word) || /^\.[a-z]/.test(word);
  if (!isPath || NOT_REPO_PATHS.has(word)) return false;

  const adr = word.match(/^(?:docs\/)?adr\/(\d{4})$/);
  if (adr) return !repoFiles.some((f) => f.startsWith(`docs/adr/${adr[1]}-`));

  // A glob is checked up to its first wildcard segment.
  const target = word.includes('*')
    ? word.slice(0, word.indexOf('*')).replace(/[^/]*$/, '')
    : word;
  if (has(target) || has(join(dirname(doc), target))) return false;
  return word.includes('/') || !basenames.has(word);
}

function missingNames(span) {
  const call = span.match(/^([A-Za-z_]\w*)\(.*\)$/);
  const dotted =
    !FILE_EXT.test(span) && /^[A-Za-z_]\w*(\.[A-Za-z_]\w*)+$/.test(span);
  const camel = /^[a-z]+[A-Z]\w*$/.test(span);
  const wanted = call
    ? [call[1]]
    : dotted
      ? span.split('.')
      : camel
        ? [span]
        : [];
  return wanted.filter((name) => !names.has(name));
}

const errors = [];

for (const doc of DOCS) {
  // Blank out fenced blocks (keeping line numbers), checking only the helpers
  // they declare.
  let fenced = false;
  const prose = read(doc)
    .split('\n')
    .map((line, i) => {
      if (/^\s*```/.test(line)) {
        fenced = !fenced;
        return '';
      }
      if (!fenced) return line;
      for (const [, name] of line.matchAll(/\bfunction (\w+)\s*\(/g))
        if (!names.has(name))
          errors.push(`${doc}:${i + 1}: no such function in code: ${name}`);
      return '';
    })
    .join('\n');

  for (const { 1: span, index } of prose.matchAll(/`([^`]+)`/g)) {
    const at = `${doc}:${prose.slice(0, index).split('\n').length}`;
    for (const word of span.split(/\s+/))
      if (isMissingPath(word, doc)) errors.push(`${at}: no such path: ${word}`);
    for (const name of missingNames(span))
      errors.push(`${at}: no such name in code: ${name}`);
  }
}

const linked = [...DOCS, 'memory/MEMORY.md'];
for (const doc of linked) {
  const text = read(doc);
  const targets = [
    ...text.matchAll(/\]\(([^)\s]+)\)/g),
    ...text.matchAll(/^@(\S+)$/gm),
  ].map((match) => match[1]);
  for (const target of targets) {
    // Root-relative links belong to the OKF validator (okf.yml).
    if (/^(https?:|mailto:|#|\/)/.test(target)) continue;
    if (!has(join(dirname(doc), target.split('#')[0])))
      errors.push(`${doc}: broken link: ${target}`);
  }
}

if (errors.length) {
  console.error(`docs check: ${errors.length} problem(s)`);
  for (const error of errors) console.error(`  ${error}`);
  process.exit(1);
}
console.log(`docs check: ${linked.length} files OK`);
