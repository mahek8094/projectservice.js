const projects = [
  {
    id: "proj-1",
    title: "AI Support Assistant",
    category: "AI",
    stars: 24,
    isFeatured: true,
  },
  {
    id: "proj-2",
    title: "DevVault",
    category: "Fullstack",
    stars: 18,
    isFeatured: true,
  },
  {
    id: "proj-3",
    title: "MediAssist",
    category: "Web",
    stars: 12,
    isFeatured: false,
  },
  {
    id: "proj-4",
    title: "AI Tour Planner",
    category: "AI",
    stars: 15,
    isFeatured: false,
  },
];

function getProjectsByCategory(projectsList, category) {
  if (!Array.isArray(projectsList) || typeof category !== "string") {
    return [];
  }
  return projectsList.filter(
    (project) => project.category.toLowerCase() === category.toLowerCase()
  );
}

function getFeaturedProjects(projectsList) {
  if (!Array.isArray(projectsList)) {
    return [];
  }
  return projectsList.filter((project) => project.isFeatured === true);
}

function formatProjectSummary(project) {
  if (!project || typeof project !== "object") {
    return "";
  }
  const prefix = project.isFeatured ? "[Featured] " : "";
  return `${prefix}${project.title} — Category: ${project.category} (${project.stars} ★)`;
}

console.log("AI Projects:", getProjectsByCategory(projects, "AI"));
console.log("Featured Projects:", getFeaturedProjects(projects));
projects.forEach((p) => console.log(formatProjectSummary(p)));