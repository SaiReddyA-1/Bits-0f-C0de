import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";

const dir = path.join(process.cwd(), "_content");

// The content files cannot change while the process is alive: they are read at build time and the site is statically
// generated from them. Before this cache, every call re-read and re-parsed the whole directory, and the callers are
// per-page: getStaticPaths calls getAllBlogPosts once, then getStaticProps calls it again for every page, and most of
// those pages call getAllTopics, which walked the same files a third time. That is O(posts^2) reads and gray-matter
// parses over a directory whose contents are identical on every pass.
//
// Reading once and reusing the result makes a build O(posts). The cache lives for the life of one process, so a dev
// server picks up an edited post on restart, which is how every other build-time data source here already behaves.
let cache = null;

function loadAll() {
  if (cache) return cache;
  cache = fs.readdirSync(dir).map((file) => {
    const fileContent = fs.readFileSync(path.join(dir, file), "utf-8");
    const { data, content } = matter(fileContent);
    return { data, content, readTime: readingTime(content) };
  });
  return cache;
}

// A shallow copy, so a caller that sorts or filters in place cannot corrupt the cache for every later page. No caller
// does that today, and this keeps it true if one ever tries.
export const getAllBlogPosts = () => loadAll().slice();

export const getAllTopics = () => [...new Set(loadAll().map((blog) => blog.data.Topic))];
