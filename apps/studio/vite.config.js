import { fileURLToPath } from "node:url";
const source = fileURLToPath(
  new URL("../../packages/ui/src/", import.meta.url),
);
export default ({ command }) => ({
  resolve: {
    alias:
      command === "serve"
        ? [
            { find: /^@ghoul\/ui$/, replacement: source + "index.tsx" },
            { find: "@ghoul/ui/style.css", replacement: source + "style.css" },
          ]
        : [],
  },
});
