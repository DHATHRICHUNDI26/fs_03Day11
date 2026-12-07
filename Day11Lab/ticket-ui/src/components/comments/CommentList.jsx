
import { useEffect, useState } from "react";
import { getComments } from "../../services/commentService";

function CommentList({ ticketId, refreshTrigger }) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchComments() {
      try {
        setLoading(true);
        setError("");

        const data = await getComments(ticketId);
        setComments(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchComments();
  }, [ticketId, refreshTrigger]);

  if (loading) {
    return <p>Loading comments...</p>;
  }

  if (error) {
    return <p className="error-message">{error}</p>;
  }

  return (
    <div className="comment-list">
      <h4>Comments ({comments.length})</h4>

      {comments.length === 0 ? (
        <p>No comments yet.</p>
      ) : (
        comments.map((comment) => (
          <div className="comment-card" key={comment.id}>
            <p>{comment.content}</p>
            <small>
              User ID: {comment.user_id}
            </small>
          </div>
        ))
      )}
    </div>
  );
}

export default CommentList;
