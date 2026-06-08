type OnEditTaskConfirmClickArgs = {
  taskModalId: string;
  taskId: string;
  newContent: string;
};

type OnEditTaskClickArgs = {
  taskId: string;
  content: string;
};

type RenderTasksProps = {
  taskModalId: string;
  content: string;
  taskId: string;
  onDeleteTaskTextClick: (taskModalId: string) => void;
  onEditTaskConfirmClick: ({
    taskModalId,
    taskId,
    newContent,
  }: OnEditTaskConfirmClickArgs) => void;
  onEditCancel: (taskId: string) => void;
  onEditTaskClick: ({ taskId, content }: OnEditTaskClickArgs) => void;
  showEditingTask: string[];
  editTaskContent: Record<string, string>;
  onSetEditTaskContentChange: ({
    event,
    taskId,
  }: {
    event: React.ChangeEvent<HTMLInputElement>;
    taskId: string;
  }) => void;
};

export const RenderTasks = ({
  taskModalId,
  content,
  taskId,
  onDeleteTaskTextClick,
  onEditTaskConfirmClick,
  onEditCancel,
  onEditTaskClick,
  showEditingTask,
  editTaskContent,
  onSetEditTaskContentChange,
}: RenderTasksProps) => {
  const isEditing = showEditingTask.includes(taskId);

  return (
    <li key={taskId}>
      <span>{content}</span>
      {isEditing ? (
        <div>
          <input
            type="text"
            value={editTaskContent[taskId] ?? content}
            onChange={(event) => onSetEditTaskContentChange({ event, taskId })}
          />
          <button
            onClick={() =>
              onEditTaskConfirmClick({
                taskId,
                taskModalId,
                newContent: editTaskContent[taskId] ?? content,
              })
            }
          >
            confirm
          </button>
          <button onClick={() => onEditCancel(taskId)}>Cancel</button>
        </div>
      ) : (
        <button onClick={() => onEditTaskClick({ taskId, content })}>
          Edit
        </button>
      )}
      <button onClick={() => onDeleteTaskTextClick(taskId)}>delete</button>
    </li>
  );
};
