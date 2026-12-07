
import { useState } from "react";
import { createComment } from "../../services/commentService";

function CommentForm({ ticketId, onCommentAdded }) {
  const [content, setContent] = useState("");
  const [userId, setUserId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    if (!content.trim()) {
      setError("Comment cannot be empty.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await createComment(ticketId, {
        content: content.trim(),
        user_id: Number(userId),
      });

      setContent("");
      onCommentAdded();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="comment-form">
      <h4>Add a Comment</h4>

      <form onSubmit={handleSubmit}>
        <label>User ID</label>
        <input
          type="number"
          placeholder="Enter your user ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          min="1"
          required
        />

        <label>Your Message</label>
        <textarea
          placeholder="Write your comment here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />

        {error && <p className="error-message">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Posting..." : "Post Comment"}
        </button>
      </form>
    </div>
  );
}

export default CommentForm;
