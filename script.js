const STORAGE_KEYS = {
  tasks: "devtrack_tasks",
  learning: "devtrack_learning",
  bugs: "devtrack_bugs",
  goals: "devtrack_goals",
  timerStats: "devtrack_timer_stats",
  welcomeDismissed: "devtrack_welcome_dismissed"
};

let tasks = loadData(STORAGE_KEYS.tasks, []);
let learningTopics = loadData(STORAGE_KEYS.learning, []);
let bugLogs = loadData(STORAGE_KEYS.bugs, []);
let weeklyGoals = loadData(STORAGE_KEYS.goals, []);
let timerStats = loadData(STORAGE_KEYS.timerStats, {
  completedSessions: 0,
  totalFocusMinutes: 0
});

let currentTimerMode = "focus";
let timerMinutes = 25;
let timerSecondsRemaining = timerMinutes * 60;
let timerDurationSeconds = timerMinutes * 60;
let timerInterval = null;

/* Navigation */
const navLinks = document.querySelectorAll(".nav-link");
const contentSections = document.querySelectorAll(".content-section");
const pageTitle = document.getElementById("pageTitle");

/* Welcome */
const welcomeBanner = document.getElementById("welcomeBanner");
const dismissWelcomeBtn = document.getElementById("dismissWelcomeBtn");

/* Quick Add */
const quickAddForm = document.getElementById("quickAddForm");
const quickAddType = document.getElementById("quickAddType");
const quickAddTitle = document.getElementById("quickAddTitle");

/* Task */
const taskForm = document.getElementById("taskForm");
const taskFormTitle = document.getElementById("taskFormTitle");
const taskSubmitBtn = document.getElementById("taskSubmitBtn");
const cancelTaskEditBtn = document.getElementById("cancelTaskEditBtn");
const taskEditId = document.getElementById("taskEditId");
const taskList = document.getElementById("taskList");
const taskSearch = document.getElementById("taskSearch");
const taskStatusFilter = document.getElementById("taskStatusFilter");
const taskCategoryFilter = document.getElementById("taskCategoryFilter");
const taskSort = document.getElementById("taskSort");

/* Learning */
const learningForm = document.getElementById("learningForm");
const learningFormTitle = document.getElementById("learningFormTitle");
const learningSubmitBtn = document.getElementById("learningSubmitBtn");
const cancelLearningEditBtn = document.getElementById("cancelLearningEditBtn");
const learningEditId = document.getElementById("learningEditId");
const learningList = document.getElementById("learningList");
const learningSearch = document.getElementById("learningSearch");
const learningSort = document.getElementById("learningSort");

/* Bugs */
const bugForm = document.getElementById("bugForm");
const bugFormTitle = document.getElementById("bugFormTitle");
const bugSubmitBtn = document.getElementById("bugSubmitBtn");
const cancelBugEditBtn = document.getElementById("cancelBugEditBtn");
const bugEditId = document.getElementById("bugEditId");
const bugList = document.getElementById("bugList");
const bugSearch = document.getElementById("bugSearch");
const bugSort = document.getElementById("bugSort");

/* Goals */
const goalForm = document.getElementById("goalForm");
const goalFormTitle = document.getElementById("goalFormTitle");
const goalSubmitBtn = document.getElementById("goalSubmitBtn");
const cancelGoalEditBtn = document.getElementById("cancelGoalEditBtn");
const goalEditId = document.getElementById("goalEditId");
const goalList = document.getElementById("goalList");
const goalSearch = document.getElementById("goalSearch");
const goalStatusFilter = document.getElementById("goalStatusFilter");
const goalSort = document.getElementById("goalSort");

/* Reset */
const resetAllDataBtn = document.getElementById("resetAllDataBtn");

/* Theme Toggle */
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeText = document.getElementById("themeText");

/* Export/Import */
const exportDataBtn = document.getElementById("exportDataBtn");
const importDataBtn = document.getElementById("importDataBtn");
const importFileInput = document.getElementById("importFileInput");

/* Keyboard Shortcuts */
const keyboardShortcutsBtn = document.getElementById("keyboardShortcutsBtn");
const keyboardModal = document.getElementById("keyboardModal");
const closeKeyboardModal = document.getElementById("closeKeyboardModal");

/* Mobile Menu */
const mobileMenuToggle = document.getElementById("mobileMenuToggle");
const sidebar = document.querySelector(".sidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");

/* Dashboard stats */
const totalTasksStat = document.getElementById("totalTasksStat");
const completedTasksStat = document.getElementById("completedTasksStat");
const learningTopicsStat = document.getElementById("learningTopicsStat");
const bugLogsStat = document.getElementById("bugLogsStat");
const weeklyGoalsStat = document.getElementById("weeklyGoalsStat");
const focusSessionsStat = document.getElementById("focusSessionsStat");

/* Analytics */
const taskCompletionRate = document.getElementById("taskCompletionRate");
const taskCompletionValue = document.getElementById("taskCompletionValue");
const goalAchievementRate = document.getElementById("goalAchievementRate");
const goalAchievementValue = document.getElementById("goalAchievementValue");
const avgLearningRate = document.getElementById("avgLearningRate");
const avgLearningValue = document.getElementById("avgLearningValue");
const focusEfficiencyRate = document.getElementById("focusEfficiencyRate");
const focusEfficiencyValue = document.getElementById("focusEfficiencyValue");

const todoCount = document.getElementById("todoCount");
const inProgressCount = document.getElementById("inProgressCount");
const doneCount = document.getElementById("doneCount");
const currentTimerModeEl = document.getElementById("currentTimerMode");
const totalFocusMinutesStat = document.getElementById("totalFocusMinutesStat");
const completedSessionsStat = document.getElementById("completedSessionsStat");
const recentBugList = document.getElementById("recentBugList");
const learningSnapshot = document.getElementById("learningSnapshot");

const highestPriorityTaskInsight = document.getElementById("highestPriorityTaskInsight");
const nearestDeadlineInsight = document.getElementById("nearestDeadlineInsight");
const latestLearningInsight = document.getElementById("latestLearningInsight");
const goalCompletionInsight = document.getElementById("goalCompletionInsight");
const avgLearningProgressInsight = document.getElementById("avgLearningProgressInsight");

