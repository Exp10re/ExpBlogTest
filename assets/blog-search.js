(() => {
  "use strict";

  const input = document.getElementById("siteSearch");
  const list = document.getElementById("postList");
  if (!input || !list) return;

  const index = Array.isArray(window.BLOG_SEARCH_INDEX)
    ? window.BLOG_SEARCH_INDEX
    : [];
  const bySlug = new Map(index.map((post) => [post.slug, post]));

  const items = [...list.querySelectorAll("li")].map((li) => {
    const card = li.querySelector(".post-card");
    const slug = li.dataset.slug || "";
    return {
      li,
      entry: bySlug.get(slug) || {
        title: card?.querySelector("h3")?.textContent || "",
        summary: card?.querySelector("p")?.textContent || "",
        category: li.dataset.category || "",
        text: card?.textContent || "",
      },
    };
  });

  const countEl = document.getElementById("postCount");
  const meta = document.getElementById("siteSearchMeta");
  const empty = document.getElementById("searchEmpty");
  const clear = document.getElementById("siteSearchClear");
  const categoriesEl = document.getElementById("siteCategories");

  const state = { query: "", category: "" };

  const counts = new Map();
  for (const { entry } of items) {
    if (!entry.category) continue;
    counts.set(entry.category, (counts.get(entry.category) || 0) + 1);
  }
  const categories = [...counts.entries()].sort(
    (a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "zh-CN"),
  );

  function apply() {
    const terms = state.query
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);
    let visible = 0;

    for (const { li, entry } of items) {
      const haystack = [
        entry.title,
        entry.summary,
        entry.category,
        entry.text,
      ]
        .join("\n")
        .toLowerCase();
      const matchesQuery = terms.every((term) => haystack.includes(term));
      const matchesCategory =
        !state.category || entry.category === state.category;
      const show = matchesQuery && matchesCategory;
      li.hidden = !show;
      if (show) visible += 1;
    }

    const filtering = Boolean(state.query || state.category);
    if (countEl) {
      countEl.textContent = filtering
        ? `找到 ${visible} 篇`
        : `共 ${items.length} 篇`;
    }
    if (meta) {
      meta.textContent = filtering
        ? `找到 ${visible} 篇文章`
        : `共 ${items.length} 篇文章，支持标题、正文和分类搜索`;
    }
    if (empty) empty.hidden = visible !== 0;
    if (clear) clear.hidden = state.query.length === 0;

    if (categoriesEl) {
      for (const chip of categoriesEl.querySelectorAll(".site-category")) {
        const active = (chip.dataset.category || "") === state.category;
        chip.classList.toggle("active", active);
        chip.setAttribute("aria-pressed", String(active));
      }
    }
  }

  function makeChip(name, count) {
    const button = document.createElement("button");
    button.type = "button";
    button.className =
      "site-category" + (state.category === name ? " active" : "");
    button.dataset.category = name;
    button.setAttribute("aria-pressed", String(state.category === name));
    button.append(document.createTextNode(name || "全部"));
    if (count !== null) {
      const countEl = document.createElement("span");
      countEl.className = "count";
      countEl.textContent = String(count);
      button.append(countEl);
    }
    button.addEventListener("click", () => {
      state.category = name;
      apply();
    });
    return button;
  }

  if (categoriesEl) {
    categoriesEl.append(makeChip("", items.length));
    for (const [name, count] of categories) {
      categoriesEl.append(makeChip(name, count));
    }
  }

  input.addEventListener("input", () => {
    state.query = input.value.trim();
    apply();
  });

  input.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      input.value = "";
      state.query = "";
      apply();
    }
  });

  if (clear) {
    clear.addEventListener("click", () => {
      input.value = "";
      state.query = "";
      apply();
      input.focus();
    });
  }

  apply();
})();
