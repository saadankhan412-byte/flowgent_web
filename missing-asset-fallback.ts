import { existsSync } from "node:fs";
import { resolve } from "node:path";
import type { Plugin } from "vite";

// Some original images under src/assets were intentionally left out of the repository.
// An import of a missing image becomes "" instead of failing the build, and starts
// working by itself as soon as the file is added back at its original path.
// The import statement is rewritten in the importing file (not resolved to a virtual
// module) so the server render and the browser bundle always agree.
export function missingAssetFallback(): Plugin {
  const importRe =
    /import\s+([A-Za-z_$][\w$]*)\s+from\s+(["'])(@\/assets\/[^"']+\.(?:png|jpe?g|webp|svg|gif))\2;?/gi;
  return {
    name: "flowgent-missing-asset-fallback",
    enforce: "pre",
    transform(code, id) {
      if (!/\/src\/.+\.[jt]sx?(\?|$)/.test(id) || !code.includes("@/assets/")) return null;
      let changed = false;
      const next = code.replace(importRe, (statement, name: string, _quote: string, source: string) => {
        if (existsSync(resolve(process.cwd(), "src", source.slice(2)))) return statement;
        changed = true;
        return `const ${name} = "";`;
      });
      return changed ? { code: next, map: null } : null;
    },
  };
}
