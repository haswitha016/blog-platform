import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { fetchPosts, deletePost } from '../services/index.js';
import { Loader } from '../components/utils.jsx';

const Dashboard = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('blogUser') || '{}');

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const data = await fetchPosts();
        setPosts(data.filter((post) => post.author?._id === user._id));
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load your posts');
      } finally {
        setLoading(false);
      }
    };
    loadPosts();
  }, [user._id]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this post?')) return;
    try {
      await deletePost(id);
      setPosts((current) => current.filter((post) => post._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to delete post');
    }
  };

  return (
    <section className="dashboard-page">
      <header className="section-header">
        <h1>My Posts</h1>
        <button className="btn-primary" onClick={() => navigate('/create')}>
          Create New Post
        </button>
      </header>
      {loading ? (
        <Loader />
      ) : error ? (
        <p className="error-text">{error}</p>
      ) : posts.length === 0 ? (
        <p className="empty-text">No posts found. Create your first blog.</p>
      ) : (
        <div className="dashboard-grid">
          {posts.map((post) => (
            <article key={post._id} className="dashboard-card">
              <div>
                <h3>{post.title}</h3>
                <p>{new Date(post.createdAt).toLocaleDateString()}</p>
              </div>
              <div className="dashboard-actions">
                <Link to={`/posts/${post._id}`} className="btn-secondary">
                  View
                </Link>
                <Link to={`/edit/${post._id}`} className="btn-secondary">
                  Edit
                </Link>
                <button
                  className="btn-danger"
                  onClick={() => handleDelete(post._id)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default Dashboard;
