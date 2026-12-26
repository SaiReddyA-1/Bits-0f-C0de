// One place that turns a post title into its URL segment. The same expression used to be copied into the blog page,
// the card component and the share button, and it let characters through that cannot be part of a file name on
// Windows (for example the colon in "Javascript Event Loop:Explained"). Next writes one html file per route during a
// static export, so on Windows that post made `next build` fail with EINVAL. Dropping those characters keeps the
// route valid on every platform; the other titles produce exactly the slug they always did.
const UNSAFE = /[<>:"/\\|?*]/g;

export function slugify(title) {
  return String(title).replace(UNSAFE, "").split(" ").join("-").toLowerCase();
}
