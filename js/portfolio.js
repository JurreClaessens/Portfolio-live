// Laadt de portfolioprojecten uit de JSON API en bouwt de kaarten en categorieën op.
const API_URL = "./data/projects.json";

const projectGrid = document.getElementById("project-grid");
const categoryList = document.getElementById("category-list");

// Klein hulpje om elementen met klassen en tekst te maken (textContent = veilig tegen HTML-injectie).
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function createProjectCard(project) {
  const article = el("article", "border border-slate-800 p-3 sm:p-4");

  const figure = el(
    "figure",
    "relative mb-5 grid aspect-[16/10] place-items-center overflow-hidden border border-slate-800 bg-slate-100"
  );
  const img = el("img", "absolute inset-0 h-full w-full object-cover");
  img.src = project.image.src;
  img.alt = project.image.alt;
  img.loading = "lazy";
  figure.append(img, el("figcaption", "sr-only", project.image.caption));

  const meta = el("small", "text-[9px] text-slate-600", `PROJECT ${project.number} · ${project.label}`);
  const title = el("h2", "my-2.5 text-xl font-medium", project.title);
  const summary = el("p", "mb-5 text-sm leading-relaxed text-slate-600", project.summary);

  const link = el(
    "a",
    "block w-full border border-slate-800 px-4 py-3 text-center text-sm hover:bg-brand-50",
    "Meer informatie →"
  );
  link.href = project.url;

  article.append(figure, meta, title, summary, link);
  return article;
}

function createCategoryItem(label, count) {
  return el("li", "border-b border-slate-300 py-3", `${label} (${count})`);
}

function renderProjects(projects) {
  projectGrid.replaceChildren(...projects.map(createProjectCard));
}

function renderCategories(categories, projects) {
  const items = [createCategoryItem("Alle projecten", projects.length)];
  for (const category of categories) {
    const count = projects.filter((project) => project.category === category.id).length;
    items.push(createCategoryItem(category.label, count));
  }
  categoryList.replaceChildren(...items);
}

function renderError() {
  projectGrid.replaceChildren(
    el(
      "p",
      "text-sm text-slate-600 md:col-span-2",
      "De projecten konden niet geladen worden. Probeer de pagina later opnieuw."
    )
  );
  categoryList.replaceChildren();
}

async function loadPortfolio() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    renderProjects(data.projects);
    renderCategories(data.categories, data.projects);
  } catch (error) {
    console.error("Portfolio laden mislukt:", error);
    renderError();
  }
}

loadPortfolio();
