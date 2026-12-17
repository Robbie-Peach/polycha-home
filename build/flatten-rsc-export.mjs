import { copyFile, readdir } from "node:fs/promises";
import { join, relative, resolve } from "node:path";

const outDir = resolve("out");

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name.startsWith("__next.")) {
        await flattenSegmentDir(dir, fullPath, entry.name);
      } else {
        await walk(fullPath);
      }
    }
  }
}

async function flattenSegmentDir(parentDir, currentDir, prefix) {
  const entries = await readdir(currentDir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = join(currentDir, entry.name);
    if (entry.isDirectory()) {
      await flattenSegmentDir(parentDir, fullPath, `${prefix}.${entry.name}`);
    } else if (entry.isFile() && entry.name.endsWith(".txt")) {
      const flatName = `${prefix}.${entry.name}`;
      const destPath = join(parentDir, flatName);
      await copyFile(fullPath, destPath);
      console.log(`Flattened ${relative(outDir, fullPath)} -> ${relative(outDir, destPath)}`);
    }
  }
}

await walk(outDir);
