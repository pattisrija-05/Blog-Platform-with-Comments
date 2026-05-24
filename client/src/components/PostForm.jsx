import { Save } from "lucide-react";
import { useState } from "react";

export default function PostForm({ initialPost, onSubmit, submitLabel }) {
  const [title, setTitle] = useState(initialPost?.title || "");
  const [body, setBody] = useState(initialPost?.body || "");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      await onSubmit({ title, body });
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="editor-form" onSubmit={handleSubmit}>
      {error && <p className="alert error">{error}</p>}
      <div className="writing-banner">
        <span>Draft lab</span>
        <strong>{body.length}</strong>
        <span>characters</span>
      </div>
      <label>
        Title
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Give your post a clear title"
          required
        />
      </label>
      <label>
        Post
        <textarea
          value={body}
          onChange={(event) => setBody(event.target.value)}
          placeholder="Write your thoughts here..."
          rows="14"
          required
        />
      </label>
      <button className="button primary-button" disabled={isSubmitting}>
        <Save size={18} />
        <span>{isSubmitting ? "Saving..." : submitLabel}</span>
      </button>
    </form>
  );
}
