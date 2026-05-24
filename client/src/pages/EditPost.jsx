import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { apiRequest } from "../api/client";
import PostForm from "../components/PostForm";

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [error, setError] = useState("");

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

  const updatePost = async (payload) => {
    const updated = await apiRequest(`/posts/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload)
    });
    navigate(`/posts/${updated._id}`);
  };

  return (
    <section className="narrow-page stack">
      <div className="page-heading">
        <p className="eyebrow">Edit post</p>
        <h1>Update your article.</h1>
      </div>
      {error && <p className="alert error">{error}</p>}
      {!post && !error && <p className="muted">Loading post...</p>}
      {post && (
        <PostForm initialPost={post} onSubmit={updatePost} submitLabel="Save Changes" />
      )}
    </section>
  );
}
