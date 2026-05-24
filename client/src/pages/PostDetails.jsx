import { Edit, MessageCircle, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { apiRequest } from "../api/client";
import { useAuth } from "../context/AuthContext";
import { formatDate } from "../utils/date";

export default function PostDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [post, setPost] = useState(null);
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [commentError, setCommentError] = useState("");

  const isAuthor = user && post?.author?._id === user.id;

  useEffect(() => {
    const loadPost = async () => {
      try {
        setPost(await apiRequest(`/posts/${id}`));
      } catch (err) {
        setError(err.message);
      }
    };

    loadPost();
  }, [id]);

  const deletePost = async () => {
    const confirmed = window.confirm("Delete this post?");
    if (!confirmed) return;

    try {
      await apiRequest(`/posts/${id}`, { method: "DELETE" });
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  const submitComment = async (event) => {
    event.preventDefault();
    setCommentError("");

    try {
      const updated = await apiRequest(`/posts/${id}/comments`, {
        method: "POST",
        body: JSON.stringify({ text: comment })
      });
      setPost(updated);
      setComment("");
    } catch (err) {
      setCommentError(err.message);
    }
  };

  if (error) {
    return <p className="alert error">{error}</p>;
  }

  if (!post) {
    return <p className="muted">Loading post...</p>;
  }

  return (
    <article className="post-detail stack">
      <header className="post-detail-header">
        <img
          className="post-detail-image"
          src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80"
          alt=""
        />
        <div className="post-meta">
          <span>{post.author?.name}</span>
          <span>{formatDate(post.createdAt)}</span>
        </div>
        <h1>{post.title}</h1>
        {isAuthor && (
          <div className="action-row">
            <Link className="button secondary-button" to={`/posts/${post._id}/edit`}>
              <Edit size={18} />
              <span>Edit</span>
            </Link>
            <button className="button danger-button" onClick={deletePost}>
              <Trash2 size={18} />
              <span>Delete</span>
            </button>
          </div>
        )}
      </header>

      <div className="post-body">{post.body}</div>

      <section className="comments-section">
        <div className="comments-heading">
          <MessageCircle size={22} />
          <h2>Comments</h2>
        </div>
        {user ? (
          <form className="comment-form" onSubmit={submitComment}>
            {commentError && <p className="alert error">{commentError}</p>}
            <textarea
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              placeholder="Add a helpful comment..."
              rows="4"
              required
            />
            <button className="button primary-button">Add Comment</button>
          </form>
        ) : (
          <p className="muted">
            <Link to="/login">Login</Link> to add a comment.
          </p>
        )}

        <div className="comment-list">
          {post.comments?.length === 0 && <p className="muted">No comments yet.</p>}
          {post.comments?.map((item) => (
            <div className="comment-card" key={item._id}>
              <div className="post-meta">
                <span>{item.user?.name || "User"}</span>
                <span>{formatDate(item.createdAt)}</span>
              </div>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