/* Timer */
const timerDisplay = document.getElementById("timerDisplay");
const modeButtons = document.querySelectorAll(".mode-btn");
const startTimerBtn = document.getElementById("startTimerBtn");
const pauseTimerBtn = document.getElementById("pauseTimerBtn");
const resetTimerBtn = document.getElementById("resetTimerBtn");
const setCustomTimerBtn = document.getElementById("setCustomTimerBtn");
const customMinutesInput = document.getElementById("customMinutes");
const timerModeText = document.getElementById("timerModeText");
const timerDurationText = document.getElementById("timerDurationText");
const timerSessionsCompleted = document.getElementById("timerSessionsCompleted");
const timerMinutesLogged = document.getElementById("timerMinutesLogged");
const timerProgressBar = document.getElementById("timerProgressBar");

/* Toast */
const toastContainer = document.getElementById("toastContainer");

function loadData(key, fallback) {
  const raw = localStorage.getItem(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function saveData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function generateId() {
  return Date.now() + Math.floor(Math.random() * 10000);
}

function formatSectionTitle(sectionName) {
  const map = {
    dashboard: "Dashboard",
    tasks: "Tasks",
    timer: "Focus Timer",
    learning: "Learning Tracker",
    bugs: "Bug Log",
    goals: "Weekly Goals"
  };
  return map[sectionName] || "Dashboard";
}

function showSection(sectionName) {
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.section === sectionName);
  });

  contentSections.forEach((section) => {
    section.classList.toggle("active", section.id === `${sectionName}-section`);
  });

  pageTitle.textContent = formatSectionTitle(sectionName);
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => showSection(link.dataset.section));
});

function showToast(title, message = "", type = "success") {
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `<strong>${escapeHtml(title)}</strong>${message ? `<p>${escapeHtml(message)}</p>` : ""}`;
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3200);
}

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function normalizeDateValue(date) {
  if (!date) return "";
  return date;
}

function parseDateSafe(date) {
  if (!date) return null;
  const parsed = new Date(date + "T00:00:00");
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function getPriorityRank(priority) {
  const map = { High: 3, Medium: 2, Low: 1 };
  return map[priority] || 0;
}

function getStatusClass(status) {
  if (status === "To Do") return "status-todo";
  if (status === "In Progress") return "status-progress";
  if (status === "Done" || status === "Completed") return "status-done";
  return "";
}

function getDeadlineMeta(dateString) {
  if (!dateString) return null;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const dueDate = parseDateSafe(dateString);
  if (!dueDate) return null;

  const diffMs = dueDate.getTime() - today.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays < 0) return { label: "Overdue", className: "deadline-overdue" };
  if (diffDays === 0) return { label: "Due Today", className: "deadline-today" };
  if (diffDays <= 3) return { label: "Due Soon", className: "deadline-soon" };

  return { label: `Due: ${dateString}`, className: "" };
}

function sortByNewest(a, b) {
  return new Date(b.createdAt) - new Date(a.createdAt);
}

function sortTasks(items, sortMode) {
  const cloned = [...items];

  if (sortMode === "dueSoon") {
    return cloned.sort((a, b) => {
      const aDate = parseDateSafe(a.dueDate);
      const bDate = parseDateSafe(b.dueDate);
      if (!aDate && !bDate) return sortByNewest(a, b);
      if (!aDate) return 1;
      if (!bDate) return -1;
      return aDate - bDate;
    });
  }

  if (sortMode === "priorityHigh") {
    return cloned.sort((a, b) => getPriorityRank(b.priority) - getPriorityRank(a.priority));
  }

  if (sortMode === "priorityLow") {
    return cloned.sort((a, b) => getPriorityRank(a.priority) - getPriorityRank(b.priority));
  }

  if (sortMode === "status") {
    return cloned.sort((a, b) => a.status.localeCompare(b.status));
  }

  return cloned.sort(sortByNewest);
}

function sortLearning(items, sortMode) {
  const cloned = [...items];

  if (sortMode === "progressHigh") {
    return cloned.sort((a, b) => b.progress - a.progress);
  }

  if (sortMode === "progressLow") {
    return cloned.sort((a, b) => a.progress - b.progress);
  }

  if (sortMode === "level") {
    return cloned.sort((a, b) => a.level.localeCompare(b.level));
  }

  return cloned.sort(sortByNewest);
}

function sortBugs(items, sortMode) {
  const cloned = [...items];

  if (sortMode === "title") {
    return cloned.sort((a, b) => a.title.localeCompare(b.title));
  }

  return cloned.sort(sortByNewest);
}

function sortGoals(items, sortMode) {
  const cloned = [...items];

  if (sortMode === "dueSoon") {
    return cloned.sort((a, b) => {
      const aDate = parseDateSafe(a.deadline);
      const bDate = parseDateSafe(b.deadline);
      if (!aDate && !bDate) return sortByNewest(a, b);
      if (!aDate) return 1;
      if (!bDate) return -1;
      return aDate - bDate;
    });
  }

  if (sortMode === "status") {
    return cloned.sort((a, b) => a.status.localeCompare(b.status));
  }

  return cloned.sort(sortByNewest);
}

/* Welcome banner */
dismissWelcomeBtn.addEventListener("click", () => {
  localStorage.setItem(STORAGE_KEYS.welcomeDismissed, "true");
  welcomeBanner.classList.add("hidden");
});

/* Quick add */
quickAddForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const type = quickAddType.value;
  const title = quickAddTitle.value.trim();

  if (!title) {
    showToast("Missing title", "Please enter a title for the quick add item.", "error");
    return;
  }

  if (type === "task") {
    tasks.unshift({
      id: generateId(),
      title,
      category: "Project",
      priority: "Medium",
      status: "To Do",
      dueDate: "",
      description: "",
      createdAt: new Date().toISOString()
    });
    saveData(STORAGE_KEYS.tasks, tasks);
    renderTasks();
    showToast("Task added", "Your quick task was saved.");
  }

  if (type === "goal") {
    weeklyGoals.unshift({
      id: generateId(),
      title,
      deadline: "",
      status: "Pending",
      notes: "",
      createdAt: new Date().toISOString()
    });
    saveData(STORAGE_KEYS.goals, weeklyGoals);
    renderGoals();
    showToast("Goal added", "Your weekly goal was saved.");
  }

  if (type === "bug") {
    bugLogs.unshift({
      id: generateId(),
      title,
      problem: "",
      cause: "",
      solution: "",
      lesson: "",
      createdAt: new Date().toISOString()
    });
    saveData(STORAGE_KEYS.bugs, bugLogs);
    renderBugLogs();
    showToast("Bug log added", "Your quick bug entry was saved.");
  }

  if (type === "learning") {
    learningTopics.unshift({
      id: generateId(),
      topic: title,
      level: "Beginner",
      progress: 0,
      notes: "",
      createdAt: new Date().toISOString()
    });
    saveData(STORAGE_KEYS.learning, learningTopics);
    renderLearningTopics();
    showToast("Learning topic added", "Your topic was saved.");
  }

  quickAddForm.reset();
  updateDashboard();
});

