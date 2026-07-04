import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchPost, updatePost } from '../services/index.js';
import { Loader } from '../components/utils.jsx';

const EditPost = () => {
  const { id } = useParams();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const loadPost = async () => {
      try {
        const post = await fetchPost(id);
        setTitle(post.title);
        setContent(post.content);
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load post');
      } finally {
        setLoading(false);
      }
    };
    loadPost();
  }, [id]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    if (!title || !content) {
      setError('Title and content are required');
      return;
    }

    setSaving(true);
    try {
      await updatePost(id, { title, content });
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to update post');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <section className="form-page">
      <form className="post-form" onSubmit={handleSubmit}>
        <h2>Edit Post</h2>
        {error && <p className="error-text">{error}</p>}
        <label>
          Title
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>
        <label>
          Content
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows="8"
          />
        </label>
        <button type="submit" className="btn-primary" disabled={saving}>
          {saving ? 'Updating...' : 'Update Post'}
        </button>
      </form>
    </section>
  );
};

export default EditPost;
