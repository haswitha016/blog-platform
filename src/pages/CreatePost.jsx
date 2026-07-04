import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPost } from '../services/index.js';

const CreatePost = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    if (!title || !content) {
      setError('Title and content are required');
      return;
    }

    setLoading(true);
    try {
      await createPost({ title, content });
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to create post');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="form-page">
      <form className="post-form" onSubmit={handleSubmit}>
        <h2>Create Post</h2>
        {error && <p className="error-text">{error}</p>}
        <label>
          Title
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Post title"
          />
        </label>
        <label>
          Content
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your post content"
            rows="8"
          />
        </label>
        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Saving...' : 'Create Post'}
        </button>
      </form>
    </section>
  );
};

export default CreatePost;
