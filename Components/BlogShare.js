import { FaTwitter } from "react-icons/fa";
import { slugify } from "../Lib/Slug";

function BlogShare({ data }) {
  return (
    <>
      <div className="text-center pb-4">
        <button className="bg-indigo-500 px-3 py-1 font-semibold text-white inline-flex items-center space-x-2 rounded">
          <FaTwitter />
          <a
            className="twitter-share-button"
            rel="noopener noreferrer "
            target="_blank"
            href={`https://twitter.com/intent/tweet?text=${
              data.Title
            } by @Sai Reddy A
            &url=https://saireddyblogs.vercel.app/blogs/${slugify(data.Title)}
            &hashtags=${data.Tags.split(" ")}`}
          >
            Tweet
          </a>
        </button>
      </div>
    </>
  );
}

export default BlogShare;
