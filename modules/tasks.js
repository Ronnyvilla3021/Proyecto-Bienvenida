const Tasks = (() => {
  function getForRole(role) {
    const roleData = ROLES[role];
    if (!roleData) return [];
    return roleData.tasks.map((task) => ({ ...task, completed: false, completedAt: null }));
  }

  function complete(tasks, taskId) {
    const task = tasks.find((t) => t.id === taskId);
    if (task && !task.completed) {
      task.completed = true;
      task.completedAt = new Date().toISOString();
    }
    return [...tasks];
  }

  function getStats(tasks) {
    const total = tasks.length;
    const done = tasks.filter((t) => t.completed).length;
    const byPriority = {
      high: tasks.filter((t) => t.priority === "high" && !t.completed).length,
      medium: tasks.filter((t) => t.priority === "medium" && !t.completed).length,
      low: tasks.filter((t) => t.priority === "low" && !t.completed).length,
    };
    return { total, done, remaining: total - done, percent: Math.round((done / total) * 100), byPriority };
  }

  return { getForRole, complete, getStats };
})();