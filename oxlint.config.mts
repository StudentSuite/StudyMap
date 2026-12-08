import cloudflare from "@cloudflare/oxlint-config";
import { defineConfig } from "oxlint";

export default defineConfig({
  extends: [cloudflare],
  env: cloudflare.env,
  ignorePatterns: [...cloudflare.ignorePatterns, "**/.*/**", "public/**"],
  // ESLint still runs here, so its disable comments are not unused.
  options: { ...cloudflare.options, reportUnusedDisableDirectives: "off" },
  rules: {
    // Async event handlers are normal in React; other promise misuse is still reported.
    "@typescript-eslint/no-misused-promises": ["error", { checksVoidReturn: false }],
    // `!= null` deliberately covers null and undefined.
    eqeqeq: ["error", "always", { null: "ignore" }],
    // Style preferences this project does not enforce.
    "@nkzw/no-instanceof": "off",
    curly: "off",
    "import/consistent-type-specifier-style": "off",
    "import/no-namespace": "off",
    "no-constant-binary-expression": "off",
    "no-control-regex": "off",
    "no-undef": "off",
    "quality/no-array-filter-map": "off",
    "quality/no-chained-type-assertions": "off",
    "quality/no-conditional-empty-object-spread": "off",
    "quality/no-known-value-widening": "off",
    "typescript/array-type": "off",
    "typescript/consistent-type-imports": "off",
    "unicorn/catch-error-name": "off",
    "unicorn/consistent-function-scoping": "off",
    "unicorn/no-array-fill-with-reference-type": "off",
    "unicorn/numeric-separators-style": "off",
    "unicorn/prefer-at": "off",
    "unicorn/prefer-import-meta-properties": "off",
    "unicorn/prefer-node-protocol": "off",
    "unicorn/prefer-number-properties": "off",
    "unicorn/prefer-string-raw": "off",
    "unicorn/prefer-string-replace-all": "off",
    "unicorn/prefer-top-level-await": "off",
    // Logging to the console is intentional here.
    "no-console": "off",
    // Type safety and framework rules, deferred: each finding needs its own decision.
    "quality/no-unsafe-dictionary-type": "off",
    "react/purity": "off",
    "typescript/await-thenable": "off",
    "typescript/no-non-null-assertion": "off",
    "typescript/no-unnecessary-type-assertion": "off",
    "typescript/no-unsafe-argument": "off",
    "typescript/no-unsafe-assignment": "off",
    "typescript/no-unsafe-call": "off",
    "typescript/no-unsafe-return": "off",
    "typescript/no-unsafe-type-assertion": "off",
    "typescript/require-array-sort-compare": "off",
    "typescript/use-unknown-in-catch-callback-variable": "off",
    // Temporary: fixed rule by rule in the commits that follow.
    "no-empty": "off",
    "no-unused-vars": "off",
    "react/button-has-type": "off",
    "typescript/no-floating-promises": "off",
  },
  overrides: [
    // The preset turns these back on per file type, so they are switched off again here.
    {
      files: ["**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}"],
      rules: {
        "typescript/no-floating-promises": "off",
      },
    },
  ],
});
