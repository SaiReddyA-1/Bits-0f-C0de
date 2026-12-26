import test from "node:test";
import assert from "node:assert/strict";
import { getAllBlogPosts, getAllTopics } from "../Lib/Data.js";

// These checks guard the content pipeline: every page is generated from the front matter of _content/*.md, so a
// missing field or a duplicate id would break a route at build time or silently shadow another post.
const REQUIRED = ["Id", "Title", "Author", "Tags", "Topic", "Abstract", "HeaderImage"];

test("there is at least one post", () => {
  assert.ok(getAllBlogPosts().length > 0);
});

test("every post has all required front matter fields", () => {
  for (const post of getAllBlogPosts()) {
    for (const key of REQUIRED) {
      assert.ok(post.data[key] !== undefined && post.data[key] !== "", `post ${post.data.Id} is missing ${key}`);
    }
  }
});

test("post ids are unique", () => {
  const ids = getAllBlogPosts().map((p) => String(p.data.Id));
  assert.equal(new Set(ids).size, ids.length);
});

test("every post has a body and a positive reading time", () => {
  for (const post of getAllBlogPosts()) {
    assert.ok(post.content.trim().length > 0, `post ${post.data.Id} has no body`);
    assert.ok(post.readTime.minutes > 0);
  }
});

test("topics are de-duplicated and match the posts", () => {
  const topics = getAllTopics();
  assert.equal(new Set(topics).size, topics.length);
  for (const post of getAllBlogPosts()) assert.ok(topics.includes(post.data.Topic));
});

test("callers cannot corrupt the shared cache by mutating the returned list", () => {
  const first = getAllBlogPosts();
  const size = first.length;
  first.pop();
  assert.equal(getAllBlogPosts().length, size);
});
