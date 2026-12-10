#!/usr/bin/env node
/**
 * @types/node decides which Node APIs tsc accepts, so its major has to be the
 * one production runs (engines.node). A newer one typechecks calls that do not
 * exist at runtime.
 */
import { readFileSync } from 'node:fs';

const pkg = JSON.parse(
  readFileSync(new URL('../package.json', import.meta.url), 'utf8'),
);
const major = (range) => range.match(/\d+/)[0];
const types = major(pkg.devDependencies['@types/node']);
const engine = major(pkg.engines.node);

if (types !== engine) {
  console.error(
    `@types/node is on ${types} but engines.node is ${engine}: pin @types/node to ^${engine}.`,
  );
  process.exit(1);
}
console.log(`@types/node ${types} matches engines.node`);
