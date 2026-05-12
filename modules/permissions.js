const Permissions = (() => {
  function getForRole(role) {
    const roleData = ROLES[role];
    if (!roleData) return [];

    return roleData.permissions.map((perm) => ({
      key: perm,
      label: formatPermission(perm),
      granted: false,
    }));
  }

  async function assignAll(permissions, onUpdate) {
    for (let i = 0; i < permissions.length; i++) {
      await delay(400 + Math.random() * 300);
      permissions[i].granted = true;
      if (onUpdate) onUpdate([...permissions]);
    }
    return permissions;
  }

  function formatPermission(perm) {
    const [resource, action] = perm.split(":");
    const resourceMap = {
      repo: "Repositorio",
      deploy: "Despliegue",
      jira: "Jira",
      slack: "Slack",
      hr: "Portal RRHH",
      reports: "Reportes",
      gdrive: "Google Drive",
      calendar: "Calendario",
      figma: "Figma",
      assets: "Recursos de Diseño",
      team: "Gestión de Equipo",
      notion: "Notion",
    };
    const actionMap = {
      read: "Sólo Lectura",
      write: "Lectura y Escritura",
      full: "Acceso Total",
      edit: "Edición",
      manage: "Administrar",
      staging: "Despliegue Staging",
    };
    return `${resourceMap[resource] || resource} — ${actionMap[action] || action}`;
  }

  function delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  return { getForRole, assignAll, formatPermission };
})();