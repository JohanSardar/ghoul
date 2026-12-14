import assert from "node:assert/strict";
import { test } from "node:test";
import { fitWorkspace } from "../packages/ui/dist/index.js";

const navigation = { pinned: true, min: 180, width: 224 };
const detail = { min: 320, width: 328 };
const pair = { min: 360, share: 0.68, inset: 2 };

test("navigation folds first, a split folds second, the active detail stays usable", () => {
  const options = { mainMin: 440, gap: 4, navigation, detail, pair };
  const fit = (width) => fitWorkspace(width, options);
  const start = fit(1520);
  assert.equal(start.nav.width, 224);
  assert.equal(start.side.width, 328);
  assert.equal(fit(1230).nav.width, 180);
  assert.equal(fit(1229).nav, undefined);
  assert.equal(fit(1046).split.width, 360);
  assert.equal(fit(1045).split, undefined);
  assert.equal(fit(764).main, 440);
  assert.equal(fit(763).detailOnly, true);
  assert.deepEqual(fit(1520), start);
});
test("resizing never overwrites an explicit choice or overflows the frame", () => {
  for (const pinned of [true, false])
    for (const gap of [0, 2, 4, 6])
      for (const side of [undefined, detail, { min: 320, preferredMin: 460 }])
        for (const split of [undefined, pair]) {
          const nav = Object.freeze({ ...navigation, pinned, width: 360 });
          let open = false;
          for (let w = 0; w <= 2000; w++) {
            const layout = fitWorkspace(w, {
              mainMin: 440,
              gap,
              navigation: nav,
              detail: side,
              pair: split,
            });
            assert.ok(!open || layout.nav);
            open = !!layout.nav;
            if (!pinned) assert.equal(open, false);
            if (layout.detailOnly) {
              assert.equal(layout.main, 0);
              assert.ok(!layout.nav && !layout.side && !layout.split);
              continue;
            }
            const total = [layout.nav, layout.side].reduce(
              (n, p) => n + (p ? p.width + gap : 0),
              layout.main,
            );
            assert.equal(total, w);
            for (const p of [layout.nav, layout.side, layout.split])
              if (p) assert.ok(p.min <= p.width && p.width <= p.max);
            if (layout.split)
              assert.ok(
                layout.main - layout.split.width - pair.inset >= pair.min,
              );
          }
        }
});