/* Task form */
taskForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const id = taskEditId.value;
  const taskData = {
    title: document.getElementById("taskTitle").value.trim(),
    category: document.getElementById("taskCategory").value,
    priority: document.getElementById("taskPriority").value,
    status: document.getElementById("taskStatus").value,
    dueDate: normalizeDateValue(document.getElementById("taskDueDate").value),
    description: document.getElementById("taskDescription").value.trim()
  };

  if (!taskData.title) {
    showToast("Missing task title", "Please enter a task title.", "error");
    return;
  }

  if (id) {
    tasks = tasks.map((task) =>
      String(task.id) === id ? { ...task, ...taskData } : task
    );
    showToast("Task updated", "Your task was updated successfully.");
  } else {
    tasks.unshift({
      id: generateId(),
      ...taskData,
      createdAt: new Date().toISOString()
    });
    showToast("Task saved", "Your new task was added successfully.");
  }

  saveData(STORAGE_KEYS.tasks, tasks);
  resetTaskForm();
  renderTasks();
  updateDashboard();
});

cancelTaskEditBtn.addEventListener("click", resetTaskForm);

function resetTaskForm() {
  taskForm.reset();
  taskEditId.value = "";
  taskFormTitle.textContent = "Add New Task";
  taskSubmitBtn.textContent = "Save Task";
  cancelTaskEditBtn.classList.add("hidden");
}

/* Learning form */
learningForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const id = learningEditId.value;
  const topicData = {
    topic: document.getElementById("learningTopic").value.trim(),
    level: document.getElementById("learningLevel").value,
    progress: Number(document.getElementById("learningProgress").value),
    notes: document.getElementById("learningNotes").value.trim()
  };

  if (!topicData.topic || Number.isNaN(topicData.progress) || topicData.progress < 0 || topicData.progress > 100) {
    showToast("Invalid learning topic", "Please provide a valid topic and progress between 0 and 100.", "error");
    return;
  }

  if (id) {
    learningTopics = learningTopics.map((item) =>
      String(item.id) === id ? { ...item, ...topicData } : item
    );
    showToast("Topic updated", "Your learning topic was updated.");
  } else {
    learningTopics.unshift({
      id: generateId(),
      ...topicData,
      createdAt: new Date().toISOString()
    });
    showToast("Topic saved", "Your learning topic was added.");
  }

  saveData(STORAGE_KEYS.learning, learningTopics);
  resetLearningForm();
  renderLearningTopics();
  updateDashboard();
});

cancelLearningEditBtn.addEventListener("click", resetLearningForm);

function resetLearningForm() {
  learningForm.reset();
  learningEditId.value = "";
  learningFormTitle.textContent = "Add Learning Topic";
  learningSubmitBtn.textContent = "Save Topic";
  cancelLearningEditBtn.classList.add("hidden");
}

/* Bug form */
bugForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const id = bugEditId.value;
  const bugData = {
    title: document.getElementById("bugTitle").value.trim(),
    problem: document.getElementById("bugProblem").value.trim(),
    cause: document.getElementById("bugCause").value.trim(),
    solution: document.getElementById("bugSolution").value.trim(),
    lesson: document.getElementById("bugLesson").value.trim()
  };

  if (!bugData.title) {
    showToast("Missing bug title", "Please enter a bug title.", "error");
    return;
  }

  if (id) {
    bugLogs = bugLogs.map((bug) =>
      String(bug.id) === id ? { ...bug, ...bugData } : bug
    );
    showToast("Bug log updated", "Your bug log was updated.");
  } else {
    bugLogs.unshift({
      id: generateId(),
      ...bugData,
      createdAt: new Date().toISOString()
    });
    showToast("Bug log saved", "Your bug log was added.");
  }

  saveData(STORAGE_KEYS.bugs, bugLogs);
  resetBugForm();
  renderBugLogs();
  updateDashboard();
});

cancelBugEditBtn.addEventListener("click", resetBugForm);

function resetBugForm() {
  bugForm.reset();
  bugEditId.value = "";
  bugFormTitle.textContent = "Log a Bug";
  bugSubmitBtn.textContent = "Save Bug Log";
  cancelBugEditBtn.classList.add("hidden");
}

/* Goal form */
goalForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const id = goalEditId.value;
  const goalData = {
    title: document.getElementById("goalTitle").value.trim(),
    deadline: normalizeDateValue(document.getElementById("goalDeadline").value),
    status: document.getElementById("goalStatus").value,
    notes: document.getElementById("goalNotes").value.trim()
  };

  if (!goalData.title) {
    showToast("Missing goal title", "Please enter a goal title.", "error");
    return;
  }

  if (id) {
    weeklyGoals = weeklyGoals.map((goal) =>
      String(goal.id) === id ? { ...goal, ...goalData } : goal
    );
    showToast("Goal updated", "Your weekly goal was updated.");
  } else {
    weeklyGoals.unshift({
      id: generateId(),
      ...goalData,
      createdAt: new Date().toISOString()
    });
    showToast("Goal saved", "Your weekly goal was added.");
  }

  saveData(STORAGE_KEYS.goals, weeklyGoals);
  resetGoalForm();
  renderGoals();
  updateDashboard();
});

cancelGoalEditBtn.addEventListener("click", resetGoalForm);

function resetGoalForm() {
  goalForm.reset();
  goalEditId.value = "";
  goalFormTitle.textContent = "Add Weekly Goal";
  goalSubmitBtn.textContent = "Save Goal";
  cancelGoalEditBtn.classList.add("hidden");
}

/* Filters */
taskSearch.addEventListener("input", renderTasks);
taskStatusFilter.addEventListener("change", renderTasks);
taskCategoryFilter.addEventListener("change", renderTasks);
taskSort.addEventListener("change", renderTasks);

learningSearch.addEventListener("input", renderLearningTopics);
learningSort.addEventListener("change", renderLearningTopics);

bugSearch.addEventListener("input", renderBugLogs);
bugSort.addEventListener("change", renderBugLogs);

goalSearch.addEventListener("input", renderGoals);
goalStatusFilter.addEventListener("change", renderGoals);
goalSort.addEventListener("change", renderGoals);

