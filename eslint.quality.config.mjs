import nextTs from "eslint-config-next/typescript";
import sonarjs from "eslint-plugin-sonarjs";

const parser = nextTs.find((entry) => entry.languageOptions?.parser)
  .languageOptions.parser;

const qualityConfig = [
  {
    files: [
      "src/**/*.{ts,tsx,js,mjs}",
      "public/my-cheongyak/app.js",
      "public/my-cheongyak/http-status.js",
      "public/my-cheongyak/modules/*.js",
    ],
    languageOptions: {
      parser,
      parserOptions: { ecmaVersion: "latest", sourceType: "module" },
    },
    plugins: { sonarjs },
    rules: {
      "sonarjs/cognitive-complexity": ["warn", 15],
      "sonarjs/no-identical-functions": "warn",
      "sonarjs/no-duplicated-branches": "warn",
      "sonarjs/no-unused-collection": "warn",
      "sonarjs/no-inverted-boolean-check": "warn",
      "sonarjs/no-redundant-boolean": "warn",
      "sonarjs/no-small-switch": "warn",
      "sonarjs/no-nested-template-literals": "warn",
    },
  },
];

export default qualityConfig;
