import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchPost, fetchComments, createComment, deleteComment } from '../services/index.js';
import { CommentList, Loader } from '../components/utils.jsx';

const PostDetails = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [commentError, setCommentError] = useState('');
  const [commentLoading, setCommentLoading] = useState(false);
  const user = JSON.parse(localStorage.getItem('blogUser') || '{}');

  useEffect(() => {
    const loadPostAndComments = async () => {
      try {
        const postData = await fetchPost(id);
        const commentsData = await fetchComments(id);
        setPost(postData);
        setComments(commentsData);
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load post');
      } finally {
        setLoading(false);
      }
    };
    loadPostAndComments();
  }, [id]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setCommentError('');
    if (!commentText.trim()) {
      setCommentError('Comment cannot be empty');
      return;
    }
    setCommentLoading(true);
    try {
      const newComment = await createComment(id, { comment: commentText });
      setComments([newComment, ...comments]);
      setCommentText('');
    } catch (err) {
      setCommentError(err.response?.data?.message || 'Unable to post comment');
    } finally {
      setCommentLoading(false);
    }
  };

  const handleDelete = async (commentId) => {
    if (!window.confirm('Delete this comment?')) return;
    try {
      await deleteComment(commentId);
      setComments((current) => current.filter((c) => c._id !== commentId));
    } catch (err) {
      setCommentError(err.response?.data?.message || 'Unable to delete comment');
    }
  };

  if (loading) {
    return <Loader />;
  }

  if (!post) {
    return <p className="error-text">Post not found.</p>;
  }

  return (
    <section className="post-details-page">
      <article className="post-detail-card">
        <h1>{post.title}</h1>
        <div className="post-detail-meta">
          <span>{post.author?.username}</span>
          <span>{new Date(post.createdAt).toLocaleDateString()}</span>
        </div>
        <p>{post.content}</p>
      </article>
      <div className="comments-panel">
        <h3>Comments</h3>
        {user._id ? (
          <form className="comment-form" onSubmit={handleSubmit}>
            <textarea
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Write a comment..."
              rows="4"
            />
            {commentError && <p className="error-text">{commentError}</p>}
            <button type="submit" className="btn-primary" disabled={commentLoading}>
              {commentLoading ? 'Posting...' : 'Post Comment'}
            </button>
          </form>
        ) : (
          <p className="empty-text">Login to add comments.</p>
        )}
        <CommentList
          comments={comments}
          currentUserId={user._id}
          onDelete={handleDelete}
        />
      </div>
    </section>
  );
};

export default PostDetails;
