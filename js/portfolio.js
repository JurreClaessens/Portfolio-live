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

const cardTemplate = document.getElementById("project-card-template");

// Kloont de <template> uit portfolio.html en vult de kaart met de projectgegevens.
function createProjectCard(project) {
  const card = cardTemplate.content.firstElementChild.cloneNode(true);

  const img = card.querySelector("img");
  img.src = project.image.src;
  img.alt = project.image.alt;
  img.width = project.image.width;
  img.height = project.image.height;

  card.querySelector("figcaption").textContent = project.image.caption;
  card.querySelector("small").textContent = `PROJECT ${project.number} · ${project.label}`;
  card.querySelector("h2").textContent = project.title;
  card.querySelector("p").textContent = project.summary;
  card.querySelector("a").href = project.url;

  return card;
}

function createCategoryItem(label, count) {
  return el("li", "border-b border-slate-300 dark:border-slate-700 py-3", `${label} (${count})`);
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
      "text-sm text-slate-600 dark:text-slate-300 md:col-span-2",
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