/* Render tasks */
function renderTasks() {
  const searchValue = taskSearch.value.trim().toLowerCase();
  const statusValue = taskStatusFilter.value;
  const categoryValue = taskCategoryFilter.value;
  const sortValue = taskSort.value;

  let filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      !searchValue ||
      task.title.toLowerCase().includes(searchValue) ||
      task.description.toLowerCase().includes(searchValue) ||
      task.category.toLowerCase().includes(searchValue) ||
      task.priority.toLowerCase().includes(searchValue);

    const matchesStatus = statusValue === "All" || task.status === statusValue;
    const matchesCategory = categoryValue === "All" || task.category === categoryValue;

    return matchesSearch && matchesStatus && matchesCategory;
  });

  filteredTasks = sortTasks(filteredTasks, sortValue);

  if (!filteredTasks.length) {
    taskList.className = "card-list empty-state";
    taskList.innerHTML = "No tasks match your current filters.";
    return;
  }

  taskList.className = "card-list";
  taskList.innerHTML = filteredTasks
    .map((task) => {
      const deadlineMeta = getDeadlineMeta(task.dueDate);
      const deadlineTag = deadlineMeta
        ? `<span class="meta-tag ${deadlineMeta.className}">${escapeHtml(deadlineMeta.label)}</span>`
        : "";

      return `
        <div class="item-card">
          <h4>${escapeHtml(task.title)}</h4>
          <div class="item-meta">
            <span class="meta-tag">${escapeHtml(task.category)}</span>
            <span class="meta-tag">${escapeHtml(task.priority)} Priority</span>
            <span class="meta-tag ${getStatusClass(task.status)}">${escapeHtml(task.status)}</span>
            ${deadlineTag}
          </div>
          <p>${task.description ? escapeHtml(task.description) : "No description added."}</p>
          <div class="card-actions">
            <button class="success-btn" onclick="markTaskDone(${task.id})">Mark Done</button>
            <button class="secondary-btn" onclick="cycleTaskStatus(${task.id})">Change Status</button>
            <button class="secondary-btn" onclick="editTask(${task.id})">Edit</button>
            <button class="danger-btn" onclick="deleteTask(${task.id})">Delete</button>
          </div>
        </div>
      `;
    })
    .join("");
}

function editTask(id) {
  const task = tasks.find((item) => item.id === id);
  if (!task) return;

  taskEditId.value = task.id;
  document.getElementById("taskTitle").value = task.title;
  document.getElementById("taskCategory").value = task.category;
  document.getElementById("taskPriority").value = task.priority;
  document.getElementById("taskStatus").value = task.status;
  document.getElementById("taskDueDate").value = task.dueDate || "";
  document.getElementById("taskDescription").value = task.description || "";

  taskFormTitle.textContent = "Edit Task";
  taskSubmitBtn.textContent = "Update Task";
  cancelTaskEditBtn.classList.remove("hidden");

  showSection("tasks");
  showToast("Edit mode", "You are now editing a task.");
}

function markTaskDone(id) {
  tasks = tasks.map((task) =>
    task.id === id ? { ...task, status: "Done" } : task
  );
  saveData(STORAGE_KEYS.tasks, tasks);
  renderTasks();
  updateDashboard();
  showToast("Task completed", "The task was marked as done.");
}

function cycleTaskStatus(id) {
  tasks = tasks.map((task) => {
    if (task.id !== id) return task;

    let nextStatus = "To Do";
    if (task.status === "To Do") nextStatus = "In Progress";
    else if (task.status === "In Progress") nextStatus = "Done";
    else if (task.status === "Done") nextStatus = "To Do";

    return { ...task, status: nextStatus };
  });

  saveData(STORAGE_KEYS.tasks, tasks);
  renderTasks();
  updateDashboard();
  showToast("Task status changed", "The task status was updated.");
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  saveData(STORAGE_KEYS.tasks, tasks);
  renderTasks();
  updateDashboard();
  showToast("Task deleted", "The task was removed.");
}

/* Render learning */
function renderLearningTopics() {
  const searchValue = learningSearch.value.trim().toLowerCase();
  const sortValue = learningSort.value;

  let filtered = learningTopics.filter((item) => {
    return (
      !searchValue ||
      item.topic.toLowerCase().includes(searchValue) ||
      item.notes.toLowerCase().includes(searchValue) ||
      item.level.toLowerCase().includes(searchValue)
    );
  });

  filtered = sortLearning(filtered, sortValue);

  if (!filtered.length) {
    learningList.className = "card-list empty-state";
    learningList.innerHTML = "Add a topic to begin tracking your learning journey.";
    return;
  }

  learningList.className = "card-list";
  learningList.innerHTML = filtered
    .map((item) => `
      <div class="item-card">
        <h4>${escapeHtml(item.topic)}</h4>
        <div class="item-meta">
          <span class="meta-tag">${escapeHtml(item.level)}</span>
          <span class="meta-tag">${item.progress}% Complete</span>
        </div>
        <p>${item.notes ? escapeHtml(item.notes) : "No notes added."}</p>
        <div class="progress-bar-wrap">
          <div class="progress-bar" style="width: ${Math.max(0, Math.min(100, item.progress))}%"></div>
        </div>
        <div class="card-actions">
          <button class="secondary-btn" onclick="editLearningTopic(${item.id})">Edit</button>
          <button class="danger-btn" onclick="deleteLearningTopic(${item.id})">Delete</button>
        </div>
      </div>
    `)
    .join("");
}

function editLearningTopic(id) {
  const item = learningTopics.find((entry) => entry.id === id);
  if (!item) return;

  learningEditId.value = item.id;
  document.getElementById("learningTopic").value = item.topic;
  document.getElementById("learningLevel").value = item.level;
  document.getElementById("learningProgress").value = item.progress;
  document.getElementById("learningNotes").value = item.notes || "";

  learningFormTitle.textContent = "Edit Learning Topic";
  learningSubmitBtn.textContent = "Update Topic";
  cancelLearningEditBtn.classList.remove("hidden");

  showSection("learning");
  showToast("Edit mode", "You are now editing a learning topic.");
}

function deleteLearningTopic(id) {
  learningTopics = learningTopics.filter((item) => item.id !== id);
  saveData(STORAGE_KEYS.learning, learningTopics);
  renderLearningTopics();
  updateDashboard();
  showToast("Topic deleted", "The learning topic was removed.");
}

