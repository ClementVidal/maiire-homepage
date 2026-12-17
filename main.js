(function () {
  const data = window.MAIIRE;
  const { el, external, toolUrl, tag, downloadButton } = window.UI;

  // Outils : une carte résumée par outil, qui mène à sa page
  const toolsRoot = document.getElementById("tool-list");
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
    const more = el("a", "btn btn--ghost", "View page →");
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

  // Musique : vidéos (la vignette se change en lecteur au clic, rien n'est
  // chargé depuis YouTube avant)
  const videosRoot = document.getElementById("videos");
  (data.videos || []).forEach((v) => {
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
  });

  const musicRoot = document.getElementById("music-links");
  data.music.forEach((m) => {
    const a = external(el("a", "music__link", m.label + " ↗"));
    a.href = m.url;
    musicRoot.append(a);
  });

  // Contact
  const contact = document.getElementById("contact-link");
  if (data.contactEmail) contact.href = "mailto:" + data.contactEmail;
  else contact.hidden = true;

  window.UI.setYear();
})();
