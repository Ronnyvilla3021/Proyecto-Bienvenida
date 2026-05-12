const Accounts = (() => {
  function provision(role) {
    const roleData = ROLES[role];
    if (!roleData) return [];

    return roleData.accounts.map((name) => ({
      name,
      status: "pending",
      createdAt: null,
    }));
  }

  async function simulateCreation(accounts, onUpdate) {
    const results = [];
    for (let i = 0; i < accounts.length; i++) {
      await delay(600 + Math.random() * 400);
      accounts[i].status = "created";
      accounts[i].createdAt = new Date().toISOString();
      results.push(accounts[i]);
      if (onUpdate) onUpdate([...accounts]);
    }
    return results;
  }

  function delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  return { provision, simulateCreation };
})();