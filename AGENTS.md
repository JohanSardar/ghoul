# Ghoul

Read [the guide](README.md). Work from the requested interaction and feedback. Build from scratch. Never use another frontend as a visual or implementation reference.

- Use packages/ui/src for reusable controls, their types and tokens. Keep app data, storage, network calls and permissions with consumers. Use native semantics and preserve accessible names, focus, reduced motion and keyboard behavior.
- Use apps/studio for interactive examples. Keep copied code aligned with the actual public API. The package exposes only its entry point and stylesheet. Preserve existing contracts when practical and document any migration.
- Before adding a restriction show an actual mistake it catches and a legitimate example it permits. Keep data-driven geometry possible. checks/contracts.tsx exercises the types and checks/lint.test.js exercises Studio import and inline hex color rules.
- Run npm run check. Exercise touched controls in both themes, narrow and wide, with keyboard, long labels and disabled states as relevant. Validate the packed output separately. Exercise both application consumers for shared changes once connected. Never claim adoption from a Studio test alone.
