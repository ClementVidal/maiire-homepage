(function () {
  const data = window.MAIIRE;
  const { el, external, toolUrl, tag, downloadButton } = window.UI;

  // Outils : une carte résumée par outil, qui mène à sa page
  // (les devices Max for Live sont lus dans leur README sur GitHub : voir UI.loadTools)
  const toolsRoot = document.getElementById("tool-list");
  window.UI.loadTools().then((tools) => tools.forEach(addTool));

  function addTool(t) {
    const card = el("article", "tool");
    card.id = t.id;
    card.dataset.type = t.type;

    const top = el("div", "tool__top");
    top.append(tag(t));
    const version = el("span", "tool__version", t.version ? "v" + t.version : "");
    version.hidden = !t.version;
    top.append(version);
    card.append(top);

    const name = el("h3", "tool__name");
    const nameLink = el("a", "tool__name-link", t.name);
    nameLink.href = toolUrl(t);
    name.append(nameLink);
    card.append(name);

    card.append(el("p", "tool__tagline", t.tagline));
    if (t.description) {
      const d = el("p", "tool__desc");
      d.append(window.UI.inline(t.description));
      card.append(d);
    }

    // Dernière version, lue en direct dans le changelog : rien à mettre à jour à chaque release
    if (t.changelog) {
      const latest = el("a", "tool__latest");
      latest.href = toolUrl(t) + "#changelog";
      latest.hidden = true;
      card.append(latest);
      window.UI.releases(t.changelog).then((list) => {
        const r = list[0];
        version.textContent = "v" + r.version;
        version.hidden = false;
        const head = el("span", "tool__latest-head", "New in ");
        head.append(el("span", "tool__latest-v", "v" + r.version));
        if (r.date) head.append(el("span", "tool__latest-date", " · " + window.UI.formatDate(r.date)));
        latest.append(head);
        if (r.summary) {
          const p = el("span", "tool__latest-text");
          p.append(window.UI.inline(r.summary.charAt(0).toUpperCase() + r.summary.slice(1)));
          latest.append(p);
        }
        latest.append(el("span", "tool__latest-more", "Release notes →"));
        latest.hidden = false;
      }).catch(() => {});
    }
    const reqs = window.UI.requirementTags(t);
    if (reqs) card.append(reqs);

    const actions = el("div", "tool__actions");
    const more = el("a", "btn btn--ghost", "View page →");
    more.href = toolUrl(t);
    actions.append(downloadButton(t), more);
    card.append(actions);

    toolsRoot.append(card);
    // Un filtre déjà choisi s'applique aussi aux cartes arrivées après
    const active = document.querySelector(".filter.is-active");
    if (active && active.dataset.filter !== "all") card.hidden = t.type !== active.dataset.filter;
  }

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

  // Musique : vidéos (la vignette se change en lecteur au clic, rien n'est
  // chargé depuis YouTube avant)
  // La liste vient en direct de la chaîne (/api/videos, voir api/videos.js) : une vidéo
  // publiée apparaît toute seule. data.videos ne sert que si YouTube ne répond pas.
  const videosRoot = document.getElementById("videos");
  const shown = data.videosShown || 4;
  fetch("/api/videos", { signal: AbortSignal.timeout(5000) })
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((list) => (Array.isArray(list) && list.length ? list : Promise.reject("empty")))
    .catch(() => data.videos || [])
    .then((list) => list.slice(0, shown).forEach(addVideo));

  function addVideo(v) {
    const b = el("button", "video");
    b.type = "button";
    b.setAttribute("aria-label", "Play “" + v.title + "”");
    const img = el("img");
    // hq720 = 1280×720 sans bandes noires (hqdefault était flou et en 4:3)
    const thumb = "https://i.ytimg.com/vi/" + v.id + "/";
    img.src = thumb + "hq720.jpg";
    img.srcset = thumb + "mqdefault.jpg 320w, " + thumb + "hq720.jpg 1280w";
    img.sizes = "(min-width: 1100px) 300px, (min-width: 560px) 45vw, 90vw";
    img.alt = ""; img.loading = "lazy";
    // Une vidéo sans version HD n'a pas de hq720 : repli sur hqdefault
    img.addEventListener("error", () => { img.removeAttribute("srcset"); img.src = thumb + "hqdefault.jpg"; }, { once: true });
    b.append(img, el("span", "video__play"), el("span", "video__title", v.title));
    b.addEventListener("click", () => {
      const f = el("iframe", "video__frame");
      f.src = "https://www.youtube-nocookie.com/embed/" + v.id + "?autoplay=1&rel=0";
      f.title = v.title;
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      f.allowFullscreen = true;
      const wrap = el("div", "video video--playing");
      wrap.append(f);
      b.replaceWith(wrap);
    });
    videosRoot.append(b);
  }

  // Réseaux : une rangée d'icônes discrètes dans le hero (nom en infobulle)
  const socialRoot = document.getElementById("social-links");
  const SVG = "http://www.w3.org/2000/svg";
  data.music.forEach((m) => {
    const a = external(el("a", "social__link"));
    a.href = m.url;
    a.title = m.label;
    a.setAttribute("aria-label", m.label + (m.handle ? " — " + m.handle : ""));
    const def = (window.ICONS || {})[m.icon];
    if (def) {
      const svg = document.createElementNS(SVG, "svg");
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.setAttribute("aria-hidden", "true");
      const path = document.createElementNS(SVG, "path");
      path.setAttribute("d", def.path);
      if (def.evenodd) path.setAttribute("fill-rule", "evenodd");
      svg.append(path);
      a.append(svg);
      a.style.setProperty("--brand", def.color);
    } else {
      a.textContent = m.label.charAt(0);
    }
    socialRoot.append(a);
  });

  // Contact
  const contact = document.getElementById("contact-link");
  if (data.contactEmail) contact.href = "mailto:" + data.contactEmail;
  else contact.hidden = true;

  window.UI.setYear();
})();
