import { Link } from 'react-router-dom';

// Loader Component
export const Loader = () => <div className="loader">Loading...</div>;

// Comment List Component
export const CommentList = ({ comments, currentUserId, onDelete }) => {
  return (
    <div className="comments-section">
      <h4>Comments</h4>
      {comments.length === 0 ? (
        <p className="empty-text">No comments yet.</p>
      ) : (
        comments.map((item) => (
          <div key={item._id} className="comment-card">
            <div>
              <strong>{item.author?.username || 'Unknown'}</strong>
              <span>{new Date(item.createdAt).toLocaleString()}</span>
            </div>
            <p>{item.comment}</p>
            {item.author?._id === currentUserId && (
              <button
                className="btn-secondary"
                onClick={() => onDelete(item._id)}
              >
                Delete
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
};

// Post Card Component
export const PostCard = ({ post }) => {
  return (
    <article className="post-card">
      <div className="post-card-body">
        <h3>{post.title}</h3>
        <p className="post-meta">
          {post.author?.username} · {new Date(post.createdAt).toLocaleDateString()}
        </p>
        <p>{post.content.slice(0, 150)}...</p>
      </div>
      <div className="post-card-footer">
        <Link to={`/posts/${post._id}`} className="btn-primary">
          Read More
        </Link>
      </div>
    </article>
  );
};
