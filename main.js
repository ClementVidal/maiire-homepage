(function () {
  const data = window.MAIIRE;
  const { el, external, toolUrl, tag, downloadButton } = window.UI;

  // Outils : une carte résumée par outil, qui mène à sa page
  const toolsRoot = document.getElementById("tools");
  data.tools.forEach((t) => {
    const card = el("article", "tool");
    card.id = t.id;
    card.dataset.type = t.type;

    const top = el("div", "tool__top");
    top.append(tag(t));
    if (t.version) top.append(el("span", "tool__version", "v" + t.version));
    card.append(top);

    const name = el("h3", "tool__name");
    const nameLink = el("a", "tool__name-link", t.name);
    nameLink.href = toolUrl(t);
    name.append(nameLink);
    card.append(name);

    card.append(el("p", "tool__tagline", t.tagline));
    if (t.requires) card.append(el("p", "tool__req", t.requires));

    const actions = el("div", "tool__actions");
    const more = el("a", "btn btn--ghost", "Voir la page →");
    more.href = toolUrl(t);
    actions.append(downloadButton(t), more);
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
      const a = external(el("a", "music__link", m.label));
      a.href = m.url;
      musicRoot.append(a);
    });
  } else {
    musicRoot.append(el("p", "muted", "Les premières sorties arrivent bientôt."));
  }

  // Contact
  const contact = document.getElementById("contact-link");
  if (data.contactEmail) contact.href = "mailto:" + data.contactEmail;
  else contact.hidden = true;

  window.UI.setYear();
})();
