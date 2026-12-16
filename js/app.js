const filters = document.getElementById("filters");
const cards = document.getElementById("cards");
const count = document.getElementById("count");
const themeToggle = document.getElementById("theme-toggle");
const categories = ["All", ...new Set(ITEMS.map((i) => i.category))];
let active = "All";

function renderTheme() {
  const dark = document.documentElement.dataset.theme === "dark";
  themeToggle.textContent = dark ? "☀️" : "🌙";
  themeToggle.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
}

themeToggle.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  localStorage.setItem("theme", next);
  renderTheme();
});

function render() {
  filters.replaceChildren(...categories.map((cat) => {
    const btn = document.createElement("button");
    btn.textContent = `${CATEGORY_ICONS[cat]} ${cat}`;
    btn.setAttribute("aria-pressed", String(cat === active));
    btn.addEventListener("click", () => { active = cat; render(); });
    return btn;
  }));

  const visible = ITEMS.filter((i) => active === "All" || i.category === active);
  count.textContent = active === "All"
    ? `${ITEMS.length} things a man should know`
    : `${visible.length} of ${ITEMS.length} things`;
  cards.replaceChildren(...visible.map((item) => {
    const card = document.createElement("article");
    card.className = "card";

    const icon = document.createElement("div");
    icon.className = "icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = item.icon;

    const body = document.createElement("div");
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = `#${item.n} · ${item.category}`;
    const title = document.createElement("h2");
    title.textContent = item.title;
    const text = document.createElement("p");
    text.textContent = item.text;
    body.append(tag, title, text);

    card.append(icon, body);
    return card;
  }));
}

renderTheme();
render();
