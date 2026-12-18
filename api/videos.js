// GET /api/videos : les dernières vidéos de la chaîne YouTube, en JSON
// [{ id, title, published }], la plus récente en premier.
//
// Le navigateur ne peut pas lire le flux de YouTube lui-même (pas de CORS) : cette
// fonction Vercel le lit à sa place. Playlist « UULF » + id de la chaîne = les vidéos
// seulement, sans les Shorts ni les lives. Le CDN de Vercel garde la réponse 30 min.
const CHANNEL_ID = "UCkCyR1R_wCK09uVF4I0Q1sQ"; // @Maiire-Music
const FEED = "https://www.youtube.com/feeds/videos.xml?playlist_id=UULF" + CHANNEL_ID.slice(2);

const decode = (s) =>
  s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

// « MAIIRE | Lichen » → « Lichen »
const cleanTitle = (t) => decode(t).replace(/^\s*MAIIRE\s*[|:–—-]\s*/i, "").trim();

const parse = (xml) =>
  (xml.match(/<entry>[\s\S]*?<\/entry>/g) || [])
    .map((e) => ({
      id: (e.match(/<yt:videoId>([^<]+)<\/yt:videoId>/) || [])[1],
      title: cleanTitle((e.match(/<title>([^<]*)<\/title>/) || [, ""])[1]),
      published: (e.match(/<published>([^<]+)<\/published>/) || [])[1] || null,
    }))
    .filter((v) => v.id && /^[\w-]{11}$/.test(v.id));

module.exports = async (req, res) => {
  try {
    const r = await fetch(FEED, { signal: AbortSignal.timeout(8000) });
    if (!r.ok) throw new Error("YouTube " + r.status);
    const videos = parse(await r.text());
    if (!videos.length) throw new Error("no videos");
    res.setHeader("Cache-Control", "public, s-maxage=1800, stale-while-revalidate=86400");
    res.status(200).json(videos);
  } catch (e) {
    res.setHeader("Cache-Control", "no-store");
    res.status(502).json({ error: String(e.message || e) });
  }
};

module.exports.parse = parse;