/* Render bugs */
function renderBugLogs() {
  const searchValue = bugSearch.value.trim().toLowerCase();
  const sortValue = bugSort.value;

  let filtered = bugLogs.filter((bug) => {
    return (
      !searchValue ||
      bug.title.toLowerCase().includes(searchValue) ||
      bug.problem.toLowerCase().includes(searchValue) ||
      bug.cause.toLowerCase().includes(searchValue) ||
      bug.solution.toLowerCase().includes(searchValue) ||
      bug.lesson.toLowerCase().includes(searchValue)
    );
  });

  filtered = sortBugs(filtered, sortValue);

  if (!filtered.length) {
    bugList.className = "card-list empty-state";
    bugList.innerHTML = "Record bugs and lessons to build a strong debugging history.";
    return;
  }

  bugList.className = "card-list";
  bugList.innerHTML = filtered
    .map((bug) => `
      <div class="item-card">
        <h4>${escapeHtml(bug.title)}</h4>
        <p><strong>Problem:</strong> ${bug.problem ? escapeHtml(bug.problem) : "Not provided."}</p>
        <p><strong>Cause:</strong> ${bug.cause ? escapeHtml(bug.cause) : "Not provided."}</p>
        <p><strong>Solution:</strong> ${bug.solution ? escapeHtml(bug.solution) : "Not provided."}</p>
        <p><strong>Lesson:</strong> ${bug.lesson ? escapeHtml(bug.lesson) : "Not provided."}</p>
        <div class="card-actions">
          <button class="secondary-btn" onclick="editBugLog(${bug.id})">Edit</button>
          <button class="danger-btn" onclick="deleteBugLog(${bug.id})">Delete</button>
        </div>
      </div>
    `)
    .join("");
}

function editBugLog(id) {
  const bug = bugLogs.find((entry) => entry.id === id);
  if (!bug) return;

  bugEditId.value = bug.id;
  document.getElementById("bugTitle").value = bug.title;
  document.getElementById("bugProblem").value = bug.problem || "";
  document.getElementById("bugCause").value = bug.cause || "";
  document.getElementById("bugSolution").value = bug.solution || "";
  document.getElementById("bugLesson").value = bug.lesson || "";

  bugFormTitle.textContent = "Edit Bug Log";
  bugSubmitBtn.textContent = "Update Bug Log";
  cancelBugEditBtn.classList.remove("hidden");

  showSection("bugs");
  showToast("Edit mode", "You are now editing a bug log.");
}

function deleteBugLog(id) {
  bugLogs = bugLogs.filter((bug) => bug.id !== id);
  saveData(STORAGE_KEYS.bugs, bugLogs);
  renderBugLogs();
  updateDashboard();
  showToast("Bug log deleted", "The bug log was removed.");
}

/* Render goals */
function renderGoals() {
  const searchValue = goalSearch.value.trim().toLowerCase();
  const statusValue = goalStatusFilter.value;
  const sortValue = goalSort.value;

  let filtered = weeklyGoals.filter((goal) => {
    const matchesSearch =
      !searchValue ||
      goal.title.toLowerCase().includes(searchValue) ||
      goal.notes.toLowerCase().includes(searchValue);

    const matchesStatus = statusValue === "All" || goal.status === statusValue;

    return matchesSearch && matchesStatus;
  });

  filtered = sortGoals(filtered, sortValue);

  if (!filtered.length) {
    goalList.className = "card-list empty-state";
    goalList.innerHTML = "Add weekly goals to plan your work more clearly.";
    return;
  }

  goalList.className = "card-list";
  goalList.innerHTML = filtered
    .map((goal) => {
      const deadlineMeta = getDeadlineMeta(goal.deadline);
      const deadlineTag = deadlineMeta
        ? `<span class="meta-tag ${deadlineMeta.className}">${escapeHtml(deadlineMeta.label)}</span>`
        : "";

      return `
        <div class="item-card">
          <h4>${escapeHtml(goal.title)}</h4>
          <div class="item-meta">
            <span class="meta-tag ${getStatusClass(goal.status)}">${escapeHtml(goal.status)}</span>
            ${deadlineTag}
          </div>
          <p>${goal.notes ? escapeHtml(goal.notes) : "No notes added."}</p>
          <div class="card-actions">
            <button class="success-btn" onclick="markGoalCompleted(${goal.id})">Mark Completed</button>
            <button class="secondary-btn" onclick="cycleGoalStatus(${goal.id})">Change Status</button>
            <button class="secondary-btn" onclick="editGoal(${goal.id})">Edit</button>
            <button class="danger-btn" onclick="deleteGoal(${goal.id})">Delete</button>
          </div>
        </div>
      `;
    })
    .join("");
}

function editGoal(id) {
  const goal = weeklyGoals.find((entry) => entry.id === id);
  if (!goal) return;

  goalEditId.value = goal.id;
  document.getElementById("goalTitle").value = goal.title;
  document.getElementById("goalDeadline").value = goal.deadline || "";
  document.getElementById("goalStatus").value = goal.status;
  document.getElementById("goalNotes").value = goal.notes || "";

  goalFormTitle.textContent = "Edit Weekly Goal";
  goalSubmitBtn.textContent = "Update Goal";
  cancelGoalEditBtn.classList.remove("hidden");

  showSection("goals");
  showToast("Edit mode", "You are now editing a weekly goal.");
}

function markGoalCompleted(id) {
  weeklyGoals = weeklyGoals.map((goal) =>
    goal.id === id ? { ...goal, status: "Completed" } : goal
  );
  saveData(STORAGE_KEYS.goals, weeklyGoals);
  renderGoals();
  updateDashboard();
  showToast("Goal completed", "The goal was marked as completed.");
}

function cycleGoalStatus(id) {
  weeklyGoals = weeklyGoals.map((goal) => {
    if (goal.id !== id) return goal;

    let nextStatus = "Pending";
    if (goal.status === "Pending") nextStatus = "In Progress";
    else if (goal.status === "In Progress") nextStatus = "Completed";
    else if (goal.status === "Completed") nextStatus = "Pending";

    return { ...goal, status: nextStatus };
  });

  saveData(STORAGE_KEYS.goals, weeklyGoals);
  renderGoals();
  updateDashboard();
  showToast("Goal status changed", "The goal status was updated.");
}

function deleteGoal(id) {
  weeklyGoals = weeklyGoals.filter((goal) => goal.id !== id);
  saveData(STORAGE_KEYS.goals, weeklyGoals);
  renderGoals();
  updateDashboard();
  showToast("Goal deleted", "The goal was removed.");
}

/* Timer */
modeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    modeButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    currentTimerMode = button.dataset.mode;
    timerMinutes = Number(button.dataset.minutes);
    timerSecondsRemaining = timerMinutes * 60;
    timerDurationSeconds = timerMinutes * 60;

    stopTimer();
    updateTimerDisplay();
    updateTimerMeta();
    updateTimerProgress();
  });
});

