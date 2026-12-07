import { memo } from "react";

/**
 * Displays a single task's details and status.
 * Memoized to avoid unnecessary re-renders when unrelated state changes.
 */
function TaskCard({ task }) {
  const isCompleted = Boolean(task.completed);
  const statusLabel = isCompleted ? "Completed" : "Pending";

  return (
    <article className="task-card" aria-label={`Task: ${task.title}`}>
      <div className="task-card__header">
        <h3 className="task-card__title">{task.title}</h3>
        <span
          className={`task-card__status ${
            isCompleted ? "task-card__status--completed" : "task-card__status--pending"
          }`}
          aria-label={`Status: ${statusLabel}`}
        >
          <span className="task-card__status-dot" aria-hidden="true" />
          {statusLabel}
        </span>
      </div>
      {task.description ? (
        <p className="task-card__description">{task.description}</p>
      ) : null}
    </article>
  );
}

export default memo(TaskCard);
