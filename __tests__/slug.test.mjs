import test from "node:test";
import assert from "node:assert/strict";
import { slugify } from "../Lib/Slug.js";
import { getAllBlogPosts } from "../Lib/Data.js";

test("lowercases and joins words with dashes", () => {
  assert.equal(slugify("Understanding Git and Github"), "understanding-git-and-github");
});

test("drops characters that are not valid in a file name, such as a colon", () => {
  assert.equal(slugify("Javascript Event Loop:Explained"), "javascript-event-loopexplained");
  assert.equal(slugify("What is a|b?"), "what-is-ab");
});

test("keeps the hyphen in a title, as before", () => {
  assert.equal(slugify("Javascript Concepts - Part1"), "javascript-concepts---part1");
});

test("every post in _content gets a unique slug that is safe as a file name", () => {
  const slugs = getAllBlogPosts().map((p) => slugify(p.data.Title));
  assert.equal(new Set(slugs).size, slugs.length);
  for (const s of slugs) assert.match(s, /^[^<>:"/\\|?*\s]+$/);
});