setCustomTimerBtn.addEventListener("click", () => {
  const customMinutes = Number(customMinutesInput.value);

  if (!customMinutes || customMinutes < 1) {
    showToast("Invalid custom timer", "Enter a valid number of minutes.", "error");
    return;
  }

  modeButtons.forEach((btn) => btn.classList.remove("active"));
  currentTimerMode = "custom";
  timerMinutes = customMinutes;
  timerSecondsRemaining = timerMinutes * 60;
  timerDurationSeconds = timerMinutes * 60;

  stopTimer();
  updateTimerDisplay();
  updateTimerMeta();
  updateTimerProgress();
  showToast("Custom timer set", `Custom timer set to ${customMinutes} minutes.`);
});

startTimerBtn.addEventListener("click", () => {
  if (timerInterval) return;

  timerInterval = setInterval(() => {
    if (timerSecondsRemaining > 0) {
      timerSecondsRemaining--;
      updateTimerDisplay();
      updateTimerProgress();
    } else {
      completeTimerSession();
    }
  }, 1000);
});

pauseTimerBtn.addEventListener("click", () => {
  stopTimer();
  showToast("Timer paused", "Your timer has been paused.");
});

resetTimerBtn.addEventListener("click", () => {
  stopTimer();
  timerSecondsRemaining = timerMinutes * 60;
  timerDurationSeconds = timerMinutes * 60;
  updateTimerDisplay();
  updateTimerProgress();
  showToast("Timer reset", "The timer has been reset.");
});

function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function completeTimerSession() {
  stopTimer();

  if (currentTimerMode === "focus" || currentTimerMode === "custom") {
    timerStats.completedSessions += 1;
    timerStats.totalFocusMinutes += timerMinutes;
    saveData(STORAGE_KEYS.timerStats, timerStats);
    updateDashboard();

    const shortBreakBtn = document.querySelector('.mode-btn[data-mode="shortBreak"]');
    if (currentTimerMode === "focus" && shortBreakBtn) {
      modeButtons.forEach((btn) => btn.classList.remove("active"));
      shortBreakBtn.classList.add("active");
      currentTimerMode = "shortBreak";
      timerMinutes = 5;
      timerSecondsRemaining = 5 * 60;
      timerDurationSeconds = 5 * 60;
      updateTimerDisplay();
      updateTimerMeta();
      updateTimerProgress();
      showToast("Focus session complete", "Short break loaded automatically.");
      return;
    }
  }

  showToast("Timer complete", "Your timer session has completed.");
  timerSecondsRemaining = timerMinutes * 60;
  timerDurationSeconds = timerMinutes * 60;
  updateTimerDisplay();
  updateTimerMeta();
  updateTimerProgress();
}

function updateTimerDisplay() {
  const minutes = String(Math.floor(timerSecondsRemaining / 60)).padStart(2, "0");
  const seconds = String(timerSecondsRemaining % 60).padStart(2, "0");
  timerDisplay.textContent = `${minutes}:${seconds}`;
}

function updateTimerMeta() {
  const modeMap = {
    focus: "Focus",
    shortBreak: "Short Break",
    longBreak: "Long Break",
    custom: "Custom"
  };

  timerModeText.textContent = modeMap[currentTimerMode] || "Focus";
  timerDurationText.textContent = `${timerMinutes} min`;
  timerSessionsCompleted.textContent = timerStats.completedSessions;
  timerMinutesLogged.textContent = timerStats.totalFocusMinutes;
}

function updateTimerProgress() {
  const percentage =
    timerDurationSeconds > 0
      ? (timerSecondsRemaining / timerDurationSeconds) * 100
      : 100;
  timerProgressBar.style.width = `${Math.max(0, Math.min(100, percentage))}%`;
}

/* Dashboard */
function renderRecentBugs() {
  if (!bugLogs.length) {
    recentBugList.className = "stack-list empty-state";
    recentBugList.innerHTML = "Start by logging your first bug and its solution.";
    return;
  }

  recentBugList.className = "stack-list";
  recentBugList.innerHTML = bugLogs
    .slice()
    .sort(sortByNewest)
    .slice(0, 3)
    .map(
      (bug) => `
        <div class="item-card">
          <h4>${escapeHtml(bug.title)}</h4>
          <p>${bug.solution ? escapeHtml(shortenText(bug.solution, 110)) : "No solution added yet."}</p>
        </div>
      `
    )
    .join("");
}

function renderLearningSnapshot() {
  if (!learningTopics.length) {
    learningSnapshot.className = "stack-list empty-state";
    learningSnapshot.innerHTML = "Add a learning topic to start tracking your growth.";
    return;
  }

  learningSnapshot.className = "stack-list";
  learningSnapshot.innerHTML = learningTopics
    .slice()
    .sort((a, b) => b.progress - a.progress)
    .slice(0, 3)
    .map(
      (topic) => `
        <div class="item-card">
          <h4>${escapeHtml(topic.topic)}</h4>
          <p>${topic.progress}% complete</p>
          <div class="progress-bar-wrap">
            <div class="progress-bar" style="width: ${Math.max(0, Math.min(100, topic.progress))}%"></div>
          </div>
        </div>
      `
    )
    .join("");
}

function updateDashboard() {
  totalTasksStat.textContent = tasks.length;
  completedTasksStat.textContent = tasks.filter((task) => task.status === "Done").length;
  learningTopicsStat.textContent = learningTopics.length;
  bugLogsStat.textContent = bugLogs.length;
  weeklyGoalsStat.textContent = weeklyGoals.length;
  focusSessionsStat.textContent = timerStats.completedSessions;

  todoCount.textContent = tasks.filter((task) => task.status === "To Do").length;
  inProgressCount.textContent = tasks.filter((task) => task.status === "In Progress").length;
  doneCount.textContent = tasks.filter((task) => task.status === "Done").length;

  currentTimerModeEl.textContent = timerModeText.textContent;
  totalFocusMinutesStat.textContent = timerStats.totalFocusMinutes;
  completedSessionsStat.textContent = timerStats.completedSessions;

  const openTasks = tasks.filter((task) => task.status !== "Done");
  const prioritySorted = [...openTasks].sort((a, b) => getPriorityRank(b.priority) - getPriorityRank(a.priority));
  highestPriorityTaskInsight.textContent = prioritySorted.length
    ? shortenText(prioritySorted[0].title, 24)
    : "None";

  const itemsWithDeadlines = [...tasks, ...weeklyGoals]
    .filter((item) => (item.dueDate || item.deadline))
    .map((item) => ({
      title: item.title,
      date: item.dueDate || item.deadline
    }))
    .filter((item) => parseDateSafe(item.date))
    .sort((a, b) => parseDateSafe(a.date) - parseDateSafe(b.date));

  nearestDeadlineInsight.textContent = itemsWithDeadlines.length
    ? `${shortenText(itemsWithDeadlines[0].title, 18)} (${itemsWithDeadlines[0].date})`
    : "None";

  const latestLearning = [...learningTopics].sort(sortByNewest)[0];
  latestLearningInsight.textContent = latestLearning
    ? shortenText(latestLearning.topic, 24)
    : "None";

  const completedGoals = weeklyGoals.filter((goal) => goal.status === "Completed").length;
  const goalPct = weeklyGoals.length ? Math.round((completedGoals / weeklyGoals.length) * 100) : 0;
  goalCompletionInsight.textContent = `${goalPct}%`;

  const avgProgress = learningTopics.length
    ? Math.round(learningTopics.reduce((sum, item) => sum + item.progress, 0) / learningTopics.length)
    : 0;
  avgLearningProgressInsight.textContent = `${avgProgress}%`;

  renderRecentBugs();
  renderLearningSnapshot();
  updateTimerMeta();
  updateAnalytics();
}

