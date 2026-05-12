const Progress = (() => {
  const STORAGE_KEY = "onboarding_progress";

  function save(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function load() {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  }

  function clear() {
    localStorage.removeItem(STORAGE_KEY);
  }

  function compute(state) {
    const steps = ["accounts", "permissions", "tasks"];
    const weights = { accounts: 30, permissions: 30, tasks: 40 };
    let total = 0;

    if (state.accounts?.length) {
      const done = state.accounts.filter((a) => a.status === "created").length;
      total += (done / state.accounts.length) * weights.accounts;
    }

    if (state.permissions?.length) {
      const done = state.permissions.filter((p) => p.granted).length;
      total += (done / state.permissions.length) * weights.permissions;
    }

    if (state.tasks?.length) {
      const done = state.tasks.filter((t) => t.completed).length;
      total += (done / state.tasks.length) * weights.tasks;
    }

    return Math.round(total);
  }

  return { save, load, clear, compute };
})();