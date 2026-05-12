// =============================================
//   SISTEMA DE ONBOARDING AUTOMATIZADO — app.js
// =============================================

let state = {
  employee: null,
  accounts: [],
  permissions: [],
  tasks: [],
  currentStep: "login", // login | aprovisionamiento | dashboard
};

// ─── PRIORIDADES EN ESPAÑOL ───────────────────
const PRIORIDAD = { high: "alta", medium: "media", low: "baja" };

// ─── INIT ─────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  const session = Auth.loadSession();
  const saved = Progress.load();

  if (session && saved) {
    state = { ...state, ...saved, employee: session, currentStep: "dashboard" };
    renderDashboard();
  } else {
    renderLogin();
  }
});

// ─── LOGIN ────────────────────────────────────
function renderLogin() {
  state.currentStep = "login";
  document.getElementById("app").innerHTML = `
    <div class="screen login-screen">
      <div class="login-card">
        <div class="login-header">
          <div class="logo">⚡</div>
          <h1>Proyecto Bienvenida</h1>
          <p>Sistema Automatizado de Incorporación de Empleados</p>
        </div>

        <div class="form-group">
          <label>Nombre Completo</label>
          <input type="text" id="inp-name" placeholder="Ana García" autocomplete="off" />
        </div>

        <div class="form-group">
          <label>Correo Corporativo</label>
          <input type="email" id="inp-email" placeholder="ana@empresa.com" />
        </div>

        <div class="form-group">
          <label>Rol</label>
          <div class="role-grid">
            ${Object.entries(ROLES).map(([key, r]) => `
              <div class="role-card" data-role="${key}" onclick="selectRole('${key}')">
                <span class="role-icon">${r.icon}</span>
                <span class="role-name">${r.label}</span>
              </div>
            `).join("")}
          </div>
        </div>

        <div id="error-msg" class="error-msg hidden"></div>

        <button class="btn-primary" onclick="startOnboarding()">
          Comenzar Incorporación →
        </button>
      </div>
    </div>
  `;
}

function selectRole(role) {
  document.querySelectorAll(".role-card").forEach((c) => c.classList.remove("selected"));
  const card = document.querySelector(`[data-role="${role}"]`);
  if (card) {
    card.classList.add("selected");
    card.dataset.selected = "true";
  }
  window._selectedRole = role;
}

function startOnboarding() {
  const name = document.getElementById("inp-name").value;
  const email = document.getElementById("inp-email").value;
  const role = window._selectedRole;
  const errEl = document.getElementById("error-msg");

  try {
    const employee = Auth.register(name, email, role);
    state.employee = employee;
    state.accounts = Accounts.provision(role);
    state.permissions = Permissions.getForRole(role);
    state.tasks = Tasks.getForRole(role);
    errEl.classList.add("hidden");
    renderProvisioning();
  } catch (e) {
    errEl.textContent = e.message;
    errEl.classList.remove("hidden");
  }
}

// ─── APROVISIONAMIENTO ────────────────────────
async function renderProvisioning() {
  state.currentStep = "aprovisionamiento";
  const { employee } = state;
  const roleData = ROLES[employee.role];

  document.getElementById("app").innerHTML = `
    <div class="screen provisioning-screen">
      <div class="prov-header">
        <div class="logo-sm">⚡ Proyecto Bienvenida</div>
        <h2>¡Bienvenido/a, ${employee.name}!</h2>
        <p>Configurando tu espacio de trabajo como <strong>${roleData.label}</strong> ${roleData.icon}</p>
      </div>

      <div class="prov-steps">
        <div class="prov-step" id="step-accounts">
          <div class="step-header">
            <span class="step-num">1</span>
            <span class="step-title">Creando Cuentas</span>
            <span class="step-status" id="status-accounts">⏳ Iniciando...</span>
          </div>
          <div class="account-list" id="account-list"></div>
        </div>

        <div class="prov-step dimmed" id="step-permissions">
          <div class="step-header">
            <span class="step-num">2</span>
            <span class="step-title">Asignando Permisos</span>
            <span class="step-status" id="status-permissions">En espera...</span>
          </div>
          <div class="perm-list" id="perm-list"></div>
        </div>

        <div class="prov-step dimmed" id="step-tasks">
          <div class="step-header">
            <span class="step-num">3</span>
            <span class="step-title">Preparando Lista de Tareas</span>
            <span class="step-status" id="status-tasks">En espera...</span>
          </div>
        </div>
      </div>

      <div id="prov-done" class="prov-done hidden">
        <div class="done-icon">✅</div>
        <h3>¡Configuración Completa!</h3>
        <p>Tu espacio de trabajo está listo. ¡Empecemos!</p>
        <button class="btn-primary" onclick="renderDashboard()">Ir al Panel →</button>
      </div>
    </div>
  `;

  // Paso 1: Cuentas
  await Accounts.simulateCreation(state.accounts, (updated) => {
    state.accounts = updated;
    renderAccountList(updated);
    const done = updated.filter((a) => a.status === "created").length;
    document.getElementById("status-accounts").textContent = `${done}/${updated.length} creadas`;
  });
  document.getElementById("status-accounts").textContent = "✅ Listo";

  // Paso 2: Permisos
  document.getElementById("step-permissions").classList.remove("dimmed");
  document.getElementById("status-permissions").textContent = "⏳ Asignando...";
  await Permissions.assignAll(state.permissions, (updated) => {
    state.permissions = updated;
    renderPermList(updated);
    const done = updated.filter((p) => p.granted).length;
    document.getElementById("status-permissions").textContent = `${done}/${updated.length} otorgados`;
  });
  document.getElementById("status-permissions").textContent = "✅ Listo";

  // Paso 3: Tareas
  document.getElementById("step-tasks").classList.remove("dimmed");
  document.getElementById("status-tasks").textContent = "⏳ Cargando...";
  await delay(800);
  document.getElementById("status-tasks").textContent = `✅ ${state.tasks.length} tareas listas`;

  // Guardar y mostrar finalización
  Progress.save({ accounts: state.accounts, permissions: state.permissions, tasks: state.tasks });
  await delay(500);
  document.getElementById("prov-done").classList.remove("hidden");
}

