import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier";
import tseslint from "typescript-eslint";

export default [
  ...tseslint.configs.recommended,
  ...nextCoreWebVitals,
  prettier,
  {
    ignores: ["node_modules/**", ".next/**", "dist/**"],
  },
];
