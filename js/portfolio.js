// Laadt de projecten uit de JSON API, bouwt de kaarten op en voegt filterknoppen per categorie toe.
const API_URL = "./data/projects.json";

const projectGrid = document.getElementById("project-grid");
const categoryList = document.getElementById("category-list");
const cardTemplate = document.getElementById("project-card-template");

// Klein hulpje om elementen met klassen en tekst te maken (textContent = veilig tegen HTML-injectie).
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// Kabelkleur van een categorie als CSS-variabele (zie CSS/input.css).
function cableColor(category) {
  return `var(--color-cable-${category?.cable ?? "blue"})`;
}

// Kloont de <template> uit portfolio.html en vult de kaart met de projectgegevens.
function createProjectCard(project, category) {
  const card = cardTemplate.content.firstElementChild.cloneNode(true);
  card.dataset.category = project.category;

  const img = card.querySelector("img");
  img.src = project.image.src;
  img.width = project.image.width;
  img.height = project.image.height;

  const [imageLink, titleLink] = card.querySelectorAll("a");
  imageLink.href = project.url;
  titleLink.href = project.url;
  titleLink.textContent = project.title;

  const tag = card.querySelector(".cable-tag");
  tag.textContent = category?.label ?? project.label;
  tag.style.setProperty("--cable", cableColor(category));

  card.querySelector("p:last-child").textContent = project.summary;
  return card;
}

function createFilterButton(label, count, categoryId, category) {
  const button = el("button", "filter-chip", `${label} (${count})`);
  button.type = "button";
  button.dataset.filter = categoryId;
  button.setAttribute("aria-pressed", String(categoryId === "alle"));
  if (category) {
    const dot = el("span", "inline-block h-2.5 w-2.5 rounded-full");
    dot.style.background = cableColor(category);
    dot.setAttribute("aria-hidden", "true");
    button.prepend(dot);
  }
  return button;
}

function applyFilter(categoryId) {
  for (const card of projectGrid.children) {
    card.hidden = categoryId !== "alle" && card.dataset.category !== categoryId;
  }
  for (const button of categoryList.children) {
    button.setAttribute("aria-pressed", String(button.dataset.filter === categoryId));
  }
}

function render(data) {
  const categories = new Map(data.categories.map((category) => [category.id, category]));
  projectGrid.replaceChildren(
    ...data.projects.map((project) => createProjectCard(project, categories.get(project.category)))
  );

  const buttons = [createFilterButton("Alle projecten", data.projects.length, "alle")];
  for (const category of data.categories) {
    const count = data.projects.filter((project) => project.category === category.id).length;
    buttons.push(createFilterButton(category.label, count, category.id, category));
  }
  categoryList.replaceChildren(...buttons);
  categoryList.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-filter]");
    if (button) applyFilter(button.dataset.filter);
  });
}

function renderError() {
  projectGrid.replaceChildren(
    el("p", "text-sm text-ink-600 dark:text-ink-300", "De projecten konden niet geladen worden. Vernieuw de pagina of bekijk de lijst via de startpagina.")
  );
  categoryList.replaceChildren();
}

async function loadPortfolio() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    render(await response.json());
  } catch (error) {
    console.error("Portfolio laden mislukt:", error);
    renderError();
  }
}

loadPortfolio();