function renderAccountList(accounts) {
  const el = document.getElementById("account-list");
  if (!el) return;
  el.innerHTML = accounts.map((a) => `
    <div class="account-item ${a.status}">
      <span class="acc-icon">${a.status === "created" ? "✅" : "⏳"}</span>
      <span>${a.name}</span>
      ${a.status === "created" ? `<span class="acc-time">${formatTime(a.createdAt)}</span>` : ""}
    </div>
  `).join("");
}

function renderPermList(perms) {
  const el = document.getElementById("perm-list");
  if (!el) return;
  el.innerHTML = perms.map((p) => `
    <div class="perm-item ${p.granted ? "granted" : ""}">
      <span>${p.granted ? "🔓" : "🔒"}</span>
      <span>${p.label}</span>
    </div>
  `).join("");
}

// ─── DASHBOARD ────────────────────────────────
function renderDashboard() {
  state.currentStep = "dashboard";
  const { employee, tasks, accounts, permissions } = state;
  const roleData = ROLES[employee.role];
  const taskStats = Tasks.getStats(tasks);
  const overallProgress = Progress.compute(state);

  document.getElementById("app").innerHTML = `
    <div class="screen dashboard-screen">

      <!-- Barra lateral -->
      <aside class="sidebar">
        <div class="sidebar-logo">⚡ Proyecto Bienvenida</div>

        <div class="employee-info">
          <div class="avatar" style="background:${roleData.color}20;border-color:${roleData.color}">
            ${roleData.icon}
          </div>
          <div>
            <div class="emp-name">${employee.name}</div>
            <div class="emp-role">${roleData.label}</div>
            <div class="emp-id">${employee.id}</div>
          </div>
        </div>

        <nav class="sidebar-nav">
          <a class="nav-item active" onclick="showTab('resumen')">📋 Resumen</a>
          <a class="nav-item" onclick="showTab('cuentas')">🖥️ Cuentas</a>
          <a class="nav-item" onclick="showTab('permisos')">🔐 Permisos</a>
          <a class="nav-item" onclick="showTab('tareas')">✅ Tareas</a>
        </nav>

        <button class="btn-logout" onclick="handleLogout()">↩ Cerrar sesión</button>
      </aside>

      <!-- Contenido principal -->
      <main class="main-content">

        <div class="topbar">
          <h2 id="tab-title">Resumen</h2>
          <div class="progress-badge">
            <div class="progress-ring">
              <svg viewBox="0 0 40 40">
                <circle cx="20" cy="20" r="16" class="ring-bg"/>
                <circle cx="20" cy="20" r="16" class="ring-fill"
                  style="stroke-dasharray:${overallProgress} 100;stroke:${roleData.color}"/>
              </svg>
              <span>${overallProgress}%</span>
            </div>
            <span>Progreso Total</span>
          </div>
        </div>

        <div id="tab-content">
          ${renderOverviewTab(taskStats, roleData, overallProgress)}
        </div>

      </main>
    </div>
  `;
}

