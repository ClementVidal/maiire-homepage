(function () {
  const data = window.MAIIRE;
  const TYPE_LABEL = { app: "Application", m4l: "Max for Live" };

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  // Outils
  const toolsRoot = document.getElementById("tools");
  data.tools.forEach((t) => {
    const card = el("article", "tool");
    card.id = t.id;
    card.dataset.type = t.type;

    const top = el("div", "tool__top");
    top.append(el("span", "tag tag--" + t.type, TYPE_LABEL[t.type] || t.type));
    if (t.version) top.append(el("span", "tool__version", "v" + t.version));
    card.append(top);

    card.append(el("h3", "tool__name", t.name));
    card.append(el("p", "tool__tagline", t.tagline));
    if (t.description) card.append(el("p", "tool__desc", t.description));

    if (t.features && t.features.length) {
      const ul = el("ul", "tool__features");
      t.features.forEach((f) => ul.append(el("li", null, f)));
      card.append(ul);
    }

    if (t.details && t.details.length) {
      const det = el("details", "tool__details");
      det.append(el("summary", null, "En savoir plus"));
      t.details.forEach((d) => {
        det.append(el("h4", null, d.title));
        const ul = el("ul");
        d.items.forEach((i) => ul.append(el("li", null, i)));
        det.append(ul);
      });
      card.append(det);
    }

    if (t.requires) card.append(el("p", "tool__req", t.requires));

    if (t.note) {
      const note = el("div", "tool__note");
      note.innerHTML = t.note;
      card.append(note);
    }

    const actions = el("div", "tool__actions");
    if (t.download) {
      const a = el("a", "btn btn--primary", "Télécharger");
      a.href = t.download;
      if (/^https?:/.test(t.download)) { a.target = "_blank"; a.rel = "noopener"; }
      else a.setAttribute("download", "");
      actions.append(a);
    } else {
      actions.append(el("span", "btn btn--disabled", "Bientôt disponible"));
    }
    (t.links || []).forEach((l) => {
      const a = el("a", "link", l.label + " ↗");
      a.href = l.url; a.target = "_blank"; a.rel = "noopener";
      actions.append(a);
    });
    card.append(actions);

    toolsRoot.append(card);
  });

  // Filtres
  const filters = document.querySelectorAll(".filter");
  filters.forEach((b) =>
    b.addEventListener("click", () => {
      filters.forEach((x) => {
        x.classList.toggle("is-active", x === b);
        x.setAttribute("aria-selected", x === b);
      });
      const f = b.dataset.filter;
      toolsRoot.querySelectorAll(".tool").forEach((c) => {
        c.hidden = f !== "all" && c.dataset.type !== f;
      });
    })
  );

  // Musique
  const musicRoot = document.getElementById("music-links");
  if (data.music.length) {
    data.music.forEach((m) => {
      const a = el("a", "music__link", m.label);
      a.href = m.url; a.target = "_blank"; a.rel = "noopener";
      musicRoot.append(a);
    });
  } else {
    musicRoot.append(el("p", "muted", "Les premières sorties arrivent bientôt."));
  }

  // Contact
  const contact = document.getElementById("contact-link");
  if (data.contactEmail) contact.href = "mailto:" + data.contactEmail;
  else contact.hidden = true;

  document.getElementById("year").textContent = new Date().getFullYear();
})();
