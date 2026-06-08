import { RenderTasks } from "./RenderTasks";
import type { TaskModal } from "../App";

type OnEditTaskClickArgs = {
  taskId: string;
  content: string;
};

type OnEditTaskConfirmClickArgs = {
  taskModalId: string;
  taskId: string;
  newContent: string;
};

type OnSetEditTaskContentChangeArgs = {
  event: React.ChangeEvent<HTMLInputElement>;
  taskId: string;
};

type OnSetNewTaskInputChangeArgs = {
  event: React.ChangeEvent<HTMLInputElement>;
  taskModalId: string;
};

type RenderTaskModalsProps = {
  taskModals: TaskModal[];
  onAddTask: (taskModalId: string) => void;
  onDeleteTaskTextClick: (taskModalId: string) => void;
  onEditTaskClick: ({ taskId, content }: OnEditTaskClickArgs) => void;
  onEditCancel: (taskId: string) => void;
  onEditTaskConfirmClick: ({
    taskModalId,
    taskId,
    newContent,
  }: OnEditTaskConfirmClickArgs) => void;
  onSetEditTaskContentChange: ({
    event,
    taskId,
  }: OnSetEditTaskContentChangeArgs) => void;
  showEditingTask: string[];
  editTaskContent: Record<string, string>;
  newTaskInput: Record<string, string>;
  onSetNewTaskInputChange: ({
    event,
    taskModalId,
  }: OnSetNewTaskInputChangeArgs) => void;
};

export const RenderTaskModals = ({
  taskModals,
  onAddTask,
  onDeleteTaskTextClick,
  onEditCancel,
  onEditTaskClick,
  onEditTaskConfirmClick,
  editTaskContent,
  onSetEditTaskContentChange,
  showEditingTask,
  newTaskInput,
  onSetNewTaskInputChange,
}: RenderTaskModalsProps) => {
  return (
    <div>
      {taskModals.map(({ id: taskModalId, title, tasks }) => (
        <div key={taskModalId}>
          <h4>{title}</h4>
          <ol>
            {tasks.map(({ content, taskId }) =>
              RenderTasks({
                taskModalId: taskModalId,
                content,
                taskId,
                onDeleteTaskTextClick,
                onEditTaskConfirmClick,
                onEditCancel,
                onEditTaskClick,
                showEditingTask,
                editTaskContent,
                onSetEditTaskContentChange,
              }),
            )}
          </ol>
          <input
            type="text"
            value={newTaskInput[taskModalId] || ""}
            onChange={(event) =>
              onSetNewTaskInputChange({ event, taskModalId })
            }
          />
          <button onClick={() => onAddTask(taskModalId)}>Add task</button>
        </div>
      ))}
    </div>
  );
};
