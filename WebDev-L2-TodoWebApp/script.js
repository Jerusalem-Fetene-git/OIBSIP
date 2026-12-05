(() => {
    const STORAGE_KEY = "oibsip_webdev_l2_todo_tasks_v1";

    // DOM Elements
    const taskForm = document.getElementById("task-form");
    const taskInput = document.getElementById("task-input");
    const formError = document.getElementById("form-error");

    const pendingList = document.getElementById("pending-list");
    const completedList = document.getElementById("completed-list");
    const pendingCount = document.getElementById("pending-count");
    const completedCount = document.getElementById("completed-count");
    const pendingEmpty = document.getElementById("pending-empty");
    const completedEmpty = document.getElementById("completed-empty");

    // Application State
    let tasks = loadTasks();
    let editingTaskId = null;

    function loadTasks() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return [];
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : [];
        } catch (error) {
            console.error("Failed to read tasks from localStorage:", error);
            return [];
        }
    }

    function saveTasks() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
        } catch (error) {
            console.error("Failed to save tasks to localStorage:", error);
        }
    }

    function generateId() {
        if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
            return crypto.randomUUID();
        }
        return `task_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    }

    function formatTimestamp(isoString) {
        if (!isoString) return "";
        const date = new Date(isoString);
        if (Number.isNaN(date.getTime())) return "";
        return date.toLocaleString(undefined, {
            month: "short",
            day: "numeric",
            year: "numeric",
            hour: "numeric",
            minute: "2-digit",
        });
    }

    function addTask(rawText) {
        const text = rawText.trim();
        if (!text) {
            formError.textContent = "Please enter a task description before adding.";
            taskInput.focus();
            return;
        }

        formError.textContent = "";

        const newTask = {
            id: generateId(),
            text,
            completed: false,
            createdAt: new Date().toISOString(),
            updatedAt: null,
            completedAt: null,
        };

        tasks.unshift(newTask);
        saveTasks();
        render();
        taskInput.value = "";
        taskInput.focus();
    }

    function toggleTaskComplete(taskId) {
        const task = tasks.find((item) => item.id === taskId);
        if (!task) return;

        task.completed = !task.completed;
        task.completedAt = task.completed ? new Date().toISOString() : null;

        if (editingTaskId === taskId) {
            editingTaskId = null;
        }

        saveTasks();
        render();
    }

    function deleteTask(taskId) {
        tasks = tasks.filter((item) => item.id !== taskId);
        if (editingTaskId === taskId) {
            editingTaskId = null;
        }
        saveTasks();
        render();
    }

    function startEditing(taskId) {
        editingTaskId = taskId;
        render();
        const activeInput = document.querySelector(`.edit-input[data-task-id="${taskId}"]`);
        if (activeInput) {
            activeInput.focus();
            activeInput.setSelectionRange(activeInput.value.length, activeInput.value.length);
        }
    }

    function cancelEditing() {
        editingTaskId = null;
        render();
    }

    function saveEdit(taskId, newText, errorEl) {
        const trimmed = newText.trim();
        if (!trimmed) {
            if (errorEl) {
                errorEl.textContent = "Task text cannot be empty.";
            }
            return;
        }

        const task = tasks.find((item) => item.id === taskId);
        if (!task) return;

        if (task.text !== trimmed) {
            task.text = trimmed;
            task.updatedAt = new Date().toISOString();
        }

        editingTaskId = null;
        saveTasks();
        render();
    }

    function createTaskElement(task) {
        const li = document.createElement("li");
        li.className = `task-item${task.completed ? " is-completed" : ""}`;
        li.dataset.id = task.id;

        const isEditing = editingTaskId === task.id;

        if (isEditing) {
            const editRow = document.createElement("div");
            editRow.className = "edit-row";

            const editInput = document.createElement("input");
            editInput.type = "text";
            editInput.className = "edit-input";
            editInput.value = task.text;
            editInput.maxLength = 160;
            editInput.dataset.taskId = task.id;
            editInput.setAttribute("aria-label", "Edit task description");

            const editError = document.createElement("p");
            editError.className = "edit-error";
            editError.setAttribute("role", "alert");

            const actionRow = document.createElement("div");
            actionRow.className = "task-actions";

            const saveBtn = document.createElement("button");
            saveBtn.type = "button";
            saveBtn.className = "btn btn-sm btn-save";
            saveBtn.textContent = "Save";

            const cancelBtn = document.createElement("button");
            cancelBtn.type = "button";
            cancelBtn.className = "btn btn-sm btn-cancel";
            cancelBtn.textContent = "Cancel";

            saveBtn.addEventListener("click", () => saveEdit(task.id, editInput.value, editError));
            cancelBtn.addEventListener("click", cancelEditing);

            editInput.addEventListener("keydown", (event) => {
                if (event.key === "Enter") {
                    event.preventDefault();
                    saveEdit(task.id, editInput.value, editError);
                } else if (event.key === "Escape") {
                    event.preventDefault();
                    cancelEditing();
                }
            });

            editInput.addEventListener("input", () => {
                if (editError.textContent) {
                    editError.textContent = "";
                }
            });

            actionRow.append(saveBtn, cancelBtn);
            editRow.append(editInput, editError, actionRow);
            li.appendChild(editRow);
            return li;
        }

        // Normal Display Mode
        const body = document.createElement("div");
        body.className = "task-body";

        const textEl = document.createElement("p");
        textEl.className = "task-text";
        textEl.textContent = task.text;

        const meta = document.createElement("div");
        meta.className = "task-meta";

        const addedSpan = document.createElement("span");
        addedSpan.textContent = `Added: ${formatTimestamp(task.createdAt)}`;
        meta.appendChild(addedSpan);

        if (task.updatedAt) {
            const editedSpan = document.createElement("span");
            editedSpan.textContent = `Edited: ${formatTimestamp(task.updatedAt)}`;
            meta.appendChild(editedSpan);
        }

        if (task.completed && task.completedAt) {
            const completedSpan = document.createElement("span");
            completedSpan.textContent = `Completed: ${formatTimestamp(task.completedAt)}`;
            meta.appendChild(completedSpan);
        }

        body.append(textEl, meta);

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const toggleBtn = document.createElement("button");
        toggleBtn.type = "button";
        toggleBtn.className = `btn btn-sm ${task.completed ? "btn-reopen" : "btn-complete"}`;
        toggleBtn.textContent = task.completed ? "Mark Pending" : "Mark Complete";
        toggleBtn.setAttribute(
            "aria-label",
            task.completed ? `Mark "${task.text}" as pending` : `Mark "${task.text}" as complete`
        );
        toggleBtn.addEventListener("click", () => toggleTaskComplete(task.id));

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "btn btn-sm btn-edit";
        editBtn.textContent = "Edit";
        editBtn.setAttribute("aria-label", `Edit "${task.text}"`);
        editBtn.addEventListener("click", () => startEditing(task.id));

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "btn btn-sm btn-delete";
        deleteBtn.textContent = "Delete";
        deleteBtn.setAttribute("aria-label", `Delete "${task.text}"`);
        deleteBtn.addEventListener("click", () => deleteTask(task.id));

        actions.append(toggleBtn, editBtn, deleteBtn);
        li.append(body, actions);
        return li;
    }

    function render() {
        pendingList.innerHTML = "";
        completedList.innerHTML = "";

        const pendingTasks = tasks.filter((task) => !task.completed);
        const completedTasks = tasks.filter((task) => task.completed);

        pendingCount.textContent = `${pendingTasks.length} pending`;
        completedCount.textContent = `${completedTasks.length} completed`;

        pendingEmpty.classList.toggle("hidden", pendingTasks.length > 0);
        completedEmpty.classList.toggle("hidden", completedTasks.length > 0);

        pendingTasks.forEach((task) => {
            pendingList.appendChild(createTaskElement(task));
        });

        completedTasks.forEach((task) => {
            completedList.appendChild(createTaskElement(task));
        });
    }

    // Event Listeners
    taskForm.addEventListener("submit", (event) => {
        event.preventDefault();
        addTask(taskInput.value);
    });

    taskInput.addEventListener("input", () => {
        if (formError.textContent) {
            formError.textContent = "";
        }
    });

    // Initial Render
    render();
})();