import { cp, mkdir, rm, copyFile } from "node:fs/promises";
await rm("dist", { recursive: true, force: true });
await mkdir("dist", { recursive: true });
await cp("site", "dist", { recursive: true });
await copyFile("src/memory.mjs", "dist/memory.mjs");
console.log("Static site built in dist/");
