import { useState } from "react";

type Task = {
  taskModalId: string;
  taskId: string;
  content: string;
};

type TaskModal = {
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

  const onEditTaskTextClick = ({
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

  return (
    <div>
      <input
        type="text"
        value={taskModalTitle}
        onChange={(e) => setTaskModalTitle(e.target.value)}
      />
      <button onClick={() => onTaskModalAdd()}>add</button>

      <div>
        {taskModals.map(({ id, title, tasks }) => (
          <div key={id}>
            <h4>{title}</h4>
            <ol>
              {tasks.map(({ content, taskId }) => {
                const isEditing = showEditingTask.includes(taskId);

                return (
                  <li key={taskId}>
                    <span>{content}</span>
                    {isEditing ? (
                      <div>
                        <input
                          type="text"
                          value={editTaskContent[taskId] ?? content}
                          onChange={(e) =>
                            setEditTaskContent((prev) => ({
                              ...prev,
                              [taskId]: e.target.value,
                            }))
                          }
                        />
                        <button
                          onClick={() =>
                            onEditTaskTextClick({
                              taskId,
                              taskModalId: id,
                              newContent: editTaskContent[taskId] ?? content,
                            })
                          }
                        >
                          confirm
                        </button>
                        <button
                          onClick={() =>
                            setShowEditingTask((prev) =>
                              prev.filter(
                                (editingTaskId) => editingTaskId !== taskId,
                              ),
                            )
                          }
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => {
                          setShowEditingTask((prev) => [...prev, taskId]);
                          setEditTaskContent((prev) => ({
                            ...prev,
                            [taskId]: content,
                          }));
                        }}
                      >
                        Edit
                      </button>
                    )}
                    <button onClick={() => onDeleteTaskTextClick(taskId)}>
                      delete
                    </button>
                  </li>
                );
              })}
            </ol>
            <input
              type="text"
              value={newTaskInput[id] || ""}
              onChange={(e) =>
                setNewTaskInput((prev) => ({ ...prev, [id]: e.target.value }))
              }
            />
            <button onClick={() => onAddTask(id)}>Add task</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