function updateAnalytics() {
  // Task Completion Rate
  const taskCompletion = tasks.length 
    ? Math.round((tasks.filter(t => t.status === "Done").length / tasks.length) * 100) 
    : 0;
  taskCompletionRate.style.width = `${taskCompletion}%`;
  taskCompletionValue.textContent = `${taskCompletion}%`;

  // Goal Achievement Rate
  const goalAchievement = weeklyGoals.length 
    ? Math.round((weeklyGoals.filter(g => g.status === "Completed").length / weeklyGoals.length) * 100) 
    : 0;
  goalAchievementRate.style.width = `${goalAchievement}%`;
  goalAchievementValue.textContent = `${goalAchievement}%`;

  // Average Learning Progress
  const avgLearning = learningTopics.length 
    ? Math.round(learningTopics.reduce((sum, item) => sum + item.progress, 0) / learningTopics.length) 
    : 0;
  avgLearningRate.style.width = `${avgLearning}%`;
  avgLearningValue.textContent = `${avgLearning}%`;

  // Focus Efficiency (sessions vs potential sessions)
  const focusEfficiency = timerStats.totalFocusMinutes > 0 
    ? Math.min(100, Math.round((timerStats.completedSessions / Math.max(1, timerStats.totalFocusMinutes / 25)) * 100)) 
    : 0;
  focusEfficiencyRate.style.width = `${focusEfficiency}%`;
  focusEfficiencyValue.textContent = `${focusEfficiency}%`;
}

/* Reset */
resetAllDataBtn.addEventListener("click", () => {
  const confirmed = confirm(
    "This will permanently remove all saved tasks, learning topics, bug logs, goals, and timer stats. Continue?"
  );

  if (!confirmed) return;

  tasks = [];
  learningTopics = [];
  bugLogs = [];
  weeklyGoals = [];
  timerStats = {
    completedSessions: 0,
    totalFocusMinutes: 0
  };

  saveData(STORAGE_KEYS.tasks, tasks);
  saveData(STORAGE_KEYS.learning, learningTopics);
  saveData(STORAGE_KEYS.bugs, bugLogs);
  saveData(STORAGE_KEYS.goals, weeklyGoals);
  saveData(STORAGE_KEYS.timerStats, timerStats);

  stopTimer();
  currentTimerMode = "focus";
  timerMinutes = 25;
  timerSecondsRemaining = 25 * 60;
  timerDurationSeconds = 25 * 60;

  modeButtons.forEach((btn) => btn.classList.remove("active"));
  const defaultBtn = document.querySelector('.mode-btn[data-mode="focus"]');
  if (defaultBtn) defaultBtn.classList.add("active");

  resetTaskForm();
  resetLearningForm();
  resetBugForm();
  resetGoalForm();

  renderTasks();
  renderLearningTopics();
  renderBugLogs();
  renderGoals();
  updateTimerDisplay();
  updateTimerMeta();
  updateTimerProgress();
  updateDashboard();

  showToast("All data reset", "All saved data has been cleared.");
});

/* Utils */
function shortenText(text, maxLength) {
  if (!text) return "";
  return text.length <= maxLength ? text : `${text.slice(0, maxLength)}...`;
}

function initWelcome() {
  const dismissed = localStorage.getItem(STORAGE_KEYS.welcomeDismissed) === "true";
  if (dismissed || tasks.length || learningTopics.length || bugLogs.length || weeklyGoals.length) {
    welcomeBanner.classList.add("hidden");
  }
}

function init() {
  initTheme();
  initWelcome();
  updateTimerDisplay();
  updateTimerMeta();
  updateTimerProgress();
  renderTasks();
  renderLearningTopics();
  renderBugLogs();
  renderGoals();
  updateDashboard();
  showSection("dashboard");
}

/* Expose action handlers */
window.editTask = editTask;
window.markTaskDone = markTaskDone;
window.cycleTaskStatus = cycleTaskStatus;
window.deleteTask = deleteTask;

window.editLearningTopic = editLearningTopic;
window.deleteLearningTopic = deleteLearningTopic;

window.editBugLog = editBugLog;
window.deleteBugLog = deleteBugLog;

window.editGoal = editGoal;
window.markGoalCompleted = markGoalCompleted;
window.cycleGoalStatus = cycleGoalStatus;
window.deleteGoal = deleteGoal;

/* Theme Toggle */
function initTheme() {
  const savedTheme = localStorage.getItem("devtrack_theme");
  if (savedTheme === "light") {
    document.documentElement.setAttribute("data-theme", "light");
    themeIcon.textContent = "☀️";
    themeText.textContent = "Light Mode";
  }
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  const newTheme = currentTheme === "light" ? "dark" : "light";
  
  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("devtrack_theme", newTheme);
  
  if (newTheme === "light") {
    themeIcon.textContent = "☀️";
    themeText.textContent = "Light Mode";
  } else {
    themeIcon.textContent = "🌙";
    themeText.textContent = "Dark Mode";
  }
}

themeToggle.addEventListener("click", toggleTheme);

/* Export/Import */
function exportAllData() {
  const allData = {
    tasks,
    learningTopics,
    bugLogs,
    weeklyGoals,
    timerStats,
    exportDate: new Date().toISOString(),
    version: "2.0"
  };
  
  const dataStr = JSON.stringify(allData, null, 2);
  const dataBlob = new Blob([dataStr], { type: "application/json" });
  const url = URL.createObjectURL(dataBlob);
  
  const link = document.createElement("a");
  link.href = url;
  link.download = `devtrack-backup-${new Date().toISOString().split("T")[0]}.json`;
  link.click();
  
  URL.revokeObjectURL(url);
  showToast("Export successful", "Your data has been exported successfully.");
}

