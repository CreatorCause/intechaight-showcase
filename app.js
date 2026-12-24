document.addEventListener("DOMContentLoaded", () => {
  const tabs = document.querySelectorAll(".tab[data-tab]");
  const panels = document.querySelectorAll(".tab-panel");
  tabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-tab");
      tabs.forEach((t) => t.classList.remove("active"));
      panels.forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      const activePanel = document.getElementById(`panel-${target}`);
      if (activePanel) activePanel.classList.add("active");
    });
  });
});
