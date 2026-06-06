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
  const [newTask, setNewTask] = useState<Task>({
    taskModalId: "",
    taskId: "",
    content: "",
  }); // [{ taskModalId: "", taskId: "", content: "" }]
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [editTaskContent, setEditTaskContent] = useState<Task>({
    taskModalId: "",
    taskId: "",
    content: "",
  }); // [{ taskModalId: "", taskId: "", content: "" }]

  const onTaskModalAdd = ({ id, title }: Omit<TaskModal, "tasks">) => {
    if (taskModalTitle.length > 0) {
      setTaskModals((prev) => [...prev, { id, title, tasks: [] }]);
      setTaskModalTitle("");
    }
  };

  const onAddTask = ({ taskModalId, taskId, content }: Task) => {
    if (content.length > 0) {
      setTaskModals((prev) =>
        prev.map((task) => {
          if (task.id === taskModalId) {
            return {
              ...task,
              tasks: [...task.tasks, { taskModalId, taskId, content }],
            };
          }

          return task;
        }),
      );
      setNewTask({ taskModalId: "", taskId: "", content: "" });
    }
  };

  const onDeleteTaskTextClick = (Task: Pick<TaskModal, "id">) =>
    setTaskModals((prev) =>
      prev.map((taskModal) => ({
        ...taskModal,
        tasks: taskModal.tasks.filter((task) => task.taskId !== Task.id),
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
      setEditTaskContent({ content: "", taskId: "", taskModalId: "" });
    }
  };

  return (
    <div>
      <input
        type="text"
        value={taskModalTitle}
        onChange={(e) => setTaskModalTitle(e.target.value)}
      />
      <button
        onClick={() =>
          onTaskModalAdd({ id: String(Math.random()), title: taskModalTitle })
        }
      >
        add
      </button>

      <div>
        {taskModals.map(({ id, title, tasks }) => (
          <div key={id}>
            <h4>{title}</h4>
            <ol>
              {tasks.map(({ content, taskId }) => (
                <li key={taskId}>
                  <span>{content}</span>
                  <button
                    onClick={() => {
                      if (editingTaskId === taskId) {
                        setEditingTaskId(null);
                      } else {
                        setEditingTaskId(taskId);
                        setEditTaskContent({
                          taskModalId: id,
                          taskId,
                          content,
                        });
                      }
                    }}
                  >
                    {editingTaskId === taskId ? "Cancel" : "Edit"}
                  </button>
                  {editingTaskId === taskId && (
                    <div>
                      <input
                        type="text"
                        value={editTaskContent.content}
                        onChange={(e) =>
                          setEditTaskContent({
                            taskModalId: id,
                            taskId,
                            content: e.target.value,
                          })
                        }
                      />
                      <button
                        onClick={() =>
                          onEditTaskTextClick({
                            taskModalId: id,
                            taskId,
                            newContent: editTaskContent.content,
                          })
                        }
                      >
                        confirm
                      </button>
                    </div>
                  )}
                  <button onClick={() => onDeleteTaskTextClick({ id: taskId })}>
                    delete
                  </button>
                </li>
              ))}
            </ol>
            <input
              type="text"
              value={id === newTask.taskModalId ? newTask.content : ""}
              onChange={(e) =>
                setNewTask({
                  taskModalId: id,
                  taskId: String(Math.random()),
                  content: e.target.value,
                })
              }
            />
            <button
              onClick={() =>
                onAddTask({
                  taskModalId: id,
                  taskId: String(Math.random()),
                  content: newTask.content,
                })
              }
            >
              Add task
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
