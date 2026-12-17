(() => {
  const mods = (Array.isArray(window.MODS) ? window.MODS : []).slice().sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  const grid = document.getElementById("modGrid");
  const search = document.getElementById("searchInput");
  const filters = document.getElementById("categoryFilters");
  const total = document.getElementById("totalCount");
  const resultText = document.getElementById("resultText");
  const empty = document.getElementById("emptyState");
  let activeCategory = "TODOS";

  const categories = ["TODOS", ...new Set(mods.map(m => (m.category || "OTROS").toUpperCase()))];
  total.textContent = String(mods.length);

  function makeFilters() {
    filters.innerHTML = "";
    categories.forEach(category => {
      const button = document.createElement("button");
      button.className = "filter-btn" + (category === activeCategory ? " active" : "");
      button.type = "button";
      button.textContent = category;
      button.addEventListener("click", () => {
        activeCategory = category;
        makeFilters();
        render();
      });
      filters.appendChild(button);
    });
  }

  function safeExternalUrl(value) {
    try {
      const url = new URL(value);
      return ["https:", "http:"].includes(url.protocol) ? url.href : "";
    } catch { return ""; }
  }

  // Solo se permiten fichas de la Workshop oficial de Arma Reforger.
  // Cualquier URL externa (incluida Steam Workshop) se descarta.
  function officialWorkshopUrl(value) {
    try {
      const url = new URL(value);
      if (url.protocol !== "https:" || url.hostname !== "reforger.armaplatform.com" || !url.pathname.startsWith("/workshop/")) {
        return "https://reforger.armaplatform.com/workshop";
      }
      return url.href;
    } catch {
      return "https://reforger.armaplatform.com/workshop";
    }
  }

  function card(mod) {
    const article = document.createElement("article");
    article.className = "mod-card";

    const media = document.createElement("div");
    media.className = "mod-image";
    const imageUrl = (typeof mod.image === "string" && /^https:\/\/ar-gcp-cdn\.bistudio\.com\/image\/[A-Za-z0-9/_-]+\.jpg$/.test(mod.image)) ? mod.image : "";
    if (imageUrl) {
      const img = document.createElement("img");
      img.src = imageUrl;
      img.alt = mod.title || "Imagen del mod";
      img.loading = "eager";
      img.referrerPolicy = "no-referrer";
      img.decoding = "async";
      img.onerror = () => { media.innerHTML = '<div class="image-placeholder">FROST</div>'; };
      media.appendChild(img);
    } else {
      const placeholder = document.createElement("div");
      placeholder.className = "image-placeholder";
      placeholder.textContent = "FROST";
      media.appendChild(placeholder);
    }

    const category = document.createElement("span");
    category.className = "category-tag";
    category.textContent = (mod.category || "OTROS").toUpperCase();
    media.appendChild(category);

    if (mod.tested) {
      const tested = document.createElement("span");
      tested.className = "tested";
      tested.textContent = "✓ PROBADO";
      media.appendChild(tested);
    }

    const info = document.createElement("div");
    info.className = "mod-info";
    const author = document.createElement("div");
    author.className = "mod-author";
    author.textContent = mod.author || "AUTOR NO INDICADO";
    const title = document.createElement("h3");
    title.textContent = mod.title || "Mod sin título";
    const description = document.createElement("p");
    description.textContent = mod.description || "Sin descripción.";
    const footer = document.createElement("div");
    footer.className = "mod-footer";
    const date = document.createElement("span");
    date.textContent = mod.date || "SIN FECHA";
    const link = document.createElement("a");
    link.className = "workshop-link";
    link.href = officialWorkshopUrl(mod.workshop || "");
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "VER EN WORKSHOP ↗";
    footer.append(date, link);
    info.append(author, title, description, footer);
    article.append(media, info);
    return article;
  }

  function render() {
    const query = (search.value || "").trim().toLocaleLowerCase("es");
    const visible = mods.filter(mod => {
      const categoryMatch = activeCategory === "TODOS" || (mod.category || "OTROS").toUpperCase() === activeCategory;
      const text = [mod.title, mod.author, mod.description, mod.category, ...(mod.tags || [])].join(" ").toLocaleLowerCase("es");
      return categoryMatch && text.includes(query);
    });
    grid.replaceChildren(...visible.map(card));
    empty.hidden = visible.length > 0;
    resultText.textContent = `MOSTRANDO ${visible.length} DE ${mods.length} MODS`;
  }

  search.addEventListener("input", render);
  document.addEventListener("keydown", event => {
    if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
      event.preventDefault();
      search.focus();
    }
  });
  makeFilters();
  render();
})();