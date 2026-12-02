"use strict";
document.addEventListener("DOMContentLoaded", () => {
  const filter = document.getElementById("macro-filter");
  if (!filter) return;
  filter.addEventListener("change", () => {
    let count = 0;
    document.querySelectorAll(".macro-panel").forEach(panel => {
      panel.hidden = filter.value !== "All channels" && filter.value !== panel.dataset.category;
      if (!panel.hidden) count += 1;
    });
    document.getElementById("macro-count").textContent = `${count} ${count === 1 ? "indicator" : "indicators"}`;
  });
});
