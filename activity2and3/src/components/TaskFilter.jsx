const FILTER_OPTIONS = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "completed", label: "Completed" },
];

/**
 * Filter control for task status. Uses buttons with aria-pressed for accessibility.
 */
function TaskFilter({ value, onChange, counts }) {
  return (
    <div className="task-filter" role="group" aria-label="Filter tasks by status">
      <span className="task-filter__label" id="task-filter-label">
        Show:
      </span>
      <div className="task-filter__options" aria-labelledby="task-filter-label">
        {FILTER_OPTIONS.map((option) => {
          const isActive = value === option.value;
          const count = counts?.[option.value];
          return (
            <button
              key={option.value}
              type="button"
              className={`task-filter__btn ${isActive ? "is-active" : ""}`}
              aria-pressed={isActive}
              onClick={() => onChange(option.value)}
            >
              {option.label}
              {typeof count === "number" ? (
                <span className="task-filter__count" aria-label={`${count} tasks`}>
                  {" "}
                  ({count})
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default TaskFilter;