function renderOverviewTab(taskStats, roleData, progress) {
  const { employee, accounts, permissions } = state;
  return `
    <div class="tab-overview">
      <div class="stat-cards">
        <div class="stat-card">
          <div class="stat-icon">🖥️</div>
          <div class="stat-val">${accounts.filter((a) => a.status === "created").length}/${accounts.length}</div>
          <div class="stat-label">Cuentas Creadas</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">🔐</div>
          <div class="stat-val">${permissions.filter((p) => p.granted).length}/${permissions.length}</div>
          <div class="stat-label">Permisos Otorgados</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">✅</div>
          <div class="stat-val">${taskStats.done}/${taskStats.total}</div>
          <div class="stat-label">Tareas Completadas</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">🎯</div>
          <div class="stat-val">${taskStats.byPriority.high}</div>
          <div class="stat-label">Prioridad Alta Pendiente</div>
        </div>
      </div>

      <div class="overview-bottom">
        <div class="next-tasks">
          <h3>⚡ Próximas Tareas</h3>
          ${state.tasks.filter((t) => !t.completed).slice(0, 3).map((t) => `
            <div class="next-task-item prio-${t.priority}">
              <div>
                <div class="task-title">${t.title}</div>
                <div class="task-meta">⏱ ${t.duration} · prioridad ${PRIORIDAD[t.priority]}</div>
              </div>
              <button class="btn-complete" onclick="completeTask('${t.id}')">Marcar Hecho</button>
            </div>
          `).join("") || "<p class='all-done'>🎉 ¡Todas las tareas completadas!</p>"}
        </div>

        <div class="start-date-card">
          <h3>📅 Fecha de Ingreso</h3>
          <div class="start-date">${new Date(employee.startDate).toLocaleDateString("es-ES", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</div>
          <div class="role-badge" style="background:${roleData.color}20;color:${roleData.color}">
            ${roleData.icon} ${roleData.label}
          </div>
        </div>
      </div>
    </div>
  `;
}

function showTab(tab) {
  document.querySelectorAll(".nav-item").forEach((n) => n.classList.remove("active"));
  event.target.classList.add("active");

  const titulos = { resumen: "Resumen", cuentas: "Cuentas", permisos: "Permisos", tareas: "Tareas" };
  document.getElementById("tab-title").textContent = titulos[tab];

  const content = document.getElementById("tab-content");
  const roleData = ROLES[state.employee.role];

  if (tab === "resumen") {
    content.innerHTML = renderOverviewTab(Tasks.getStats(state.tasks), roleData, Progress.compute(state));
  } else if (tab === "cuentas") {
    content.innerHTML = `
      <div class="tab-accounts">
        ${state.accounts.map((a) => `
          <div class="account-row">
            <span class="acc-status-icon">${a.status === "created" ? "✅" : "⏳"}</span>
            <div>
              <div class="acc-name">${a.name}</div>
              <div class="acc-sub">${a.status === "created" ? "Activa · " + formatTime(a.createdAt) : "Pendiente"}</div>
            </div>
            <span class="badge-status ${a.status}">${a.status === "created" ? "Creada" : "Pendiente"}</span>
          </div>
        `).join("")}
      </div>
    `;
  } else if (tab === "permisos") {
    content.innerHTML = `
      <div class="tab-perms">
        ${state.permissions.map((p) => `
          <div class="perm-row ${p.granted ? "granted" : ""}">
            <span>${p.granted ? "🔓" : "🔒"}</span>
            <div>
              <div class="perm-label">${p.label}</div>
              <div class="perm-key">${p.key}</div>
            </div>
            <span class="badge-status ${p.granted ? "created" : "pending"}">${p.granted ? "Otorgado" : "Pendiente"}</span>
          </div>
        `).join("")}
      </div>
    `;
  } else if (tab === "tareas") {
    renderTasksTab(content);
  }
}

function renderTasksTab(container) {
  const { tasks } = state;
  const stats = Tasks.getStats(tasks);
  container.innerHTML = `
    <div class="tab-tasks">
      <div class="tasks-progress-bar">
        <div class="tasks-progress-fill" style="width:${stats.percent}%"></div>
      </div>
      <div class="tasks-meta">${stats.done} de ${stats.total} tareas completadas · ${stats.percent}%</div>

      <div class="task-list">
        ${tasks.map((t) => `
          <div class="task-row ${t.completed ? "done" : ""} prio-${t.priority}">
            <div class="task-check" onclick="completeTask('${t.id}')">
              ${t.completed ? "✅" : "<span class='check-empty'></span>"}
            </div>
            <div class="task-info">
              <div class="task-title">${t.title}</div>
              <div class="task-meta">
                <span class="badge-prio prio-${t.priority}">${PRIORIDAD[t.priority]}</span>
                ⏱ ${t.duration}
                ${t.completed ? `· ✓ Completada a las ${formatTime(t.completedAt)}` : ""}
              </div>
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

function completeTask(taskId) {
  state.tasks = Tasks.complete(state.tasks, taskId);
  Progress.save({ accounts: state.accounts, permissions: state.permissions, tasks: state.tasks });
  renderDashboard();
}

function handleLogout() {
  if (confirm("¿Estás seguro/a de cerrar sesión? Tu progreso está guardado.")) {
    Auth.logout();
    Progress.clear();
    state = { employee: null, accounts: [], permissions: [], tasks: [], currentStep: "login" };
    window._selectedRole = null;
    renderLogin();
  }
}

// ─── UTILIDADES ───────────────────────────────
function formatTime(iso) {
  if (!iso) return "";
  return new Date(iso).toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" });
}

function delay(ms) {
  return new Promise((r) => setTimeout(r, ms));
}