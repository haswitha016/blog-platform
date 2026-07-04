import { useEffect, useState } from 'react';
import { fetchPosts } from '../services/index.js';
import { PostCard, Loader } from '../components/utils.jsx';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const data = await fetchPosts();
        setPosts(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load posts');
      } finally {
        setLoading(false);
      }
    };
    loadPosts();
  }, []);

  return (
    <section className="home-page">
      <header className="section-header">
        <h1>Latest Blog Posts</h1>
        <p>Read and discover community blog posts.</p>
      </header>
      {loading ? (
        <Loader />
      ) : error ? (
        <p className="error-text">{error}</p>
      ) : (
        <div className="posts-grid">
          {posts.map((post) => (
            <PostCard key={post._id} post={post} />
          ))}
        </div>
      )}
    </section>
  );
};

export default Home;
