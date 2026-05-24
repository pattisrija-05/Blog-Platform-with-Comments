import { useNavigate } from "react-router-dom";
import { apiRequest } from "../api/client";
import PostForm from "../components/PostForm";

export default function NewPost() {
  const navigate = useNavigate();

  const createPost = async (payload) => {
    const post = await apiRequest("/posts", {
      method: "POST",
      body: JSON.stringify(payload)
    });
    navigate(`/posts/${post._id}`);
  };

  return (
    <section className="narrow-page stack">
      <div className="page-heading">
        <p className="eyebrow">New post</p>
        <h1>Write something worth sharing.</h1>
      </div>
      <PostForm onSubmit={createPost} submitLabel="Publish Post" />
    </section>
  );
}
