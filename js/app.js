const filters = document.getElementById("filters");
const cards = document.getElementById("cards");
const categories = ["All", ...new Set(ITEMS.map((i) => i.category))];
let active = "All";

function render() {
  filters.replaceChildren(...categories.map((cat) => {
    const btn = document.createElement("button");
    btn.textContent = cat;
    btn.setAttribute("aria-pressed", String(cat === active));
    btn.addEventListener("click", () => { active = cat; render(); });
    return btn;
  }));

  const visible = ITEMS.filter((i) => active === "All" || i.category === active);
  cards.replaceChildren(...visible.map((item) => {
    const card = document.createElement("article");
    card.className = "card";
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = `#${item.n} · ${item.category}`;
    const title = document.createElement("h2");
    title.textContent = item.title;
    const text = document.createElement("p");
    text.textContent = item.text;
    card.append(tag, title, text);
    return card;
  }));
}

render();
