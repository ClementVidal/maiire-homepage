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

  // ---- Devices Max for Live : tout vient de leur README.md sur GitHub ----
  // Sections fixes (vérifiées par la CI du dépôt) : # Nom, ## Summary, ## Description,
  // ## Details (des ### de 2-4 lignes), ## Requirements, ## Links. Même lecture que
  // .github/scripts/device_readme.py dans max-for-live-devices.
  const M4L_REPO = "ClementVidal/max-for-live-devices";
  const M4L_RAW = "https://raw.githubusercontent.com/" + M4L_REPO + "/main/";
  const M4L_BLOB = "https://github.com/" + M4L_REPO + "/blob/main/";

  const joinLines = (lines) => lines.map((l) => l.trim()).filter(Boolean).join(" ");
  const bulletItems = (lines) => {
    const items = [];
    lines.forEach((l) => {
      if (l.startsWith("- ")) items.push(l.slice(2).trim());
      else if (/^\s+\S/.test(l) && items.length) items[items.length - 1] += " " + l.trim();
    });
    return items;
  };
  const splitOn = (lines, marker) => {
    const out = [];
    lines.forEach((l) => {
      if (l.startsWith(marker)) out.push({ title: l.slice(marker.length).trim(), lines: [] });
      else if (out.length) out[out.length - 1].lines.push(l);
    });
    return out;
  };

  // README d'un device → un outil au format de data.js
  const parseDeviceReadme = (md, folder) => {
    const lines = md.replace(/\r/g, "").split("\n");
    while (lines.length && !lines[0].trim()) lines.shift();
    if (!lines.length || !lines[0].startsWith("# ")) throw new Error(folder + ": no title");
    const sec = {};
    splitOn(lines.slice(1), "## ").forEach((x) => { sec[x.title] = x.lines; });
    ["Summary", "Description", "Details", "Requirements", "Links"].forEach((k) => {
      if (!sec[k]) throw new Error(folder + ": no ## " + k);
    });
    const abs = (url) => (/^https?:\/\//.test(url) ? url : M4L_BLOB + folder + "/" + url.replace(/^\.\//, ""));
    const links = bulletItems(sec.Links).map((item) => {
      const i = item.indexOf(":");
      const rest = item.slice(i + 1).trim();
      const m = rest.match(/^<([^>]+)>$/) || rest.match(/^\[[^\]]*\]\(([^)]+)\)$/);
      return { label: item.slice(0, i).trim(), url: m ? m[1] : rest };
    });
    const isLabel = (l, name) => l.label.toLowerCase().startsWith(name);
    const download = links.find((l) => isLabel(l, "download"));
    const changelog = links.find((l) => isLabel(l, "changelog"));
    return {
      id: folder,
      type: "m4l",
      name: lines[0].slice(2).trim(),
      tagline: joinLines(sec.Summary),
      description: joinLines(sec.Description),
      details: splitOn(sec.Details, "### ").map((d) => ({ title: d.title, text: joinLines(d.lines) })),
      requirements: bulletItems(sec.Requirements).map((r) => {
        const optional = /^optional:/i.test(r);
        return { text: optional ? r.replace(/^optional:\s*/i, "") : r, optional };
      }),
      download: download ? abs(download.url) : null,
      // Le changelog est lu par le site : son adresse brute, pas la page GitHub
      changelog: changelog ? (/^https?:/.test(changelog.url) ? changelog.url : M4L_RAW + folder + "/" + changelog.url) : null,
      links: links
        .filter((l) => !isLabel(l, "download") && !isLabel(l, "changelog"))
        .map((l) => ({ label: l.label, url: abs(l.url) }))
        .concat([{ label: "All releases", url: "https://github.com/" + M4L_REPO + "/releases?q=" + encodeURIComponent(folder) }]),
    };
  };

  // Tous les outils : ceux de data.js, puis les devices (un README par dossier de data.devices).
  // Un README qui ne se charge pas n'empêche pas les autres.
  let toolsPromise = null;
  const loadTools = () => {
    if (!toolsPromise) {
      const data = window.MAIIRE;
      const devices = (data.devices || []).map((folder) =>
        fetch(M4L_RAW + folder + "/README.md", { cache: "no-cache", signal: AbortSignal.timeout(8000) })
          .then((r) => (r.ok ? r.text() : Promise.reject(r.status)))
          .then((md) => parseDeviceReadme(md, folder))
          .catch(() => null)
      );
      toolsPromise = Promise.all(devices).then((list) => (data.tools || []).concat(list.filter(Boolean)));
    }
    return toolsPromise;
  };

  // Prérequis : [{ text, optional }] (devices) ou texte « a · b » (data.js)
  const requirements = (t) =>
    Array.isArray(t.requirements) ? t.requirements
      : t.requires ? t.requires.split(" · ").map((x) => ({ text: x, optional: false })) : [];

  const requirementTags = (t) => {
    const reqs = requirements(t);
    if (!reqs.length) return null;
    const ul = el("ul", "reqs");
    ul.setAttribute("aria-label", "Requirements");
    reqs.forEach((r) => {
      const li = el("li", "req" + (r.optional ? " req--optional" : ""));
      if (r.optional) li.append(el("span", "req__opt", "Optional"));
      const txt = el("span", "req__text");
      txt.append(inline(r.text));
      li.append(txt);
      ul.append(li);
    });
    return ul;
  };

  const setYear = () => {
    const y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
  };

  return { TYPE_LABEL, el, external, toolUrl, tag, downloadButton, linkList, list, inline, releases, formatDate, loadTools, parseDeviceReadme, requirements, requirementTags, setYear };
})();
