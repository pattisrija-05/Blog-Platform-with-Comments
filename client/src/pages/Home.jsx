import { ArrowRight, MessageCircle, PenLine, Sparkles, UsersRound } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../api/client";
import PostCard from "../components/PostCard";
import { useAuth } from "../context/AuthContext";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const data = await apiRequest("/posts");
        setPosts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    loadPosts();
  }, []);

  return (
    <section className="stack">
      <div className="home-hero">
        <div className="hero-copy">
          <p className="eyebrow">Community stories</p>
          <h1>Read, write, and discover bright ideas.</h1>
          <p className="hero-text">
            A colorful place for notes, essays, updates, and conversations that keep
            moving after you publish.
          </p>
          <div className="hero-actions">
            {user ? (
              <Link className="button primary-button" to="/posts/new">
                <PenLine size={18} />
                <span>New Post</span>
              </Link>
            ) : (
              <Link className="button primary-button" to="/register">
                <Sparkles size={18} />
                <span>Start Writing</span>
              </Link>
            )}
            <a className="button secondary-button" href="#latest-posts">
              <span>Explore Posts</span>
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
        <div className="hero-gallery" aria-hidden="true">
          <img
            className="hero-image hero-image-large"
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80"
            alt=""
          />
          <img
            className="hero-image hero-image-small"
            src="https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=700&q=80"
            alt=""
          />
          <div className="hero-note">
            <Sparkles size={18} />
            <span>Fresh stories daily</span>
          </div>
        </div>
      </div>

      <div className="insight-strip">
        <div>
          <Sparkles size={20} />
          <strong>{posts.length}</strong>
          <span>published posts</span>
        </div>
        <div>
          <MessageCircle size={20} />
          <strong>
            {posts.reduce((total, post) => total + (post.comments?.length || 0), 0)}
          </strong>
          <span>community comments</span>
        </div>
        <div>
          <UsersRound size={20} />
          <strong>{user ? user.name : "Open"}</strong>
          <span>{user ? "ready to write" : "for new voices"}</span>
        </div>
      </div>

      {error && <p className="alert error">{error}</p>}
      {isLoading && <p className="muted">Loading posts...</p>}

      {!isLoading && posts.length === 0 && (
        <div className="empty-state">
          <h2>No posts yet</h2>
          <p>Be the first person to publish something here.</p>
          {user ? (
            <Link className="button primary-button" to="/posts/new">
              Start writing
            </Link>
          ) : (
            <Link className="button primary-button" to="/register">
              Create an account
            </Link>
          )}
        </div>
      )}

      <div className="section-heading" id="latest-posts">
        <p className="eyebrow">Latest posts</p>
        <h2>What people are writing now</h2>
      </div>

      <div className="post-grid">
        {posts.map((post) => (
          <PostCard key={post._id} post={post} />
        ))}
      </div>
    </section>
  );
}
