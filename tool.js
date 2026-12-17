// Page dédiée d'un outil : /outils/<id> (réécrit vers tool.html par vercel.json).
// En local, tool.html?id=<id> fonctionne aussi.
(function () {
  const data = window.MAIIRE;
  const { el, toolUrl, tag, downloadButton, linkList, list, TYPE_LABEL } = window.UI;
  const root = document.getElementById("page");

  const params = new URLSearchParams(location.search);
  const match = location.pathname.match(/^\/outils\/([^/]+)\/?$/);
  const id = params.get("id") || (match && decodeURIComponent(match[1]));
  const t = data.tools.find((x) => x.id === id);

  window.UI.setYear();

  if (!t) {
    document.title = "Outil introuvable — MAIIRE";
    const s = el("section", "product__hero");
    s.append(el("h1", "product__title", "Outil introuvable"));
    s.append(el("p", "product__tagline", "Cette page n'existe pas ou plus."));
    const back = el("a", "btn btn--primary", "Voir tous les outils");
    back.href = "/#outils";
    s.append(back);
    root.append(s);
    return;
  }

  document.title = t.name + " — MAIIRE";
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.content = t.tagline;

  // En-tête
  const hero = el("section", "product__hero");
  hero.append(el("div", "hero__glow"));

  const crumb = el("nav", "crumb");
  crumb.setAttribute("aria-label", "Fil d'Ariane");
  const crumbLink = el("a", null, "Outils");
  crumbLink.href = "/#outils";
  crumb.append(crumbLink, el("span", null, " / "), el("span", null, t.name));
  hero.append(crumb);

  const meta = el("div", "product__meta");
  meta.append(tag(t));
  if (t.version) meta.append(el("span", "tool__version", "v" + t.version));
  hero.append(meta);

  hero.append(el("h1", "product__title", t.name));
  hero.append(el("p", "product__tagline", t.tagline));
  if (t.description) hero.append(el("p", "product__desc", t.description));

  const actions = el("div", "product__actions");
  actions.append(downloadButton(t), ...linkList(t));
  hero.append(actions);

  if (t.requires) {
    const req = el("p", "product__req");
    req.append(el("strong", null, "Requis · "), document.createTextNode(t.requires));
    hero.append(req);
  }
  root.append(hero);

  // Fonctionnalités
  if (t.features && t.features.length) {
    const s = el("section", "section");
    s.append(el("h2", null, "En bref"));
    s.append(list(t.features, "product__features"));
    root.append(s);
  }

  // Détails
  if (t.details && t.details.length) {
    const s = el("section", "section");
    s.append(el("h2", null, "En détail"));
    const grid = el("div", "product__grid");
    t.details.forEach((d) => {
      const card = el("article", "panel");
      card.append(el("h3", null, d.title));
      card.append(list(d.items));
      grid.append(card);
    });
    s.append(grid);
    root.append(s);
  }

  // Installation
  if (t.note) {
    const s = el("section", "section");
    s.append(el("h2", null, "Installation"));
    const note = el("div", "tool__note");
    note.innerHTML = t.note;
    s.append(note);
    root.append(s);
  }

  // Téléchargement (rappel en bas de page)
  const cta = el("section", "section section--contact");
  cta.append(el("h2", null, t.download ? "Télécharger " + t.name : t.name + " arrive bientôt"));
  if (t.requires) cta.append(el("p", null, t.requires));
  const ctaBtn = downloadButton(t);
  ctaBtn.classList.add("cta-btn");
  cta.append(ctaBtn);
  root.append(cta);

  // Autres outils
  const others = data.tools.filter((x) => x.id !== t.id);
  if (others.length) {
    const s = el("section", "section");
    s.append(el("h2", null, "Autres outils"));
    const grid = el("div", "product__others");
    others.forEach((o) => {
      const a = el("a", "other");
      a.href = toolUrl(o);
      a.append(el("span", "other__type", TYPE_LABEL[o.type] || o.type));
      a.append(el("strong", null, o.name));
      a.append(el("span", "other__tagline", o.tagline));
      grid.append(a);
    });
    s.append(grid);
    root.append(s);
  }
})();
