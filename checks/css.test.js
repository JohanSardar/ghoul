import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
import assert from "node:assert/strict";
import test from "node:test";

function check(source) {
  const dir = mkdtempSync(join(tmpdir(), "ghoul-css-"));
  try {
    writeFileSync(join(dir, "example.css"), source);
    return spawnSync(process.execPath, ["packages/checks/src/css.ts", dir], {
      encoding: "utf8",
    });
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test("reject the white Share folder button, including the original shared input background", () => {
  const r = check(`:is(.gh-button,.gh-field input){background:var(--gh-surface)}
.oa .gh-button[data-variant=outline]{background-color:#fff}
.gh-button:has(>svg){background:white!important}
.gh-button[data-variant=quiet]{background:var(--raised)}`);
  assert.equal(r.status, 1);
  for (let i = 1; i <= 4; i++)
    assert.match(
      r.stderr,
      new RegExp("example.css:" + i + " Keep secondary commands"),
    );
});

test("allow real fields, icons, primary actions, choice and interaction states", () => {
  const r = check(`.gh-field input{background:var(--gh-surface)}
.gh-button[data-variant=outline]{background:transparent}
.gh-button svg{background:white}
.gh-button[data-variant=solid]{background:var(--gh-surface)}
.gh-button[aria-pressed=true]{background:var(--raised)}
.gh-button:hover,.gh-button:focus-visible{background:#fff}`);
  assert.equal(r.status, 0, r.stderr);
});

test("the original sharing shortcut, chat command and framed error all fail", () => {
  const result =
    check(`.rk-pr-link-btn {color: var(--link); text-decoration: underline;}
 .rk-problem span {color: var(--link); text-decoration: underline;}
 .rk-pr-banner[data-tone="error"] {border-color: color-mix(in srgb, var(--danger) 45%, var(--line)); color:var(--danger);}`);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /example.css:1 Reserve persistent/);
  assert.match(result.stderr, /example.css:2 Reserve persistent/);
  assert.match(result.stderr, /example.css:3 Show errors inline/);
});
test("selector lists, shorthand and important declarations", () => {
  const result =
    check(`a,button {color:var(--gh-accent);text-decoration-line:underline!important;}
 [role=alert]{border:1px solid var(--danger);}`);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /example.css:1 Reserve persistent/);
  assert.match(result.stderr, /example.css:2 Show errors inline/);
});
test("keep message links, hover and focus, prose, validation and inline feedback", () => {
  const result =
    check(`.rk-md a, [role="link"], :any-link {color:var(--link); text-decoration:underline;}
 .rk-reply-to:hover, button:focus-visible {color:var(--accent);text-decoration:underline;}
 u {text-decoration-line:underline;}
 [role=alert] {border:none;color:var(--muted);}
 [role=alert] input:invalid {border:1px solid var(--danger);}
 [role=alert]:focus-visible {outline:1px solid var(--ink);}`);
  assert.equal(result.status, 0, result.stderr);
});

test("reject the Thread ring, Ghoul ring, focused field border and accent outline on hover", () => {
  const r = check(`:focus-visible { outline: 2px solid var(--link); }
.gh-button:focus-visible { outline:2px solid var(--gh-accent)!important; }
.rk-draft:focus-within { border-color:var(--accent); }
.photo:hover {outline: 1px solid color-mix(in srgb,var(--link) 21%,transparent)}
.btn:focus {outline-color:#bcbcff}
.field:focus-visible {box-shadow:0 0 0 2px var(--gh-accent)}
.bad:focus-visible {outline: 1px solid light-dark(#333, oklch(70% 0.18 250))}`);
  assert.equal(r.status, 1);
  for (let i = 1; i <= 7; i++)
    assert.match(r.stderr, new RegExp("example.css:" + i + " Use a neutral"));
});

test("preserve system focus, screen selections, neutral focus fill and actual accent content", () => {
  const r =
    check(`@media(forced-colors:active) { button:focus-visible {outline:2px solid Highlight} }
.mark {outline:2px solid white;box-shadow:0 0 0 3px black}
button:focus-visible{outline:none;box-shadow:var(--gh-focus-fill)}
.field:focus-within{border-color:var(--gh-edge)}
.map{outline-color:transparent}
a:focus-visible{color:var(--link)}
.swatch{background:var(--accent)}
.checked{border-color:var(--accent);background:var(--accent)}`);
  assert.equal(r.status, 0, r.stderr);
});

test("reject resting icon plates and framed cards inside cards", () => {
  const r = check(`.apps > span {background:var(--gh-soft)}
.gh-button[data-icon]{border:1px solid gray}
.card > .summary-card{box-shadow:var(--gh-raise)}
@scope (.demo) { .icon-wrapper {background:#222} }
[data-card] [data-card]{border:1px solid var(--gh-line)}
[data-app=X]{background:black}
[data-slot=icon]{background:var(--gh-soft)}`);
  assert.equal(r.status, 1);
  for (let i = 1; i <= 7; i++)
    assert.match(
      r.stderr,
      new RegExp("example.css:" + i + " Keep .* unframed"),
    );
});

test("allow glyphs, interaction feedback, field edges and chart geometry", () => {
  const r = check(`.icon{background:none;border:0;color:white;fill:currentColor}
[data-icon]:focus-visible{box-shadow:0 0 0 2px black}
.icon:hover,.icon[aria-pressed=true]{background:var(--gh-soft)}
.card input{border:1px solid gray}
.card .chart [role=img]{background:linear-gradient(red,blue)}
.card .card-title{background:var(--gh-bg)}
.card + .card{background:black}`);
  assert.equal(r.status, 0, r.stderr);
});
