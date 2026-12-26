import test from "node:test";
import assert from "node:assert/strict";
import { getHeadings } from "../Lib/GetHeadings.js";

test("keeps only h2 and h3 style headings, in document order", async () => {
  const src = ["Intro text", "## First", "body", "### Nested", "more body", "## Second"].join("\n");
  const out = await getHeadings(src);
  assert.deepEqual(
    out.map((h) => [h.text, h.level]),
    [
      ["First", 2],
      ["Nested", 3],
      ["Second", 2],
    ]
  );
});

test("ignores h1, plain text and hashes without a following space", async () => {
  const src = "# Title\n#nospace\n##alsonospace\njust text";
  assert.deepEqual(await getHeadings(src), []);
});

test("builds url-safe ids: strips punctuation and joins words with dashes", async () => {
  const [h] = await getHeadings("## Why use react.js? (a quick look)");
  assert.equal(h.id, "Why-use-react.js-a-quick-look");
});

test("removes a trailing custom id block from the visible text", async () => {
  const [h] = await getHeadings("## Setup {#setup}");
  assert.equal(h.text, "Setup");
});

test("uids are unique and increase from 1001", async () => {
  const out = await getHeadings("## A\n## B\n## C");
  assert.deepEqual(out.map((h) => h.uid), [1001, 1002, 1003]);
});

test("returns an empty list for an empty document", async () => {
  assert.deepEqual(await getHeadings(""), []);
});
