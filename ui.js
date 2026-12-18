// Fonctions partagées entre l'accueil (main.js) et les pages outil (tool.js).
window.UI = (function () {
  const TYPE_LABEL = { app: "App", m4l: "Max for Live" };

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  const external = (a) => { a.target = "_blank"; a.rel = "noopener"; return a; };

  const toolUrl = (t) => "/tools/" + t.id;

  const tag = (t) => el("span", "tag tag--" + t.type, TYPE_LABEL[t.type] || t.type);

  const downloadButton = (t) => {
    if (!t.download) return el("span", "btn btn--disabled", "Coming soon");
    const a = el("a", "btn btn--primary", "Download");
    // Un chemin local (« downloads/x.zip ») est résolu depuis la racine du site,
    // pour fonctionner aussi depuis les pages /outils/<id>.
    a.href = /^(https?:|\/)/.test(t.download) ? t.download : "/" + t.download;
    if (/^https?:/.test(t.download)) external(a);
    else a.setAttribute("download", "");
    return a;
  };

  const linkList = (t) =>
    (t.links || []).map((l) => {
      const a = external(el("a", "link", l.label + " ↗"));
      a.href = l.url;
      return a;
    });

  const list = (items, cls) => {
    const ul = el("ul", cls);
    items.forEach((i) => ul.append(el("li", null, i)));
    return ul;
  };

  // Markdown minimal des changelogs : `code`, **gras**, [lien](https://…).
  // Construit des nœuds DOM (pas d'innerHTML) : le texte vient d'un autre site.
  const inline = (text) => {
    const frag = document.createDocumentFragment();
    const re = /`([^`]+)`|\*\*([^*]+)\*\*|\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;
    let last = 0, m;
    while ((m = re.exec(text))) {
      if (m.index > last) frag.append(text.slice(last, m.index));
      if (m[1] !== undefined) frag.append(el("code", null, m[1]));
      else if (m[2] !== undefined) frag.append(el("strong", null, m[2]));
      else { const a = external(el("a", null, m[3])); a.href = m[4]; frag.append(a); }
      last = m.index + m[0].length;
    }
    if (last < text.length) frag.append(text.slice(last));
    return frag;
  };

  // CHANGELOG.md des devices Max for Live : une version par ligne `- **2.2** (date): résumé`,
  // le résumé continue sur les lignes indentées de 2 espaces, les détails en sous-liste
  // `  - ...` (suite indentée de 4 espaces). Rendu au même format que changelog.json.
  const parseMarkdownChangelog = (text) => {
    const releases = [];
    let rel = null;
    let entry = null;
    text.split(/\r?\n/).forEach((line) => {
      const head = line.match(/^- \*\*([^*]+)\*\*(?:\s*\(([^)]*)\))?\s*:?\s*(.*)$/);
      if (head) {
        rel = { version: head[1].trim(), date: head[2] || "", summary: head[3].trim(), sections: [] };
        releases.push(rel);
        entry = null;
        return;
      }
      if (!rel) return;
      if (!line.trim()) return;
      if (!/^\s/.test(line)) { rel = null; return; }
      const sub = line.match(/^ {2}- (.*)$/);
      if (sub) {
        if (!rel.sections.length) rel.sections.push({ entries: [] });
        entry = rel.sections[0].entries.push(sub[1].trim()) - 1;
      } else if (entry !== null && /^ {4}/.test(line)) {
        const list = rel.sections[0].entries;
        list[entry] += " " + line.trim();
      } else {
        rel.summary = (rel.summary + " " + line.trim()).trim();
      }
    });
    return releases;
  };

  const formatDate = (iso) => {
    const d = new Date(iso + "T12:00:00");
    return isNaN(d) ? iso : d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  };

  // Versions d'un outil, lues en direct (changelog.json ou CHANGELOG.md, voir data.js),
  // la plus récente en premier. Une seule requête par URL et par page.
  const cache = {};
  const releases = (url) => {
    if (!cache[url]) {
      cache[url] = fetch(url, { cache: "no-cache" })
        .then((r) => {
          if (!r.ok) throw new Error(r.status);
          return /\.md(\?|$)/.test(url) ? r.text().then(parseMarkdownChangelog) : r.json();
        })
        .then((list) => {
          if (!Array.isArray(list) || !list.length) throw new Error("empty");
          return list;
        });
    }
    return cache[url];
  };

  const setYear = () => {
    const y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
  };

  return { TYPE_LABEL, el, external, toolUrl, tag, downloadButton, linkList, list, inline, releases, formatDate, setYear };
})();
