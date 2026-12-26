## Bits-0f-C0de

## Writing own blogs made easier for everyone!

<h2 align="center">
  <a href="https://saireddyblogs.vercel.app/" target="_blank">saireddyblogs.vercel.app</a>
</h2>

<div align="center">
  <img alt="Demo" src="./Extra/demo.gif" />
</div>

<br/>

<center>

[![forthebadge](https://forthebadge.com/images/badges/built-with-love.svg)](https://forthebadge.com) &nbsp;
[![forthebadge](https://forthebadge.com/images/badges/made-with-javascript.svg)](https://forthebadge.com) &nbsp;
[![forthebadge](https://forthebadge.com/images/badges/open-source.svg)](https://forthebadge.com) &nbsp;

</center>

<h3 align="center">
    🔹
    <a href="https://github.com/SaiReddyA-1/Bits-0f-C0de/issues">Report Bug</a>    
    🔹
    <a href="https://github.com/SaiReddyA-1/Bits-0f-C0de/issues">Request Feature</a>
</h3>

## Built With

My personal blogpage [blogs.saireddy.tech](http://blogs.sai-reddy.tech/) features some of my developer blog posts and experiences.

This project was built using these technologies.

- Next.js
- Tailwind Css
- Dark mode support
- VsCode
- Vercel

## Features

**🌙 Dark Mode**

**📃 Markdown Support**

**✏️ Easy to customize and write posts of your own**

**🎨 Styled with Tailwind Css**

## Getting Started

### 🛠 Installation and Setup Instructions

To get started just clone this repository. You will need `node.js` and `git` installed globally on your machine.

Run

```
npm install
```

```
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Usage Instructions

To write your own blogs create a markdown file in `_content` folder with the specified format.

## Tests

```
npm test
```

Uses the built-in `node:test` runner (Node 20.19+ or 22). The suite covers the heading extractor used for the table of contents, the cached content loader, the front matter of every post in `_content`, and the slug function that turns a post title into its URL. CI runs the tests and a production build on every push.

Post titles become URL segments through `Lib/Slug.js`, which drops characters that are not valid in file names, so the static export works on Windows as well as Linux.
