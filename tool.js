// Page dédiée d'un outil : /tools/<id> (réécrit vers tool.html par vercel.json).
// En local, tool.html?id=<id> fonctionne aussi.
(function () {
  const data = window.MAIIRE;
  const { el, toolUrl, tag, downloadButton, linkList, list, inline, TYPE_LABEL } = window.UI;
  const root = document.getElementById("page");

  const params = new URLSearchParams(location.search);
  const match = location.pathname.match(/^\/(?:tools|outils)\/([^/]+)\/?$/);
  const id = params.get("id") || (match && decodeURIComponent(match[1]));
  window.UI.setYear();

  // Les devices Max for Live sont lus dans leur README sur GitHub : la page attend la liste
  const loading = el("p", "product__loading muted", "Loading…");
  root.append(loading);
  window.UI.loadTools().then((tools) => { loading.remove(); render(tools); });

  function render(tools) {
    const t = tools.find((x) => x.id === id);

    if (!t) {
      document.title = "Tool not found — MAIIRE";
      const s = el("section", "product__hero");
      s.append(el("h1", "product__title", "Tool not found"));
      s.append(el("p", "product__tagline", "This page does not exist."));
      const back = el("a", "btn btn--primary", "See all tools");
      back.href = "/#tools";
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
    crumb.setAttribute("aria-label", "Breadcrumb");
    const crumbLink = el("a", null, "Tools");
    crumbLink.href = "/#tools";
    crumb.append(crumbLink, el("span", null, " / "), el("span", null, t.name));
    hero.append(crumb);

    const meta = el("div", "product__meta");
    meta.append(tag(t));
    const versionEl = el("span", "tool__version", t.version ? "v" + t.version : "");
    versionEl.hidden = !t.version;
    meta.append(versionEl);
    hero.append(meta);

    hero.append(el("h1", "product__title", t.name));
    hero.append(el("p", "product__tagline", t.tagline));
    if (t.description) {
      const d = el("p", "product__desc");
      d.append(inline(t.description));
      hero.append(d);
    }

    const actions = el("div", "product__actions");
    actions.append(downloadButton(t), ...linkList(t));
    hero.append(actions);

    const reqs = window.UI.requirementTags(t);
    if (reqs) {
      const req = el("div", "product__req");
      req.append(el("strong", null, "Requires"), reqs);
      hero.append(req);
    }
    root.append(hero);

    // Fonctionnalités
    if (t.features && t.features.length) {
      const s = el("section", "section");
      s.append(el("h2", null, "At a glance"));
      s.append(list(t.features, "product__features"));
      root.append(s);
    }

    // Détails
    if (t.details && t.details.length) {
      const s = el("section", "section");
      s.id = "how-it-works";
      s.append(el("h2", null, "How it works"));
      const grid = el("div", "product__grid");
      t.details.forEach((d) => {
        const card = el("article", "panel");
        card.append(el("h3", null, d.title));
        if (d.items) card.append(list(d.items));
        if (d.text) { const p = el("p"); p.append(inline(d.text)); card.append(p); }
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

    // Changelog : chargé à part, la page s'affiche sans l'attendre
    if (t.changelog) {
      const s = el("section", "section changelog");
      s.id = "changelog";
      s.append(el("h2", null, "Changelog"));
      const body = el("div", "changelog__list");
      body.append(el("p", "muted", "Loading…"));
      s.append(body);
      root.append(s);
      loadChangelog(t.changelog, body, versionEl);
    }

    // Téléchargement (rappel en bas de page)
    const cta = el("section", "section section--contact");
    cta.append(el("h2", null, t.download ? "Download " + t.name : t.name + " is coming soon"));
    const needed = window.UI.requirements(t).filter((r) => !r.optional).map((r) => r.text).join(" · ");
    if (needed) { const p = el("p"); p.append(inline(needed)); cta.append(p); }
    const ctaBtn = downloadButton(t);
    ctaBtn.classList.add("cta-btn");
    cta.append(ctaBtn);
    root.append(cta);

    // Autres outils
    const others = tools.filter((x) => x.id !== t.id);
    if (others.length) {
      const s = el("section", "section");
      s.append(el("h2", null, "Other tools"));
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

    // La page vient d'être construite : suivre l'ancre de l'adresse (ex. /tools/lc3-mapper#changelog)
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView();
    }
  }

  function loadChangelog(url, body, versionEl) {
    const SHOWN = 3;
    window.UI.releases(url)
      .then((releases) => {
        body.textContent = "";
        if (!Array.isArray(releases) || !releases.length) throw new Error("empty");
        // La version affichée en haut suit la dernière du changelog
        versionEl.textContent = "v" + releases[0].version;
        versionEl.hidden = false;
        releases.forEach((r, i) => {
          const item = el("article", "release");
          if (i >= SHOWN) item.hidden = true;
          const head = el("header", "release__head");
          head.append(el("span", "release__version", r.version));
          if (r.date) {
            const time = el("time", "release__date", window.UI.formatDate(r.date));
            time.dateTime = r.date;
            head.append(time);
          }
          if (i === 0) head.append(el("span", "release__latest", "Latest"));
          item.append(head);
          if (r.summary) {
            const p = el("p", "release__summary");
            p.append(inline(r.summary));
            item.append(p);
          }
          (r.sections || []).forEach((sec) => {
            if (sec.kind) item.append(el("h4", "release__kind release__kind--" + sec.kind.toLowerCase(), sec.kind));
            const ul = el("ul", "release__entries");
            sec.entries.forEach((e) => { const li = el("li"); li.append(inline(e)); ul.append(li); });
            item.append(ul);
          });
          body.append(item);
        });
        if (releases.length > SHOWN) {
          const more = el("button", "btn btn--ghost changelog__more", "Show all " + releases.length + " versions");
          more.type = "button";
          more.addEventListener("click", () => {
            body.querySelectorAll(".release[hidden]").forEach((x) => { x.hidden = false; });
            more.remove();
          });
          body.append(more);
        }
      })
      .catch(() => {
        body.textContent = "";
        body.append(el("p", "muted", "The changelog could not be loaded."));
      });
  }

})();
