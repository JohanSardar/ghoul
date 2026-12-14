import test from "node:test";
import assert from "node:assert/strict";
import { ESLint } from "eslint";
const lint = new ESLint();
for (const [source, expected] of [
  ['<div style={{color:"#444"}}/>', ["no-restricted-syntax"]],
  ['<div style={{color:"var(--gh-ink)",width:progress+"%"}}/>', []],
  [
    'import {Button} from "../../../packages/ui/src/index"; <Button>Save</Button>',
    ["no-restricted-imports"],
  ],
  ['import {Button} from "@ghoul/ui"; <Button>Save</Button>', []],
  // A hand-rolled photo dialog from an early Rinkie study: any press inside
  // closed it, it had no title and its Close button had no handler.
  [
    '<dialog className="photoView" aria-label={caption} onClick={(e) => e.currentTarget.close()}><img src={src} alt={alt} /><button type="button">Close</button></dialog>',
    ["no-restricted-syntax"],
  ],
  [
    '<div role="menu"><button role="menuitem">Copy</button></div>',
    ["no-restricted-syntax", "no-restricted-syntax"],
  ],
  [
    'import {Dialog} from "@ghoul/ui"; <Dialog open title={caption} onClose={close}><img src={src} alt={alt} /></Dialog>',
    [],
  ],
  [
    '<div role="group" aria-label="Size"><button aria-pressed="true">Small</button></div>',
    [],
  ],
]) {
  test(source, async () => {
    const [report] = await lint.lintText(source, {
      filePath: "apps/studio/src/Consumer.tsx",
    });
    assert.deepEqual(
      report.messages.map((m) => m.ruleId),
      expected,
    );
  });
}
