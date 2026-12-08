for (const opener of document.querySelectorAll("[data-project]")) {
  const project = document.getElementById(opener.dataset.project);
  if (!project) continue;

  opener.addEventListener("click", () => {
    project.scrollTop = 0;
    project.showModal();
  });

  project.addEventListener("click", event => {
    if (event.target !== project) return;
    const bounds = project.getBoundingClientRect();
    if (
      event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom
    ) {
      project.close();
    }
  });
}
