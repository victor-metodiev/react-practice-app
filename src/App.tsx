import { useState } from "react";
import { RenderTaskModals } from "./components/RenderTaskModals";

export type Task = {
  taskModalId: string;
  taskId: string;
  content: string;
};

export type TaskModal = {
  id: string;
  title: string;
  tasks: Task[];
};

function App() {
  const [taskModals, setTaskModals] = useState<TaskModal[]>([]);
  const [taskModalTitle, setTaskModalTitle] = useState("");
  const [newTaskInput, setNewTaskInput] = useState<Record<string, string>>({});
  const [showEditingTask, setShowEditingTask] = useState<string[]>([]);
  const [editTaskContent, setEditTaskContent] = useState<
    Record<string, string>
  >({});

  const onTaskModalAdd = () => {
    if (taskModalTitle.trim().length > 0) {
      setTaskModals((prev) => [
        ...prev,
        { id: String(Math.random()), title: taskModalTitle, tasks: [] },
      ]);
      setTaskModalTitle("");
    }
  };

  const onAddTask = (taskModalId: string) => {
    const content = newTaskInput[taskModalId] || "";

    if (content.trim().length > 0) {
      setTaskModals((prev) =>
        prev.map((modal) => {
          if (modal.id === taskModalId) {
            return {
              ...modal,
              tasks: [
                ...modal.tasks,
                { taskModalId, taskId: String(Math.random()), content },
              ],
            };
          }

          return modal;
        }),
      );
      setNewTaskInput((prev) => ({ ...prev, [taskModalId]: "" }));
    }
  };

  const onDeleteTaskTextClick = (taskModalId: string) =>
    setTaskModals((prev) =>
      prev.map((taskModal) => ({
        ...taskModal,
        tasks: taskModal.tasks.filter((task) => task.taskId !== taskModalId),
      })),
    );

  const onEditTaskClick = ({
    taskId,
    content,
  }: {
    taskId: string;
    content: string;
  }) => {
    {
      setShowEditingTask((prev) => [...prev, taskId]);
      setEditTaskContent((prev) => ({
        ...prev,
        [taskId]: content,
      }));
    }
  };

  const onEditCancel = (taskId: string) =>
    setShowEditingTask((prev) =>
      prev.filter((editingTaskId) => editingTaskId !== taskId),
    );

  const onEditTaskConfirmClick = ({
    taskModalId,
    taskId,
    newContent,
  }: {
    taskModalId: string;
    taskId: string;
    newContent: string;
  }) => {
    if (newContent.length > 0) {
      setTaskModals((prev) =>
        prev.map((taskModal) => {
          if (taskModal.id === taskModalId) {
            return {
              ...taskModal,
              tasks: taskModal.tasks.map((task) => {
                if (task.taskId === taskId) {
                  return {
                    ...task,
                    content: newContent,
                  };
                }

                return task;
              }),
            };
          }

          return taskModal;
        }),
      );

      setShowEditingTask((prev) =>
        prev.filter((editingTaskId) => editingTaskId !== taskId),
      );

      setEditTaskContent((prev) => {
        const copy = { ...prev };
        delete copy[taskId];
        return copy;
      });
    }
  };

  const onSetEditTaskContentChange = ({
    event,
    taskId,
  }: {
    event: React.ChangeEvent<HTMLInputElement>;
    taskId: string;
  }) =>
    setEditTaskContent((prev) => ({ ...prev, [taskId]: event.target.value }));

  const onSetNewTaskInputChange = ({
    event,
    taskModalId,
  }: {
    event: React.ChangeEvent<HTMLInputElement>;
    taskModalId: string;
  }) => {
    setNewTaskInput((prev) => ({
      ...prev,
      [taskModalId]: event.target.value,
    }));
  };

  return (
    <div>
      <input
        type="text"
        value={taskModalTitle}
        onChange={(e) => setTaskModalTitle(e.target.value)}
      />
      <button onClick={() => onTaskModalAdd()}>add</button>

      {RenderTaskModals({
        taskModals,
        onAddTask,
        onDeleteTaskTextClick,
        onEditTaskClick,
        onEditCancel,
        onEditTaskConfirmClick,
        onSetEditTaskContentChange,
        editTaskContent,
        showEditingTask,
        newTaskInput,
        onSetNewTaskInputChange,
      })}
    </div>
  );
}

export default App;
