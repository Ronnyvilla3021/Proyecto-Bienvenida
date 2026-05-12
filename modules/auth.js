const Auth = (() => {
  let currentEmployee = null;

  function register(name, email, role) {
    if (!name || !email || !role) throw new Error("Todos los campos son obligatorios.");
    if (!ROLES[role]) throw new Error("Rol seleccionado no válido.");

    const employee = {
      id: `EMP-${Date.now()}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      role,
      startDate: new Date().toISOString(),
      status: "active",
    };

    currentEmployee = employee;
    localStorage.setItem("onboarding_employee", JSON.stringify(employee));
    return employee;
  }

  function loadSession() {
    const saved = localStorage.getItem("onboarding_employee");
    if (saved) {
      currentEmployee = JSON.parse(saved);
      return currentEmployee;
    }
    return null;
  }

  function logout() {
    currentEmployee = null;
    localStorage.removeItem("onboarding_employee");
    localStorage.removeItem("onboarding_progress");
  }

  function getEmployee() {
    return currentEmployee;
  }

  return { register, loadSession, logout, getEmployee };
})();