function importAllData(event) {
  const file = event.target.files[0];
  if (!file) return;
  
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const importedData = JSON.parse(e.target.result);
      
      if (importedData.tasks) tasks = importedData.tasks;
      if (importedData.learningTopics) learningTopics = importedData.learningTopics;
      if (importedData.bugLogs) bugLogs = importedData.bugLogs;
      if (importedData.weeklyGoals) weeklyGoals = importedData.weeklyGoals;
      if (importedData.timerStats) timerStats = importedData.timerStats;
      
      saveData(STORAGE_KEYS.tasks, tasks);
      saveData(STORAGE_KEYS.learning, learningTopics);
      saveData(STORAGE_KEYS.bugs, bugLogs);
      saveData(STORAGE_KEYS.goals, weeklyGoals);
      saveData(STORAGE_KEYS.timerStats, timerStats);
      
      renderTasks();
      renderLearningTopics();
      renderBugLogs();
      renderGoals();
      updateDashboard();
      
      showToast("Import successful", "Your data has been imported successfully.");
    } catch (error) {
      showToast("Import failed", "Invalid backup file format.", "error");
    }
  };
  
  reader.readAsText(file);
  event.target.value = "";
}

exportDataBtn.addEventListener("click", exportAllData);
importDataBtn.addEventListener("click", () => importFileInput.click());
importFileInput.addEventListener("change", importAllData);

/* Keyboard Shortcuts Modal */
function showKeyboardModal() {
  keyboardModal.classList.add("active");
  keyboardModal.setAttribute("aria-hidden", "false");
}

function hideKeyboardModal() {
  keyboardModal.classList.remove("active");
  keyboardModal.setAttribute("aria-hidden", "true");
}

keyboardShortcutsBtn.addEventListener("click", showKeyboardModal);
closeKeyboardModal.addEventListener("click", hideKeyboardModal);

keyboardModal.addEventListener("click", (e) => {
  if (e.target === keyboardModal) hideKeyboardModal();
});

/* Mobile Menu Toggle */
mobileMenuToggle.addEventListener("click", () => {
  sidebar.classList.toggle("active");
  sidebarOverlay.classList.toggle("active");
});

// Close sidebar when clicking overlay
sidebarOverlay.addEventListener("click", () => {
  sidebar.classList.remove("active");
  sidebarOverlay.classList.remove("active");
});

// Close sidebar when clicking a nav link on mobile
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (window.innerWidth <= 720) {
      sidebar.classList.remove("active");
      sidebarOverlay.classList.remove("active");
    }
  });
});

/* Keyboard Shortcuts */
document.addEventListener("keydown", (e) => {
  // Don't trigger shortcuts when typing in inputs
  if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.tagName === "SELECT") {
    if (e.key === "Escape") {
      e.target.blur();
    }
    return;
  }
  
  // Modal shortcuts
  if (keyboardModal.classList.contains("active")) {
    if (e.key === "Escape") {
      hideKeyboardModal();
      return;
    }
    return;
  }
  
  // Navigation shortcuts
  if (e.key === "1") showSection("dashboard");
  if (e.key === "2") showSection("tasks");
  if (e.key === "3") showSection("timer");
  if (e.key === "4") showSection("learning");
  if (e.key === "5") showSection("bugs");
  if (e.key === "6") showSection("goals");
  
  // Action shortcuts
  if (e.key === "n" || e.key === "N") {
    const activeSection = document.querySelector(".content-section.active");
    if (activeSection) {
      const firstInput = activeSection.querySelector("input[type='text']");
      if (firstInput) {
        firstInput.focus();
        firstInput.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  }
  
  if (e.key === "s" || e.key === "S") {
    const activeSection = document.querySelector(".content-section.active");
    if (activeSection) {
      const searchInput = activeSection.querySelector("input[id*='Search']");
      if (searchInput) {
        searchInput.focus();
        searchInput.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  }
  
  if (e.key === "t" || e.key === "T") {
    toggleTheme();
  }
  
  if (e.key === "?") {
    showKeyboardModal();
  }
  
  // Timer shortcuts
  if (document.getElementById("timer-section").classList.contains("active")) {
    if (e.key === " ") {
      e.preventDefault();
      if (timerInterval) {
        pauseTimerBtn.click();
      } else {
        startTimerBtn.click();
      }
    }
    
    if (e.key === "r" || e.key === "R") {
      resetTimerBtn.click();
    }
  }
  
  // Escape to cancel edits
  if (e.key === "Escape") {
    if (taskEditId.value) resetTaskForm();
    if (learningEditId.value) resetLearningForm();
    if (bugEditId.value) resetBugForm();
    if (goalEditId.value) resetGoalForm();
  }
});

/* Enhanced Timer with Sound */
function playNotificationSound() {
  const audioContext = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  oscillator.frequency.value = 800;
  oscillator.type = "sine";
  
  gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
  
  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + 0.5);
}

const originalCompleteTimerSession = completeTimerSession;
completeTimerSession = function() {
  originalCompleteTimerSession();
  playNotificationSound();
  
  // Visual feedback
  document.body.style.animation = "none";
  document.body.offsetHeight;
  document.body.style.animation = "pulse 0.5s ease";
};

/* Confetti Animation for Task Completion */
function triggerConfetti() {
  const colors = ["#ff6b35", "#2ed573", "#3742fa", "#ffa502", "#ff4757"];
  const confettiCount = 50;
  
  for (let i = 0; i < confettiCount; i++) {
    const confetti = document.createElement("div");
    confetti.style.cssText = `
      position: fixed;
      width: ${Math.random() * 10 + 5}px;
      height: ${Math.random() * 10 + 5}px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      left: ${Math.random() * 100}vw;
      top: -10px;
      border-radius: ${Math.random() > 0.5 ? "50%" : "0"};
      z-index: 10001;
      pointer-events: none;
      animation: confetti ${Math.random() * 2 + 2}s linear forwards;
    `;
    document.body.appendChild(confetti);
    
    setTimeout(() => confetti.remove(), 4000);
  }
}

const originalMarkTaskDone = markTaskDone;
markTaskDone = function(id) {
  const task = tasks.find(t => t.id === id);
  const wasNotDone = task && task.status !== "Done";
  
  originalMarkTaskDone(id);
  
  if (wasNotDone) {
    triggerConfetti();
  }
};

const originalMarkGoalCompleted = markGoalCompleted;
markGoalCompleted = function(id) {
  const goal = weeklyGoals.find(g => g.id === id);
  const wasNotCompleted = goal && goal.status !== "Completed";
  
  originalMarkGoalCompleted(id);
  
  if (wasNotCompleted) {
    triggerConfetti();
  }
};

init();