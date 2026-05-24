import { MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { formatDate } from "../utils/date";

const cardImages = [
  "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80"
];

function getImageIndex(post) {
  const source = `${post._id || ""}${post.title || ""}`;
  return [...source].reduce((total, char) => total + char.charCodeAt(0), 0) % cardImages.length;
}

export default function PostCard({ post }) {
  const coverImage = cardImages[getImageIndex(post)];

  return (
    <article className="post-card">
      <Link className="post-card-image" to={`/posts/${post._id}`}>
        <img src={coverImage} alt="" loading="lazy" />
      </Link>
      <div className="post-meta">
        <span>{post.author?.name || "Unknown author"}</span>
        <span>{formatDate(post.createdAt)}</span>
      </div>
      <h2>
        <Link to={`/posts/${post._id}`}>{post.title}</Link>
      </h2>
      <p>{post.body.length > 180 ? `${post.body.slice(0, 180)}...` : post.body}</p>
      <div className="post-card-footer">
        <Link to={`/posts/${post._id}`}>Read post</Link>
        {typeof post.comments?.length === "number" && (
          <span className="comment-count">
            <MessageCircle size={16} />
            {post.comments.length}
          </span>
        )}
      </div>
    </article>
  );
}
