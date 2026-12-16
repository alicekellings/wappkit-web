// Restore server-side routes that build-static-export.mjs moved into .export-stash
// when a build was interrupted before its moveBack() step could run.
// Skips anything that already exists in the working tree, so this is safe to run
// repeatedly and cannot overwrite a restored file.
import { existsSync, mkdirSync, renameSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";

const root = process.cwd();
const stash = join(root, ".export-stash");

const SERVER_SIDE = [
  "app/api",
  "app/ops",
  "app/go",
  "app/(studio)/studio/api",
  "middleware.ts",
  "app/(marketing)/checkout/success",
];

const stashPath = (rel) => join(stash, rel);

let restored = 0;
for (const rel of SERVER_SIDE) {
  const src = stashPath(rel);
  if (!existsSync(src)) {
    console.log(`[restore] not in stash, skipped: ${rel}`);
    continue;
  }
  const dst = join(root, rel);
  if (existsSync(dst)) {
    console.log(`[restore] already present, skipped: ${rel}`);
    continue;
  }
  mkdirSync(dirname(dst), { recursive: true });
  renameSync(src, dst);
  restored++;
  console.log(`[restore] restored: ${rel}`);
}

rmSync(stash, { recursive: true, force: true });
console.log(`[restore] done, ${restored} path(s) restored, stash removed`);
