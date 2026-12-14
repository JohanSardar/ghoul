import { ghoulRules } from "@ghoul/checks";
import ts from "typescript-eslint";
export default [
  { ignores: ["**/dist/**"] },
  ...ts.configs.recommended,
  {
    files: ["apps/**/*.{ts,tsx}"],
    rules: ghoulRules,
  },
];
