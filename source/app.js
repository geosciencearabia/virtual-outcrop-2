"use strict";

/* ==========================================================================
   1. Sample data, all of it from the approved images
   ========================================================================== */
const ADMIN = "System Admin";
const AUTHOR = "Abdullah Alqubalee";

// Marker positions are shares of the picture's width and height.
// "wide" belongs to the desktop picture, "tall" to the phone picture.
// "record" is the record of the Field Library at that point: its known place matches the point's latitude and longitude.
const MAP = {
  label: "Satellite map of Arabia with the locations",
  scale: { wide: ["200 km", 0.0527], tall: ["500 km", 0.3140] },
  markers: {
    wide: [
      { x: .39070, y: .36721, record: "dadan-alula" }, { x: .54183, y: .37274, record: "antra-rock" }, { x: .51314, y: .44315 }, { x: .33508, y: .46449, record: "daedalus-reef" },
      { x: .61673, y: .48824, record: "qiddiya-descent" }, { x: .47631, y: .57967, record: "wabah-crater" }, { x: .62510, y: .62025, record: "umm-jabal-lake" },
      { x: .71645, y: .38660, private: true, record: "kfupm-jabal", to: "#/map/reference-location", name: "Reference location" }, { x: .69939, y: .39112, private: true },
      { x: .70000, y: .43170, private: true, to: "#/map/al-ahsa-saudi-arabia", name: "Al Ahsa, Saudi Arabia" },
      { x: .70299, y: .43481, private: true, to: "#/map/al-ahsa-saudi-arabia", name: "Al Ahsa, Saudi Arabia" },
    ],
    tall: [
      { x: .12286, y: .37216, record: "dadan-alula" }, { x: .48397, y: .37779, record: "antra-rock" }, { x: .41667, y: .43547 }, { x: .66346, y: .47206, record: "qiddiya-descent" },
      { x: .32692, y: .54593, record: "wabah-crater" }, { x: .68376, y: .57899, record: "umm-jabal-lake" }, { x: .27350, y: .93231 }, { x: -.00427, y: .45166, record: "daedalus-reef" },
      { x: .90278, y: .38905, private: true, record: "kfupm-jabal", to: "#/map/reference-location", name: "Reference location" },
    ],
  },
  places: {                                    // name, place, Arabic name; the phone map has its names on top; the wide map has them in the picture
    city: [["`Ar`ar", .31944, .16533, "عرعر"], ["Nasiriyah", .65278, .16251, "الناصرية"], ["Tabuk", .03632, .28917, "تبوك"], ["Medina", .22970, .47419, "المدينة المنورة"], ["Jeddah", .20085, .60925, "جدة"], ["Al Bahah", .35043, .67749, "الباحة"], ["Abha", .41453, .75697, "أبها"], ["Hodeidah", .44338, .90611, "الحديدة"]],
    country: [["Kuwait", .73397, .24907, "الكويت"], ["Saudi Arabia", .40598, .33068, "السعودية"], ["Yemen", .75962, .84000, "اليمن"], ["Qatar", .93376, .43688, "قطر"]],
  },
};

const LOCATIONS = {
  "reference-location": {
    name: "Reference location", region: "Eastern Province, Saudi Arabia", picture: "reference-map",
    markers: [{ x: .55120, y: .90707, private: true }],
    stops: [{ name: "CPG Bridge", by: ADMIN, date: "Dec 25, 2026", to: "#/stop/reference-location/cpg-bridge" }],
  },
  "al-ahsa-saudi-arabia": {
    name: "Al Ahsa, Saudi Arabia", region: "Eastern Province, Saudi Arabia", picture: "al-ahsa-map",
    scale: ["1 km", 0.0870], more: 2,
    markers: [{ x: .08280, y: .01324 }, { x: .05880, y: .02002 }, { x: .03485, y: .09634 }, { x: .92970, y: .93793 }, { x: .93690, y: .94408 }, { x: .94525, y: .95802 }].map((m) => ({ ...m, private: true })),
    stops: [
      { name: "Al Ahsa, Saudi Arabia", by: ADMIN, date: "Dec 29, 2026", to: "#/stop/al-ahsa-saudi-arabia/al-ahsa-saudi-arabia" },
      { name: "Al Ahsa 2, Saudi Arabia", by: ADMIN, date: "Dec 29, 2026" },
      { name: "Al Ahsa 3, Saudi Arabia", by: ADMIN, date: "Dec 29, 2026" },
      { name: "Al Ahsa 4, Saudi Arabia", by: ADMIN, date: "Dec 29, 2026" },
    ],
  },
};

const VERSIONS = ["2026-12", "2026-12 (2)", "2026-12 (3)", "2026-12 (4)", "2026-12 (5)", "2026-12 (6)", "2026-12 (7)", "2026-12 (8)"];
// Stop info holds only what was seen in the app for that stop. A value that is missing here shows as a dash.
// Collections of bookmarks. "saved" holds what is added in this page; the older bookmarks were never seen.
const COLLECTIONS = [["Collection 1", 6], ["coral", 1], ["All bookmarks", 6]].map(([name, count]) => ({ name, count, saved: [] }));
const RUS_TAGS = [["GeoArabia", "source"], ["Dhahran"], ["Rus"]];

const STOPS = {
  "al-ahsa-saudi-arabia": {
    name: "Al Ahsa, Saudi Arabia", location: "Al Ahsa, Saudi Arabia", back: "#/map/al-ahsa-saudi-arabia",
    picture: "al-ahsa", tall: true, label: "Sandstone cliffs at Al Ahsa",
    facts: { creator: ADMIN }, view: ["Yaw 32.1°", "Pitch 13.4°", "FOV 100.0°"], compass: 0,
    likes: 0, liked: false, annotations: [], comments: [], media: [],
  },
  "cpg-bridge": {
    name: "CPG Bridge", location: "Reference location", back: "#/map/reference-location",
    picture: "cpg-bridge", tall: true, label: "Building entrance and walkway at CPG Bridge",
    facts: { creator: ADMIN, imported: "Dec 26, 2026", version: "2026-12 (8)", size: "7680 × 3840", versions: VERSIONS }, view: [], compass: 0,
    likes: 0, liked: false, annotations: [], comments: [], media: [],
  },
  "rus-formation": {
    name: "Rus Formation", location: "KFUPM Jabal", back: "#/map/kfupm-jabal",
    picture: "rus-formation", label: "Outcrop of the Rus Formation at KFUPM Jabal",
    facts: {}, view: ["Yaw 169.6°", "Pitch -4.4°", "FOV 100.0°"], compass: 170,
    likes: 2, liked: true, measure: "1 m",
    openNote: "Middle Rus Formation",
    points: [{ x: .51760, y: .48964, note: "Middle Rus Formation" }, { x: .89160, y: .64478 }],
    annotations: [
      { title: "Middle Rus Formation", by: AUTHOR, date: "Nov 1, 2026", time: "12:00 AM", text: "\"Grey-buff calcarenite, abundant mud balls, vuggy weathering, always well-jointed\"", source: "Weijermars 1999", tags: ["Carbonates", "Dhahran", "Rus"] },
      { title: "Dammam Dome view", by: AUTHOR, date: "Nov 2, 2026" },
      { title: "Weathered rubble", by: AUTHOR, date: "Nov 2, 2026" },
      { title: "Rus outcrop ledge", by: AUTHOR, date: "Nov 2, 2026" },
    ],
    // The approved phone image shows these two comments without naming their stop.
    comments: [
      { initials: "AA", by: AUTHOR, date: "Nov 4, 2026, 08:28 AM", text: "thanks for sharing", likes: 0 },
      { initials: "SA", by: ADMIN, date: "Dec 4, 2026, 10:13 PM", point: "Point 1", text: "What is this?", likes: 0, flag: true },
    ],
    // Titles and times end where the approved images cut them.
    media: [
      { kind: "Image", title: "Tectonostratigraphic Time-Table for Dammam Region", date: "Nov 2, 2026, 07:2…", tags: RUS_TAGS },
      { kind: "Image", title: "Compilation of terms used by various workers to refer to the R…", date: "Nov 2, 2026, 07:2…", tags: RUS_TAGS },
      { kind: "Image", title: "Schematic stratigraphic column for the Rus Formation of the…", date: "Nov 2, 2026, 07:2…", tags: RUS_TAGS },
      { kind: "Document", title: "Weijermars 1999", date: "Nov 1, 2026, 12:3…", tags: RUS_TAGS },
    ],
  },
};

// Field Library. Every record of the sample is a location.
const RECORDS = [
  { name: "KFUPM Jabal", region: "Eastern Province, Saudi Arabia", description: "Rus Formation", date: "Nov 29, 2026, 03:49 PM", stops: [{ name: "Rus Formation", to: "#/stop/kfupm-jabal/rus-formation" }] },
  { name: "Qiddiya Descent", region: "Riyadh, Saudi Arabia", description: "Qiddiya roadcut", date: "Nov 29, 2026, 03:08 PM" },
  { name: "Umm Jabal Lake", region: "Riyadh, Saudi Arabia", description: "Umm Jabal Lake, Layala (Alaflaj lake)", date: "Nov 28, 2026, 04:58 PM" },
  { name: "Dadan AlUla", region: "AlUla, Saudi Arabia", description: "Dadan AlUla", date: "Nov 28, 2026, 04:02 PM" },
  { name: "Daedalus Reef", region: "Red Sea Governorate, Egypt", description: "Reef", date: "Nov 9, 2026, 11:23 AM" },
  { name: "Antra Rock", region: "Saudi Arabia", description: "Antarah Ibn Shaddad Rock", date: "Nov 29, 2026, 03:08 PM" },
  { name: "Wabah Crater", region: "Saudi Arabia", description: "Wabah Crater", date: "Nov 28, 2026, 04:58 PM" },
  { name: "Nabkha", region: "Saudi Arabia", description: "Nabkha", date: "Nov 29, 2026, 03:08 PM" },
].map((record) => ({ slug: record.name.toLowerCase().replace(/[^a-z]+/g, "-"), ...record }));
const placeOf = (slug, size) => MAP.markers[size].find((m) => m.record === slug);

// Lists that open as a menu on a wide screen and as a sheet on a phone.
const MENUS = {
  settings: [
    { icon: "eye", label: "Set default view", action: "set-default-view" },
    { icon: "zoom-in", label: "Set default zoom", action: "set-default-zoom" },
    { icon: "map-pin", kind: "icon--pin", label: "Set hotspots", todo: "edit the hotspots" },
    { icon: "north", label: "Set north", todo: "set north" },
    { icon: "ruler", label: "Calibrate scale", todo: "calibrate the scale" },
  ],
  share: [
    { icon: "link", label: "Copy link (U)", action: "copy-link" },
    { icon: "camera", label: "Screenshot (P)", action: "screenshot" },
  ],
  add: [
    { icon: "map-pin", kind: "icon--pin", label: "Annotate (N)", action: "start-placing" },
    { icon: "image", label: "Add media (M)", open: "add-media" },
    "rule",
    { icon: "layers-plus", label: "Add a version", open: "add-version" },
  ],
  markers: [
    { icon: "eye-off", label: "Hide markers (H)", action: "hide-markers" },
    { icon: "tag-ring", label: "Show labels (L)", action: "show-labels" },
  ],
};

/* ==========================================================================
   2. State and helpers
   ========================================================================== */
const state = {
  page: "home",            // home, map, location, stop, library
  id: null,                // key in LOCATIONS or STOPS
  view: "locations",       // section of the panel that shows
  tab: "annotations",
  panel: "open",           // open or closed; on a phone, sheet up or down to its title; the map starts at "peek"
  menu: null,              // desktop menu that is open
  note: null,              // key of the annotation that is open on the picture
  placing: false,
  shape: "point",
  placed: null,            // points of the new annotation: one for a point, more for a line or an area
  markersHidden: false,
  labelsShown: false,
  search: null,            // locations or stops, while their search is open
  focus: null,             // record of the Field Library that the map opens at
};
const library = { text: "", types: new Set(), date: "any", year: null, sort: null };
let opener = null;         // control that gets the focus back

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const isPhone = () => window.matchMedia("(max-width: 767.98px)").matches;
const icon = (name, kind = "") => `<svg class="icon${kind && " " + kind}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const escape = (text) => String(text).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const viewer = $(".viewer");
const setText = (key, text) => $$(`[data-text="${key}"]`).forEach((node) => { node.textContent = text; });
const byline = (item, time) => `<span class="byline"><b>${escape(item.by)}</b> ${escape(item.date)}${time ? ", " + escape(time) : ""}</span>`;
const tags = (list) => list.map((t) => Array.isArray(t) ? t : [t]).map(([name, kind]) => `<span class="tag${kind ? " tag--" + kind : ""}">${escape(name)}</span>`).join("");
const currentStop = () => STOPS[state.id];
const keyOf = (annotation) => annotation.key || annotation.title;
const noteOf = (key) => currentStop().annotations.find((a) => keyOf(a) === key);
const quoted = (text) => text.replace(/["\\]/g, "\\$&");         // for a selector
const initials = (name) => name.split(" ").map((word) => word[0]).join("").slice(0, 2);
const dateText = (date = new Date()) => date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
const timeText = (date = new Date()) => date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });

// Forms keep what was typed when their sheet is lowered
const FORM_VIEWS = ["new-annotation", "add-media", "add-version", "save-bookmark"];
let language = "en";                           // of the place names on the phone map: en, ar or both
let replyTo = null;                            // comment that is being answered
// What is typed and not saved yet. Each stop keeps its own until Save or Discard.
const DRAFT_FIELDS = { annotation: ["note-title", "note-text", "note-tags", "note-reference", "note-link"], version: ["version-by", "version-date"], comment: ["comment-text"] };
const drafts = {};
const draftOf = (stop) => drafts[stop] ??= { tags: [], references: [], placed: null, shape: "point", fields: {}, replyTo: null };
let draft = draftOf(null);                     // of the stop that is open
const mediaList = { sort: null, kind: null };

/* ==========================================================================
   3. Navigation: the addresses follow those of the app
   ========================================================================== */
function readAddress() {
  keepDraft();
  const [section = "", first, second] = location.hash.replace(/^#\//, "").split("/");
  Object.assign(state, { menu: null, placing: false, placed: null, note: null, markersHidden: false, labelsShown: false, search: null, focus: null, tab: "annotations" });
  Object.assign(mediaList, { sort: null, kind: null });
  replyTo = null;
  if (section === "map" && LOCATIONS[first]) Object.assign(state, { page: "location", id: first, view: "location", panel: "open" });
  else if (section === "map") Object.assign(state, { page: "map", id: null, view: "locations", panel: isPhone() ? "peek" : "closed", focus: placeOf(first, "wide") ? first : null });
  else if (section === "stop" && STOPS[second]) {
    Object.assign(state, { page: "stop", id: second, view: "stop", panel: isPhone() ? "closed" : "open" });
    if (!isPhone()) state.note = STOPS[second].openNote || null;
  } else if (section === "library") Object.assign(state, { page: "library", id: null });
  else Object.assign(state, { page: "home", id: null });
  $(".shortcuts").hidden = true;
  toggleMainMenu(false);
  $$("[data-search]").forEach((input) => { input.value = ""; });
  openDraft();
  renderPage();
}

// Puts the typed text away for the stop that is left, and back for the one that opens
function keepDraft() {
  Object.values(DRAFT_FIELDS).flat().forEach((id) => { draft.fields[id] = $(`#${id}`).value; });
  draft.replyTo = replyTo;
}
function openDraft() {
  draft = draftOf(state.page === "stop" ? state.id : null);
  Object.values(DRAFT_FIELDS).flat().forEach((id) => { $(`#${id}`).value = draft.fields[id] || ""; });
  replyTo = draft.replyTo;
  renderDraft();
  checkAnnotation();
}
function clearDraft(form) {
  DRAFT_FIELDS[form].forEach((id) => { $(`#${id}`).value = ""; });
  if (form !== "annotation") return;
  Object.assign(draft, { tags: [], references: [], placed: null, shape: "point" });
  renderDraft();
  checkAnnotation();
}

// The window got narrower or wider, or the phone was turned: the other design shows what was open
function changeLayout() {
  if (!["map", "location", "stop"].includes(state.page)) return;
  toggleMainMenu(false);
  $(".shortcuts").hidden = true;
  if (state.page === "stop") {
    if (["settings", "share", "add", "markers"].includes(state.view)) state.view = "stop";   // a sheet here, a menu there
    Object.assign(state, { menu: null, panel: !isPhone() || state.view !== "stop" || state.tab !== "annotations" ? "open" : "closed" });
  } else {
    Object.assign(state, { menu: null, search: null, panel: state.page === "location" ? "open" : isPhone() ? "peek" : "closed" });
    $$("[data-search]").forEach((input) => { input.value = ""; });
  }
  renderPage();
}

function renderPage() {
  const part = ["map", "location", "stop"].includes(state.page) ? "viewer" : state.page;
  document.body.className = `${part}-page`;
  $$("[data-page-part]").forEach((node) => { node.hidden = !node.dataset.pagePart.split(" ").includes(part); });
  const active = { home: "home", map: "locations", location: "locations", stop: "library", library: "library" }[state.page];
  $$("[data-nav]").forEach((link) => {
    if (link.dataset.nav === active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  freeSheet();
  $(".note-card")?.remove();
  if (state.page === "map") renderMap();
  if (state.page === "location") renderLocation();
  if (state.page === "stop") renderStop();
  if (state.page === "library") renderLibrary();
  if (part === "viewer") { renderViewer(); setCamera(startCamera()); }
  if (state.page === "stop") renderNote();   // its place depends on the camera
}

/* ==========================================================================
   4. Viewer
   ========================================================================== */
let scale = null;           // label and share of the picture's width of the map scale at the start
const position = (point) => `--at-x:${(point.x * 100).toFixed(3)}%;--at-y:${(point.y * 100).toFixed(3)}%`;

function setPicture(name, label, content, tall = false) {
  const scene = $(".scene");
  scene.dataset.picture = name;
  scene.toggleAttribute("data-tall", tall);
  const picture = $(".picture");
  picture.setAttribute("aria-label", label);
  picture.innerHTML = content;
  // links and buttons inside must stay reachable, so the picture is a group when it holds any
  picture.setAttribute("role", $("a, button", picture) ? "group" : "img");
}
const marker = (m) => m.to
  ? `<a class="marker marker--private" href="${m.to}" aria-label="${escape(m.name)}" style="${position(m)}"></a>`
  : `<span class="marker${m.private ? " marker--private" : ""}"${m.record ? ` role="img" aria-label="${escape(RECORDS.find((r) => r.slug === m.record).name)}"` : ""} style="${position(m)}"></span>`;

// The scale follows the zoom: the bar gets the round number that keeps its length readable
const roundUp = (n) => { const ten = 10 ** Math.floor(Math.log10(n)); return ten * [1, 2, 5, 10].find((step) => step * ten >= n * .9999); };
function setScale(next) { scale = next || null; renderScales(); }
function renderScales() {
  const node = $(".map-scale");
  node.hidden = !scale;
  if (scale) {
    const [start, unit] = scale[0].split(" ");
    const length = roundUp(.8 * start / camera.zoom);
    node.textContent = unit === "km" && length < 1 ? `${Math.round(length * 1000)} m` : `${length} ${unit}`;
    node.style.setProperty("--part", scale[1] * camera.zoom * length / start);
  }
}

function renderMap() {
  const size = isPhone() ? "tall" : "wide";
  const places = size === "tall"
    ? Object.entries(MAP.places).flatMap(([kind, list]) => list.map(([name, x, y, arabic]) => {
      const latin = escape(name).replace(/`/g, "<i>`</i>");
      const other = `<span class="place__arabic${language === "both" ? " place__second" : ""}" lang="ar" dir="rtl">${arabic}</span>`;
      const shown = language === "en" ? latin : language === "ar" ? other : latin + other;
      return `<span class="place place--${kind}" style="${position({ x, y })}">${shown}</span>`;
    })).join("")
    : "";
  // As in the app: the search changes the list, the map keeps its markers
  const query = searchText("locations");
  const found = Object.entries(LOCATIONS).filter(([, place]) => matches(query, place.name, place.region));
  setPicture("map", MAP.label, places + MAP.markers[size].map(marker).join(""));
  setScale(MAP.scale[size]);
  $(".location-search__clear").hidden = !query;
  const rows = isPhone() || query ? found : [];   // the card of the wide screen is empty until something is typed
  $("#location-list").innerHTML = query && !found.length ? `<li class="location-empty">No locations match.</li>` : rows.map(([id, place]) => `
    <li><a class="location-row" href="#/map/${id}"><span class="dot"></span><span><strong>${escape(place.name)}</strong><span>${escape(place.region)}</span></span>${icon("chevron-right", "wide-only")}</a></li>`).join("");
  setText("namebar", "Locations");
  setText("searchbar", "Locations");
  $("#viewer-title").textContent = "Locations";
}

const stopRow = (stop, number) => `
  <li class="stop-row">
    ${number ? `<span class="stop-row__number">${number}</span>` : ""}
    <span class="stop-row__text"><strong>${escape(stop.name)}</strong>${stop.by ? `<span>${escape(stop.by)} · ${escape(stop.date)}</span>` : ""}</span>
    ${stop.by ? `<span class="dot"></span>` : ""}
    ${stop.to ? `<a class="view-button" href="${stop.to}" aria-label="View ${escape(stop.name)}">View</a>` : `<button type="button" class="view-button" aria-label="View ${escape(stop.name)}" data-todo="open this stop">View</button>`}
  </li>`;

function renderLocation() {
  const place = LOCATIONS[state.id];
  setPicture(place.picture, `Satellite map of ${place.name}`, place.markers.map(marker).join(""));
  setScale(place.scale);
  setText("location-name", place.name);
  setText("location-region", place.region);
  setText("namebar", place.name);
  setText("searchbar", "All locations");
  $("#viewer-title").textContent = place.name;
  const query = searchText("stops");
  $("#stop-list").innerHTML = place.stops.map((stop, i) => matches(query, stop.name) ? stopRow(stop, i + 1) : "").join("")
    + (place.more && !query ? `<li><button type="button" class="view-more" data-todo="list the other stops">View more (${place.more})</button></li>` : "");
}

function renderStop() {
  const stop = currentStop();
  setText("stop-name", stop.name);
  setText("stop-location", stop.location);
  setText("namebar", stop.name);
  setText("comment-count", stop.comments.length);
  setText("media-count", stop.media.length);
  $("#viewer-title").textContent = stop.name;
  $('[data-link="location"]').href = stop.back;
  const { creator, imported, version, size, versions = [] } = stop.facts;
  $("#picture-facts").innerHTML = [["Imported", imported], ["Version", version], ["Image size", size], ["Creator", creator]].map(([k, v], i) => v ? `<li${i > 1 ? ' class="is-extra"' : ""}>${k} ${escape(v)}</li>` : "").join("");
  $("#view-facts").innerHTML = stop.view.map((t) => `<li>${escape(t)}</li>`).join("");
  $("#stop-facts").innerHTML = [["Creator", creator], ["Imported", imported], ["Version", version], ["Image size", size]].map(([k, v]) => `<div><dt>${k}</dt><dd>${v ? escape(v) : "–"}</dd></div>`).join("");
  $(".versions-title").hidden = versions.length === 0;
  $("#stop-versions").innerHTML = versions.map((v) => v === version ? `<li class="is-default"><b>${escape(v)}</b> <span>(default)</span></li>` : `<li>${escape(v)}</li>`).join("");
  $(".compass svg").style.transform = stop.compass ? `rotate(${stop.compass}deg)` : "";
  renderScene();
  renderCollections();
  renderLikes();
  renderAnnotations();
  renderComments();
  renderMedia();
}

// Line or area over the picture, drawn like the measured length
function shapeOf(points, shape, key = "") {
  if (shape === "point" || points.length < 2) return "";
  const { w, h } = pictureSize();
  const path = points.map((p, i) => `${i ? "L" : "M"}${(p.x * w).toFixed(1)} ${(p.y * h).toFixed(1)}`).join("") + (shape === "area" && points.length > 2 ? "Z" : "");
  return `<svg class="shape shape--${shape}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"${key && ` data-note="${escape(key)}"`}><path d="${path}"/><path d="${path}"/></svg>`;
}

// Everything that has a place on the outcrop: points of the sample and annotations placed here
function placedNotes() {
  const { points = [], annotations } = currentStop();
  return [
    ...points.map((p) => ({ note: p.note && noteOf(p.note), path: [p], shape: "point" })),
    ...annotations.filter((a) => a.path).map((a) => ({ note: a, path: a.path, shape: a.shape })),
  ];
}

// The outcrop with its annotations, its measured length and the annotation that is open
function renderScene() {
  const stop = currentStop();
  const items = state.markersHidden ? [] : placedNotes().filter(({ note }) => !note?.hidden);
  const drawn = items.map(({ note, path, shape }) => {
    const key = note && escape(keyOf(note));
    const [first, ...rest] = path;
    const label = note && (note.label ?? state.labelsShown) ? `<span class="marker-label" style="${position(first)}">${escape(note.title)}</span>` : "";
    return shapeOf(path, shape, note && keyOf(note))
      + rest.map((p) => `<span class="marker marker--note" style="${position(p)}"></span>`).join("")
      + (note ? `<button type="button" class="marker marker--note" data-note="${key}" aria-label="${escape(note.title)}" style="${position(first)}"></button>` : `<span class="marker marker--note" style="${position(first)}"></span>`)
      + label;
  }).join("");
  const measure = stop.measure ? `
    <svg class="measure" viewBox="0 0 2000 1284" aria-label="${stop.measure}"><path d="M428.2 838.8 457.3 1176.8M418.2 839.7 438.2 837.9M447.3 1177.7 467.3 1175.9"/><path d="M428.2 838.8 457.3 1176.8M418.2 839.7 438.2 837.9M447.3 1177.7 467.3 1175.9"/><rect x="409.3" y="966.2" width="67" height="27" rx="6.5"/><text x="442.8" y="984.5">${stop.measure}</text></svg>` : "";
  const placed = state.placed ? shapeOf(state.placed, state.shape) + state.placed.map((p) => `<span class="marker marker--private" style="${position(p)}"></span>`).join("") : "";
  setPicture(stop.picture, stop.label, measure + drawn + placed, !!stop.tall);
  renderNote();
}

// The open annotation: beside its point on a wide screen, across the picture on a phone
function renderNote() {
  $(".note-card")?.remove();
  const note = !state.markersHidden && state.note && noteOf(state.note);
  if (!note || note.hidden) return;
  const place = placedNotes().find((item) => item.note === note);
  const point = place ? place.path[0] : { x: .5, y: .5 };
  const sources = [note.source || []].flat();
  $(".picture").insertAdjacentHTML("afterend", `
    <article class="note-card${note.text ? "" : " note-card--short"}" style="--share-x:${point.x};--share-y:${point.y};--open-x:${camera.x}px;--open-y:${camera.y}px;--open-zoom:${camera.zoom}" aria-label="${escape(note.title)}">
      <header class="note-card__head">
        <div><h3 class="note-card__title">${icon("sticky-note")}${escape(note.title)}</h3><p class="byline"><b>${escape(note.by)}</b> ${escape(note.date)}${note.time ? `, ${escape(note.time)}` : ""}</p></div>
        <button type="button" class="round round--shade" data-action="close-note" aria-label="Close the annotation">${icon("x")}</button>
      </header>
      ${note.text ? `<div class="note-card__body">
        <p>${escape(note.text)}</p>
        ${sources.map((source) => `<p class="note-card__row">${icon("external-link")}${sourceLink(source)}</p>`).join("")}
        <p class="note-card__row">${note.tags?.length ? icon("tag") : ""}<span class="note-card__tags">${tags(note.tags || [])}</span><button type="button" class="note-card__comment" data-tab-button="comments" aria-label="Comments">${icon("message-square-text")}</button></p>
      </div>` : ""}
    </article>`);
  const card = $(".note-card");
  card.style.setProperty("--note-height", `${card.offsetHeight}px`);
}

// A reference typed here opens its DOI or link; those of the sample have no address
function sourceLink(source) {
  const { name, link } = typeof source === "string" ? { name: source } : source;
  const address = /^https?:\/\//i.test(link) ? link : /^10\.\d+\//.test(link) ? `https://doi.org/${link}` : "";
  return address
    ? `<a class="note-card__source" href="${escape(address)}" target="_blank" rel="noopener noreferrer">${escape(name || link)}</a>`
    : `<a class="note-card__source" role="link" tabindex="0" data-todo="open the reference">${escape(name || link)}</a>`;
}

function renderLikes() {
  const stop = currentStop();
  setText("like-count", stop.likes);
  $('[data-action="like"]').setAttribute("aria-pressed", stop.liked);
}

const searchText = (name) => ($$(`[data-search="${name}"]`).find((input) => input.value) || { value: "" }).value.trim();
const matches = (query, ...texts) => texts.flat(2).join(" ").toLowerCase().includes(query.trim().toLowerCase());

function renderAnnotations() {
  const { annotations } = currentStop();
  const query = $('[data-search="annotations"]').value;
  const rows = annotations.filter((a) => matches(query, a.title, a.by, a.text || "", a.tags || []));
  $("#annotation-list").innerHTML = annotations.length === 0
    ? `<p class="empty">No annotations at this stop.</p>`
    : `<ul class="notes">${rows.map((a) => `
      <li class="note-row${keyOf(a) === state.note ? " is-selected" : ""}">
        ${icon("sticky-note")}
        ${a.text || a.path ? `<button type="button" class="note-row__main" data-note="${escape(keyOf(a))}"><strong>${escape(a.title)}</strong>${byline(a)}</button>`
    : `<div class="note-row__main" data-todo="open this annotation"><strong>${escape(a.title)}</strong>${byline(a)}</div>`}
        <button type="button" class="note-row__tool note-row__tool--tag${a.label === false ? " is-off" : ""}" aria-label="Label of ${escape(a.title)}" aria-pressed="${a.label ?? state.labelsShown}" data-toggle-label="${escape(keyOf(a))}">${icon("tag-ring")}</button>
        <button type="button" class="note-row__tool" aria-label="Marker of ${escape(a.title)}" aria-pressed="${!a.hidden}" data-toggle-marker="${escape(keyOf(a))}">${icon(a.hidden ? "eye-off" : "eye")}</button>
      </li>`).join("")}</ul>`;
}

function renderComments() {
  const { comments } = currentStop();
  const withNotes = $(".switch").getAttribute("aria-checked") === "true";   // comments that belong to an annotation
  setText("comment-count", comments.length);
  $("#comment-list").innerHTML = comments.length === 0
    ? `<p class="empty">No comments yet. Start the discussion.</p>`
    : comments.map((c, i) => c.point && !withNotes ? "" : `
      <article class="comment">
        <span class="comment__avatar" aria-hidden="true">${c.initials}</span>
        <h3 class="comment__name">${escape(c.by)}</h3>
        <time class="comment__date">${escape(c.date)}</time>
        <div class="comment__body">
          ${c.point ? `<span class="comment__point">${icon("circle-question-mark")}${escape(c.point)}</span>` : ""}
          <p>${escape(c.text)}</p>
          <div class="comment__actions">
            <button type="button" data-like-comment="${i}" aria-pressed="${!!c.liked}" aria-label="Like this comment">${icon("heart")}${c.likes}</button>
            <button type="button" data-reply="${i}">Reply</button>
            ${c.flag ? `<button type="button" class="comment__flag" aria-label="Report this comment" data-todo="report this comment">${icon("flag")}</button>` : ""}
          </div>
        </div>
      </article>`).join("");
}

function renderMedia() {
  const { media } = currentStop();
  const query = $('[data-search="media"]').value;
  const day = (m) => new Date(m.date.split(",").slice(0, 2).join());
  const rows = media.filter((m) => matches(query, m.title, m.tags) && (!mediaList.kind || m.kind === mediaList.kind));
  if (mediaList.sort) rows.sort((a, b) => (day(a) - day(b)) * (mediaList.sort === "oldest" ? 1 : -1));
  setText("media-count", media.length);
  $('[data-action="sort-media"]').setAttribute("aria-label", mediaList.sort ? `Sort media, ${mediaList.sort} first` : "Sort media");
  $('[data-action="filter-media"]').setAttribute("aria-label", mediaList.kind ? `Filter media: ${mediaList.kind}` : "Filter media");
  $("#media-list").innerHTML = media.length === 0
    ? `<div class="empty-block"><p class="empty">No media at this stop yet.</p><button type="button" class="pill pill--lime" data-open="add-media">${icon("plus")}Add media</button></div>`
    : `<ul class="media">${rows.map((m) => `
      <li class="media-row" data-todo="open this image or document">
        <span class="media-row__thumb">${icon(m.kind === "Image" ? "image" : "file-text")}${m.kind}</span>
        <div class="media-row__text"><strong>${escape(m.title)}</strong><p class="byline">by ${AUTHOR} · ${escape(m.date)}</p><p class="media-row__tags">${tags(m.tags)}</p></div>
        <button type="button" class="media-row__comment" aria-label="Comments on ${escape(m.title)}" data-tab-button="comments">${icon("message-square-text")}</button>
      </li>`).join("")}</ul>`;
}

// Bookmarks lists the collections; Save a bookmark has the same ones as check boxes
function renderCollections() {
  $("#collection-list").innerHTML = COLLECTIONS.map((c, i) => `
    <button type="button" class="collections__row" data-collection="${i}" aria-expanded="${!!c.open}">${icon(c.open ? "chevron-down" : "chevron-right")}<span>${escape(c.name)}</span><small>${c.count}</small></button>
    ${c.open ? c.saved.map((b, j) => `<button type="button" class="collections__row collections__item" data-bookmark="${i} ${j}">${icon("bookmark")}<span>${escape(b.name)}</span></button>`).join("") + unlisted(c) : ""}`).join("");
}
// The bookmarks that the app already holds were never seen, so an open collection only says how many there are
function unlisted({ count, saved }) {
  const older = count - saved.length;
  if (count && !older) return "";
  const kind = saved.length ? "more" : older === 1 ? "bookmark" : "bookmarks";
  return `<p class="collections__note">${count ? `${older} ${kind} in the app, not listed here` : "No bookmarks in this collection yet"}</p>`;
}
function renderChecks(on = checkedCollections()) {
  $("#collection-checks").innerHTML = COLLECTIONS.map((c) => `<label class="check"><input type="checkbox" value="${escape(c.name)}"${on.includes(c.name) ? " checked" : ""}> <span>${escape(c.name)}</span></label>`).join("");
}
const checkedCollections = () => $$("#collection-checks input:checked").map((box) => box.value);

// The form starts empty; a new collection stays only when the bookmark is saved
function startBookmark() {
  COLLECTIONS.splice(0, COLLECTIONS.length, ...COLLECTIONS.filter((c) => !c.isNew));
  let number = 1;
  while (COLLECTIONS.at(-1).saved.some((b) => b.name === `Bookmark ${number}`)) number += 1;
  $("#bookmark-name").value = `Bookmark ${number}`;
  renderChecks([]);
  renderCollections();
}

function renderDraft() {
  $("#note-tag-list").innerHTML = tags(draft.tags);
  $("#note-tag-list").hidden = draft.tags.length === 0;
  $("#note-reference-list").innerHTML = draft.references.map((source) => `<p class="note-card__source">${escape(source.name || source.link)}</p>`).join("");
}

// Everything that only depends on the state: which view, tab, menu and buttons show
function renderViewer() {
  const { page, view, tab, panel, menu, placing } = state;
  const sheetUp = page === "stop" && panel === "open";
  // Panels with a back arrow of their own do not need the one on the picture
  const ownBack = !["stop", "add", "markers"].includes(view) || (view === "stop" && sheetUp && tab !== "annotations");
  const home = { map: "locations", location: "location", stop: "stop" }[page];
  Object.assign(viewer.dataset, {
    page, view, tab, panel,
    mode: placing ? "placing" : "looking",
    add: placing || view !== home || (sheetUp && tab !== "annotations") ? "off" : "on",
    back: placing || ownBack ? "off" : "on",
  });
  $$(".panel > .view").forEach((node) => { node.hidden = node.dataset.view !== view; });
  $$(".tabpanel").forEach((node) => { node.hidden = node.dataset.tab !== tab; });
  $$('[role="tab"]').forEach((node) => {
    const on = node.dataset.tabButton === tab;
    node.setAttribute("aria-selected", on);
    node.tabIndex = on ? 0 : -1;
  });
  $$(".menu").forEach((node) => { node.hidden = node.dataset.menu !== menu; });
  $$("[data-menu-button]").forEach((node) => node.setAttribute("aria-expanded", node.dataset.menuButton === menu));
  // What + opens on the maps was never seen
  $$('[data-menu-button="add"]').forEach((node) => { if (page === "stop") delete node.dataset.todo; else node.dataset.todo = "open what can be added on the map"; });
  $(".sheet-handle").setAttribute("aria-expanded", panel === "open");
  [["hide-markers", state.markersHidden], ["show-labels", state.labelsShown]].forEach(([name, on]) =>
    $$(`[data-action="${name}"]`).forEach((node) => node.setAttribute(node.closest(".menu") ? "aria-checked" : "aria-pressed", on)));
  $(".placing").hidden = !placing;
  $(".placing__hint").hidden = state.shape !== "point";
  $$("[data-search-bar]").forEach((node) => { node.hidden = node.dataset.searchBar !== state.search; });
  $$("[data-search-label]").forEach((node) => { node.hidden = node.dataset.searchLabel === state.search; });
  $$("[data-shape]").forEach((node) => node.setAttribute("aria-pressed", node.dataset.shape === state.shape));
}

/* ==========================================================================
   5. Moving and zooming the picture
   The picture lies in the stage as the styles place it; the camera moves and scales it from there.
   ========================================================================== */
const camera = { zoom: 1, x: 0, y: 0 };
const MAX_ZOOM = 8;
const stage = $(".stage");
const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let glide = 0;                                 // running movement of the camera

function pictureSize() {
  const style = getComputedStyle($(".scene"));
  return { w: Number(style.getPropertyValue("--w")) || 2000, h: Number(style.getPropertyValue("--h")) || 1284 };
}

// Where the styles put the picture, without the camera
function resting() {
  const box = stage.getBoundingClientRect();
  const picture = $(".picture").getBoundingClientRect();
  return {
    width: box.width, height: box.height,
    left: picture.left - box.left - camera.x, top: picture.top - box.top - camera.y,
    w: picture.width / camera.zoom, h: picture.height / camera.zoom,
  };
}

// The picture always covers the stage: no edge comes into view
function inside({ zoom, x, y }, rest) {
  if (!rest.w || !rest.width) return { zoom: Math.min(MAX_ZOOM, Math.max(1, zoom)), x, y };
  const z = Math.min(MAX_ZOOM, Math.max(zoom, rest.width / rest.w, rest.height / rest.h));
  const between = (value, low, high) => Math.min(Math.max(value, Math.min(low, high)), high);
  return { zoom: z, x: between(x, rest.width - rest.w * z - rest.left, -rest.left), y: between(y, rest.height - rest.h * z - rest.top, -rest.top) };
}

function setCamera(next, rest = resting()) {
  const zoomed = camera.zoom;
  Object.assign(camera, inside(next, rest));
  if (Math.abs(camera.zoom - 1) < .0005) camera.zoom = 1;   // sizes come in fractions of a pixel
  if (Math.abs(camera.x) < .05) camera.x = 0;
  if (Math.abs(camera.y) < .05) camera.y = 0;
  const { style } = $(".scene");
  style.setProperty("--zoom", camera.zoom);
  style.setProperty("--pan-x", `${camera.x}px`);
  style.setProperty("--pan-y", `${camera.y}px`);
  $(".scene").toggleAttribute("data-moved", camera.zoom !== 1 || camera.x !== 0 || camera.y !== 0);
  if (zoomed !== camera.zoom) renderScales();
}

// Zoom with the place under the pointer staying where it is
function zoomed(factor, x, y, rest, from = camera) {
  const zoom = inside({ ...from, zoom: from.zoom * factor }, rest).zoom;
  const k = zoom / from.zoom;
  return { zoom, x: x - rest.left - (x - rest.left - from.x) * k, y: y - rest.top - (y - rest.top - from.y) * k };
}

function stopGlide() { cancelAnimationFrame(glide); glide = 0; stage.classList.remove("is-moving"); }

function glideTo(target) {
  stopGlide();
  const rest = resting();
  const from = { ...camera };
  const to = inside(target, rest);
  if (calm() || !rest.w) return setCamera(to, rest);
  let start;
  stage.classList.add("is-moving");
  const step = (now) => {
    start ??= now;
    const t = Math.min(1, (now - start) / 240);
    const ease = 1 - (1 - t) ** 3;
    const zoom = from.zoom * (to.zoom / from.zoom) ** ease;
    const share = to.zoom === from.zoom ? ease : (zoom - from.zoom) / (to.zoom - from.zoom);
    setCamera({ zoom, x: from.x + (to.x - from.x) * share, y: from.y + (to.y - from.y) * share }, rest);
    if (t < 1) glide = requestAnimationFrame(step); else stopGlide();
  };
  glide = requestAnimationFrame(step);
}

const zoomStep = (factor) => { const rest = resting(); glideTo(zoomed(factor, rest.width / 2, rest.height / 2, rest)); };

// The view a picture opens with, and to which north returns
function startCamera() {
  const start = state.page === "stop" ? currentStop().start : state.focus && { ...placeOf(state.focus, isPhone() ? "tall" : "wide"), zoom: 2 };
  if (!start) return { zoom: 1, x: 0, y: 0 };
  const rest = resting();
  const zoom = start.zoom || 1;
  if (start.x === undefined) return zoomed(zoom, rest.width / 2, rest.height / 2, rest, { zoom: 1, x: 0, y: 0 });
  return { zoom, x: rest.width / 2 - rest.left - start.x * rest.w * zoom, y: rest.height / 2 - rest.top - start.y * rest.h * zoom };
}

// Moves the picture when a point is out of view or under the open annotation
function reveal(point) {
  const rest = resting();
  if (!rest.w || !point) return;
  const card = isPhone() && $(".note-card") ? $(".note-card").offsetHeight + 24 : 0;
  const x = rest.left + camera.x + point.x * rest.w * camera.zoom;
  const y = rest.top + camera.y + point.y * rest.h * camera.zoom;
  const high = rest.height - 40 - card;
  if (x >= 24 && x <= rest.width - 24 && y >= 24 && y <= high) return;
  glideTo({ zoom: camera.zoom, x: camera.x + rest.width / 2 - x, y: camera.y + high / 2 - y });
}

/* Fingers, pen and mouse on the picture */
const touches = new Map();
let gesture = null;                            // { rest, moved, trail }
let afterDrag = false;                         // the click that ends a drag is no tap
const onPicture = (target) => target.closest(".scene") && !target.closest(".note-card, .controls, .searchbar, .stage-back, .namebar, .placing, .menu, .shortcuts, .info-line");
const middle = () => {
  const box = stage.getBoundingClientRect();
  const [a, b = a] = [...touches.values()];
  return { x: (a.x + b.x) / 2 - box.left, y: (a.y + b.y) / 2 - box.top, apart: Math.hypot(a.x - b.x, a.y - b.y) };
};

stage.addEventListener("pointerdown", (event) => {
  afterDrag = false;
  if (event.button || !onPicture(event.target) || touches.size === 2) return;
  stopGlide();
  touches.set(event.pointerId, { x: event.clientX, y: event.clientY });
  const moved = !!gesture?.moved;
  gesture = { rest: resting(), last: middle(), from: middle(), moved, trail: [] };
});

window.addEventListener("pointermove", (event) => {
  if (!gesture || !touches.has(event.pointerId)) return;
  touches.set(event.pointerId, { x: event.clientX, y: event.clientY });
  const now = middle();
  const { last, from, rest } = gesture;
  if (!gesture.moved) {
    const slack = event.pointerType === "mouse" ? 4 : 8;
    if (touches.size === 1 && Math.hypot(now.x - from.x, now.y - from.y) < slack) return;
    gesture.moved = true;
    gesture.last = now;
    stage.classList.add("is-moving");
    touches.forEach((_, id) => { try { stage.setPointerCapture(id); } catch { /* the pointer is gone */ } });
    if (touches.size === 1) return;
  }
  let next = { zoom: camera.zoom, x: camera.x + now.x - last.x, y: camera.y + now.y - last.y };
  if (touches.size === 2 && last.apart > 0) next = zoomed(now.apart / last.apart, now.x, now.y, rest, next);
  setCamera(next, rest);
  gesture.last = now;
  gesture.trail = [...gesture.trail.filter((p) => event.timeStamp - p.t < 90), { x: now.x, y: now.y, t: event.timeStamp }];
});

function endTouch(event) {
  if (!touches.delete(event.pointerId) || !gesture) return;
  if (touches.size) { gesture = { ...gesture, last: middle(), trail: [] }; return; }
  const { moved, trail, rest } = gesture;
  gesture = null;
  if (!moved) return;
  afterDrag = true;
  setTimeout(() => { afterDrag = false; }, 50);
  stopGlide();
  // The picture runs on for a moment after a quick drag
  const first = trail[0];
  const final = trail[trail.length - 1];
  const time = final ? final.t - first.t : 0;
  if (event.type === "pointerup" && time > 0 && event.timeStamp - final.t < 60 && !calm()) roll((final.x - first.x) / time, (final.y - first.y) / time, rest);
}
window.addEventListener("pointerup", endTouch);
window.addEventListener("pointercancel", endTouch);

function roll(vx, vy, rest) {
  if (Math.hypot(vx, vy) < .15) return;
  let before;
  stage.classList.add("is-moving");
  const step = (now) => {
    const time = Math.min(40, now - (before ?? now));
    before = now;
    setCamera({ zoom: camera.zoom, x: camera.x + vx * time, y: camera.y + vy * time }, rest);
    const slow = Math.exp(-time / 260);
    vx *= slow; vy *= slow;
    if (Math.hypot(vx, vy) > .02) glide = requestAnimationFrame(step); else stopGlide();
  };
  glide = requestAnimationFrame(step);
}

stage.addEventListener("wheel", (event) => {
  if (!onPicture(event.target)) return;
  event.preventDefault();
  stopGlide();
  const box = stage.getBoundingClientRect();
  const lines = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? box.height : 1;
  const amount = Math.max(-240, Math.min(240, event.deltaY * lines)) * (event.ctrlKey ? .01 : .0016);
  const rest = resting();
  setCamera(zoomed(Math.exp(-amount), event.clientX - box.left, event.clientY - box.top, rest), rest);
}, { passive: false });

stage.addEventListener("dragstart", (event) => event.preventDefault());
document.addEventListener("click", (event) => {
  if (!afterDrag) return;
  afterDrag = false;
  if (event.target.closest(".stage")) { event.preventDefault(); event.stopPropagation(); }
}, true);
// A marker that gets the focus by keyboard comes into view
$(".picture").addEventListener("focusin", (event) => {
  stage.scrollTo?.(0, 0);
  if (!event.target.matches(":focus-visible") || gesture) return;
  const share = (name) => parseFloat(event.target.style.getPropertyValue(name)) / 100;
  if (event.target.matches(".marker")) reveal({ x: share("--at-x"), y: share("--at-y") });
});
if (window.ResizeObserver) new ResizeObserver(() => { if (!gesture && !glide) setCamera(camera); }).observe(stage);

/* ==========================================================================
   6. The sheet of the phone
   It follows the finger from its handle and title, and from its content where that has nothing to scroll.
   ========================================================================== */
const panel = $(".panel");
let sheetGlide = 0;
let pull = null;                               // finger on the sheet

const cutNow = () => Number(getComputedStyle(viewer).getPropertyValue("--view-cut")) || 0;
function holdSheet(height, cut) {
  panel.style.flex = "none";
  panel.style.height = `${height}px`;
  stage.style.flex = "1 1 0px";
  viewer.style.setProperty("--view-cut", cut, "important");
}
function freeSheet() {
  cancelAnimationFrame(sheetGlide);
  sheetGlide = 0;
  panel.style.flex = panel.style.height = stage.style.flex = "";
  viewer.style.removeProperty("--view-cut");
}

// Changes the state; on a phone the sheet glides from its height to the new one
function update(changes) {
  const before = isPhone() && { height: panel.offsetHeight, cut: cutNow() };
  freeSheet();
  Object.assign(state, changes);
  renderViewer();
  if (!before || !before.height || calm()) return;
  const after = { height: panel.offsetHeight, cut: cutNow() };
  if (!after.height || Math.abs(after.height - before.height) < 2) return;
  let start;
  const step = (now) => {
    start ??= now;
    const t = Math.min(1, (now - start) / 220);
    if (t === 1) { freeSheet(); setCamera(camera); return; }
    const ease = 1 - (1 - t) ** 3;
    holdSheet(before.height + (after.height - before.height) * ease, before.cut + (after.cut - before.cut) * ease);
    sheetGlide = requestAnimationFrame(step);
  };
  holdSheet(before.height, before.cut);
  sheetGlide = requestAnimationFrame(step);
}

// Down to its title. Menus and lists of a stop close, forms keep what was typed.
function lowerSheet() {
  if (state.page === "stop" && state.view !== "stop" && !FORM_VIEWS.includes(state.view)) { closeView("closed"); return; }
  update({ panel: "closed", menu: null });
}
const raiseSheet = (to = "open") => update({ panel: to });

// Heights at which the sheet can rest
function sheetStops() {
  const names = state.page === "map" ? ["closed", "peek", "open"] : ["closed", "open"];
  const stops = names.map((name) => {
    viewer.dataset.panel = name;
    return { name, height: panel.offsetHeight, cut: cutNow() };
  });
  viewer.dataset.panel = state.panel;
  return stops;
}

function startPull(y, time) {
  const height = panel.offsetHeight;
  freeSheet();
  const stops = sheetStops();
  pull = { ...pull, active: true, stops, height, y, now: height, trail: [{ y, time: pull.time }] };
  viewer.dataset.panel = "open";                // its whole content shows while it moves
  movePull(y, time);
}
function movePull(y, time) {
  const { stops } = pull;
  const low = stops[0];
  const high = stops[stops.length - 1];
  pull.now = Math.min(high.height, Math.max(low.height, pull.height + pull.y - y));
  const share = high.height > low.height ? (pull.now - low.height) / (high.height - low.height) : 1;
  holdSheet(pull.now, low.cut + (high.cut - low.cut) * share);
  pull.trail = [...pull.trail.filter((p) => time - p.time < 90), { y, time }];
}
function endPull(time) {
  const { active, stops, height, now, trail, y, time: begun } = pull;
  pull = null;
  if (!active) return;
  const first = trail[0];
  const last = trail[trail.length - 1];
  const speed = last.time > first.time && time - last.time < 80 ? (first.y - last.y) / (last.time - first.time) : 0;   // upwards, px per ms
  const quick = time - begun < 300 && Math.abs(y - last.y) > 9;      // a short push of the finger is enough
  const way = Math.abs(speed) > .25 ? Math.sign(speed) : quick ? Math.sign(y - last.y) : Math.abs(now - height) > 40 ? Math.sign(now - height) : 0;
  const nearest = (list) => list.reduce((best, stop) => Math.abs(stop.height - now) < Math.abs(best.height - now) ? stop : best);
  const ahead = stops.filter((stop) => way * (stop.height - height) > 1);
  const to = way && ahead.length ? nearest(ahead) : nearest(stops);
  if (to.name === "closed") lowerSheet(); else raiseSheet(to.name);
}

// What scrolls under the finger, when it still can in the direction of the finger
function scrolls(target, down) {
  for (let node = target; node && node !== panel; node = node.parentElement) {
    if (node.scrollHeight <= node.clientHeight + 1 || !/auto|scroll/.test(getComputedStyle(node).overflowY)) continue;
    if (down ? node.scrollTop > 0 : node.scrollTop + node.clientHeight < node.scrollHeight - 1) return true;
  }
  return false;
}

panel.addEventListener("touchstart", (event) => {
  if (!isPhone()) return;
  if (event.touches.length > 1) { if (pull) endPull(event.timeStamp); return; }
  const [touch] = event.touches;
  pull = { x0: touch.clientX, y0: touch.clientY, target: event.target, time: event.timeStamp };
}, { passive: true });
panel.addEventListener("touchmove", (event) => {
  if (!pull) return;
  const [touch] = event.touches;
  if (!pull.active) {
    const dx = touch.clientX - pull.x0;
    const dy = touch.clientY - pull.y0;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 3) return;
    if (Math.abs(dx) > Math.abs(dy)) { pull = null; return; }
    if (state.panel === "open" && scrolls(pull.target, dy > 0)) { pull = null; return; }
    startPull(pull.y0, event.timeStamp);
  }
  if (event.cancelable) event.preventDefault();  // neither the page nor the list moves with the sheet
  movePull(touch.clientY, event.timeStamp);
}, { passive: false });
["touchend", "touchcancel"].forEach((name) => panel.addEventListener(name, (event) => { if (pull) endPull(event.timeStamp); }));

// The same with a mouse in a narrow window
panel.addEventListener("pointerdown", (event) => {
  if (!isPhone() || event.pointerType === "touch" || event.button) return;
  if (!event.target.closest(".sheet-handle, .view__head, .tab-head") || event.target.closest("button:not(.sheet-handle), a")) return;
  pull = { y0: event.clientY, mouse: true, time: event.timeStamp };
});
window.addEventListener("pointermove", (event) => {
  if (!pull?.mouse) return;
  if (!pull.active) { if (Math.abs(event.clientY - pull.y0) < 4) return; startPull(pull.y0, event.timeStamp); }
  movePull(event.clientY, event.timeStamp);
});
window.addEventListener("pointerup", (event) => {
  if (!pull?.mouse) return;
  if (pull.active) { ignoreHandle = true; setTimeout(() => { ignoreHandle = false; }); }
  endPull(event.timeStamp);
});
let ignoreHandle = false;                      // the click that ends a mouse drag on the handle

/* ==========================================================================
   7. Actions
   ========================================================================== */

function focusView() {
  const section = $(`.panel > .view[data-view="${state.view}"]`);
  const field = !isPhone() && $(".form input.field", section);
  const target = field || $(".view__title, h2", section);
  if (!target) return;
  if (target !== field) target.tabIndex = -1;
  target.focus({ preventScroll: true });
  if (field && field.value) field.setSelectionRange(field.value.length, field.value.length);
}

function openView(view, from) {
  if (state.view === "stop" && !state.placing) opener = from || document.activeElement;
  if (["bookmarks", "save-bookmark"].includes(view)) startBookmark();
  update({ view, panel: "open", menu: null });
  focusView();
}

function closeView(panel = state.panel) {
  if (state.view === "save-bookmark") return openView("bookmarks");   // the form belongs to the list
  update({ view: "stop", placed: null, menu: null, panel });
  if (state.page === "stop") renderScene();
  returnFocus();
}

function returnFocus() {
  const target = opener && opener.isConnected ? opener : $("#viewer-title");
  opener = null;
  target.focus({ preventScroll: true });
}

function openMenu(name, from) {
  if (isPhone()) return openView(name, from);
  if (state.menu === name) return closeMenu();
  opener = from;
  update({ menu: name });
  $(`.menu[data-menu="${name}"] .menu__item`).focus();
}

function closeMenu() {
  if (!state.menu) return;
  update({ menu: null });
  returnFocus();
}

// The phone shows + in its panel, a wide screen beside the picture
const addButton = () => $(isPhone() ? ".panel > .control--add" : ".controls .control--add");

function toggleMainMenu(open = $("#main-menu").hidden) {
  const menu = $("#main-menu");
  (document.body.className === "viewer-page" ? document.body : $(".topbar")).append(menu);   // it hangs under its button
  menu.hidden = !open;
  $$('[data-action="main-menu"]').forEach((node) => node.setAttribute("aria-expanded", open));
}

const actions = {
  "main-menu"() { toggleMainMenu(); },
  "close-panel"() { if (isPhone()) return lowerSheet(); update({ panel: "closed", menu: null }); $(".namebar__open").focus(); },
  "open-panel"() { update({ panel: "open" }); $("#viewer-title").focus(); },
  "clear-locations"() {
    const field = $('.location-search [data-search="locations"]');
    field.value = "";
    renderMap();
    field.focus();
  },
  "toggle-sheet"() {
    if (ignoreHandle) return;
    if (state.panel === "open") lowerSheet(); else raiseSheet();
  },
  "close-view"() { closeView(); },
  "discard-annotation"() { clearDraft("annotation"); closeView(); },
  "discard-version"() { clearDraft("version"); closeView(); },
  back() { if (state.view !== "stop") closeView(); else location.hash = currentStop().back; },
  like() {
    const stop = currentStop();
    stop.liked = !stop.liked;
    stop.likes += stop.liked ? 1 : -1;
    renderLikes();
  },
  "close-note"() { state.note = null; renderScene(); renderAnnotations(); $("#viewer-title").focus(); },
  "start-placing"() {
    update({ view: "stop", tab: "annotations", menu: null, placing: true, shape: draft.shape, placed: draft.placed });
    if (draft.placed) renderScene();
    $(`[data-shape="${state.shape}"]`).focus();
  },
  "cancel-placing"() {
    Object.assign(draft, { placed: null, shape: "point" });
    update({ placing: false, placed: null, panel: isPhone() ? "closed" : state.panel });
    renderScene();
    addButton().focus();
  },
  "finish-placing"() {
    if (!state.placed) { $(".placing__hint").hidden = false; return; }   // an annotation needs its place on the picture
    opener = addButton();
    update({ placing: false });
    openView("new-annotation", opener);
  },
  "hide-markers"() {
    state.markersHidden = !state.markersHidden;
    renderScene();
    renderViewer();
    afterMenu();
  },
  "show-labels"() {
    state.labelsShown = !state.labelsShown;
    currentStop().annotations.forEach((a) => { delete a.label; });
    renderScene();
    renderAnnotations();
    renderViewer();
    afterMenu();
  },
  "zoom-in"() { zoomStep(1.5); },
  "zoom-out"() { zoomStep(1 / 1.5); },
  north() { glideTo(startCamera()); },
  "set-default-view"() {
    const rest = resting();
    if (rest.w) currentStop().start = { zoom: currentStop().start?.zoom || 1, x: (rest.width / 2 - rest.left - camera.x) / rest.w / camera.zoom, y: (rest.height / 2 - rest.top - camera.y) / rest.h / camera.zoom };
    afterMenu();
  },
  "set-default-zoom"() { currentStop().start = { ...currentStop().start, zoom: camera.zoom }; afterMenu(); },
  screenshot() { savePicture(); afterMenu(); },
  search() {
    if (state.page === "map" && !isPhone()) { update({ panel: "open" }); $('.location-search [data-search="locations"]').focus(); return; }
    toggleSearch(state.page === "location" ? "stops" : "locations");
  },
  "comment-notes"() {
    const node = $(".switch");
    node.setAttribute("aria-checked", node.getAttribute("aria-checked") !== "true");
    renderComments();
  },
  "sort-media"() { mediaList.sort = { null: "newest", newest: "oldest", oldest: null }[mediaList.sort]; renderMedia(); },
  "filter-media"() {                           // everything, then one kind after the other
    const kinds = [null, ...new Set(currentStop().media.map((m) => m.kind))];
    mediaList.kind = kinds[(kinds.indexOf(mediaList.kind) + 1) % kinds.length];
    renderMedia();
  },
  "add-reference"() { takeReference(); $("#note-reference").focus(); },
  "new-collection"() {                         // the app's own way to name one was never seen, so it gets the next number
    let number = 1;
    while (COLLECTIONS.some((c) => c.name === `Collection ${number}`)) number += 1;
    COLLECTIONS.splice(-1, 0, { name: `Collection ${number}`, count: 0, saved: [], isNew: true });
    renderChecks([...checkedCollections(), `Collection ${number}`]);
  },
  "choose-file"() { $("#media-file").click(); },
  "take-photo"() { $("#media-photo").click(); },
  "copy-link"() { navigator.clipboard?.writeText(location.href).catch(() => {}); afterMenu(); },
  shortcuts() {
    if (isPhone()) return;                     // a phone has no keyboard; what opens there was never seen
    const card = $(".shortcuts");
    card.hidden = !card.hidden;
    $('[data-action="shortcuts"]').setAttribute("aria-expanded", !card.hidden);
  },
  fullscreen() {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen?.().catch(() => {});
  },
};
function afterMenu() { if (state.menu) closeMenu(); else if (state.view !== "stop") closeView(); }

function showNote(key) {
  state.note = key;
  noteOf(key).hidden = false;
  state.markersHidden = false;
  if (isPhone()) update({ panel: "closed" }); else renderViewer();
  renderScene();
  renderAnnotations();
  $(".note-card [data-action]")?.focus({ preventScroll: true });
  reveal(placedNotes().find(({ note }) => note && keyOf(note) === key)?.path[0]);
}

function toggleSearch(name) {
  const open = state.search !== name;
  $$(`[data-search="${name}"]`).forEach((input) => { input.value = ""; });
  update({ search: open ? name : null, ...(open && isPhone() ? { panel: "open" } : {}) });
  if (state.page === "map") renderMap(); else renderLocation();
  const target = open ? $$(`[data-search="${name}"]`).find((input) => !!input.closest(".searchbar") === isPhone()) || $(`[data-search="${name}"]`) : null;
  (target || $$('[data-action="search"]').find((node) => node.offsetParent) || $("#viewer-title")).focus({ preventScroll: true });
}

/* What the forms add. It lives until the page is refreshed. */
function takeTag() {
  const field = $("#note-tags");
  const name = field.value.trim();
  if (name && !draft.tags.includes(name)) draft.tags.push(name);
  field.value = "";
  renderDraft();
}
function takeReference() {
  const [name, link] = [$("#note-reference"), $("#note-link")].map((field) => { const text = field.value.trim(); field.value = ""; return text; });
  if (name || link) draft.references.push({ name, link });
  renderDraft();
}
let added = 0;
function saveAnnotation() {
  takeTag();
  takeReference();
  added += 1;
  const { annotations } = currentStop();
  annotations.push({
    key: `added-${added}`, title: $("#note-title").value.trim(), text: $("#note-text").value.trim(),
    by: AUTHOR, date: dateText(), time: timeText(), tags: draft.tags, source: draft.references,
    ...(state.placed ? { path: state.placed, shape: state.placed.length > 1 ? state.shape : "point" } : {}),
  });
  $('[data-search="annotations"]').value = "";
  clearDraft("annotation");
  closeView(isPhone() ? "closed" : "open");
  renderAnnotations();
  reveal(annotations.at(-1).path?.[0]);
}
function saveBookmark() {
  const name = $("#bookmark-name").value.trim();
  if (!name) return $("#bookmark-name").focus();
  const chosen = checkedCollections();
  const rest = resting();
  const view = rest.w ? { zoom: camera.zoom, x: (rest.width / 2 - rest.left - camera.x) / rest.w / camera.zoom, y: (rest.height / 2 - rest.top - camera.y) / rest.h / camera.zoom } : null;
  COLLECTIONS.filter((c, i) => chosen.includes(c.name) || i === COLLECTIONS.length - 1).forEach((c) => { c.saved.push({ name, view, to: location.hash }); c.count += 1; });
  COLLECTIONS.forEach((c) => { delete c.isNew; });
  // Back in the list, the collection that holds it is open
  const index = COLLECTIONS.findIndex((c, i) => chosen.includes(c.name) || i === COLLECTIONS.length - 1);
  COLLECTIONS[index].open = true;
  openView("bookmarks");
  $(`[data-bookmark="${index} ${COLLECTIONS[index].saved.length - 1}"]`).scrollIntoView?.({ block: "nearest" });
}
function openBookmark([collection, item]) {
  const { to, view } = COLLECTIONS[collection].saved[item];
  const show = () => {
    if (!view) return;
    const rest = resting();
    glideTo({ zoom: view.zoom, x: rest.width / 2 - rest.left - view.x * rest.w * view.zoom, y: rest.height / 2 - rest.top - view.y * rest.h * view.zoom });
  };
  if (location.hash === to) { closeView(isPhone() ? "closed" : "open"); setTimeout(show, 240); }
  else { location.hash = to; setTimeout(show, 60); }
}
function postComment() {
  const field = $("#comment-text");
  const text = field.value.trim();
  if (!text) return field.focus();
  const { comments } = currentStop();
  const comment = { initials: initials(AUTHOR), by: AUTHOR, date: `${dateText()}, ${timeText()}`, text, likes: 0 };
  let place = comments.length;
  if (replyTo && comments.includes(replyTo)) {  // an answer stands below its comment and the answers before it
    comment.answers = replyTo.answers || replyTo;
    place = comments.indexOf(comment.answers) + 1;
    while (comments[place]?.answers === comment.answers) place += 1;
  }
  comments.splice(place, 0, comment);
  replyTo = null;
  field.value = "";
  renderComments();
  $$(".comment")[place]?.scrollIntoView?.({ block: "nearest" });
}
function addFiles(files) {
  const { media } = currentStop();
  [...files].forEach((file) => media.unshift({ kind: file.type.startsWith("image/") ? "Image" : "Document", title: file.name, date: `${dateText()}, ${timeText()}`, tags: [] }));
  if (!files.length) return;
  closeView("open");
  update({ tab: "media" });
  renderMedia();
}

// Screenshot: the part of the picture that is in view, as a PNG file
function savePicture() {
  const rest = resting();
  const address = /url\("?([^")]+)/.exec(getComputedStyle($(".picture")).backgroundImage)?.[1];
  if (!rest.w || !address) return;
  const image = new Image();
  image.onload = () => {
    const size = image.naturalWidth / rest.w / camera.zoom;
    const canvas = Object.assign(document.createElement("canvas"), { width: Math.round(rest.width * size), height: Math.round(rest.height * size) });
    canvas.getContext("2d").drawImage(image, (rest.left + camera.x) * size, (rest.top + camera.y) * size);
    canvas.toBlob((blob) => {
      const link = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: `${currentStop().name}.png` });
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 10000);
    });
  };
  image.src = address;
}

function checkAnnotation() {
  const form = $('[data-form="annotation"]');
  $(".pill--save", form).disabled = !form.checkValidity();
}

/* ==========================================================================
   8. Field Library
   ========================================================================== */
// What each type of the filter finds in a record
function textsOf(record) {
  const stops = (record.stops || []).map((s) => STOPS[s.to.split("/").pop()]);
  const all = (key) => stops.flatMap((s) => s[key]);
  return {
    location: [record.name, record.region, record.description],
    annotation: all("annotations").flatMap((a) => [a.title, a.text || ""]),
    media: all("media").map((m) => m.title),
    tags: [...all("annotations"), ...all("media")].flatMap((item) => (item.tags || []).map((name) => [name].flat()[0])),
    comments: all("comments").map((c) => c.text),
  };
}

function clearLibrary(what) {
  if (what === "search") { library.text = ""; $("#library-search").value = ""; }
  else {
    library.types.clear();
    $$(".filters__types input").forEach((box) => { box.checked = false; });
    Object.assign(library, { date: "any", year: null });
    $("#library-year").value = "";
  }
  renderLibrary();
  $("#library-search").focus();
}

function renderLibrary() {
  const year = (record) => new Date(record.date).getFullYear();
  const thisYear = new Date().getFullYear();
  const inDate = {
    any: () => true,
    "this-year": (r) => year(r) === thisYear,
    "since-last-year": (r) => year(r) >= thisYear - 1,
    year: (r) => year(r) === library.year,
  }[library.date];
  // As in the app: the types say what the search looks in, without a search they change nothing
  const query = library.text.trim();
  const found = (r) => !query || Object.entries(textsOf(r)).some(([type, texts]) => (library.types.size === 0 ? type === "location" : library.types.has(type)) && matches(query, ...texts));
  const rows = RECORDS.filter((r) => found(r) && inDate(r));
  if (library.sort) rows.sort((a, b) => (new Date(a.date) - new Date(b.date)) * (library.sort === "oldest" ? 1 : -1));
  const empty = query ? ["Nothing matches this search.", "Clear search", "search"] : ["No locations match these filters.", "Clear filters", "filters"];
  $("#record-list").innerHTML = !rows.length ? `<p class="records__empty">${empty[0]} <button type="button" data-clear-library="${empty[2]}">${empty[1]}</button></p>` : rows.map((r) => `
    <article class="record-item">
      <div class="record">
        <h2 class="record__name">${icon("map-pin", "icon--pin")}${escape(r.name)}</h2>
        <p class="record__region">${escape(r.region)}</p>
        <p class="record__description">${escape(r.description)}</p>
        <p class="record__date">${icon("calendar-plain")}${escape(r.date)}</p>
        <a class="record__map" href="#/map${placeOf(r.slug, "wide") ? `/${r.slug}` : ""}" aria-label="Show ${escape(r.name)} on the map">Map</a>
        <button type="button" class="record__more" aria-expanded="false" aria-label="More about ${escape(r.name)}" ${r.stops ? 'data-action-record="more"' : 'data-todo="show the stops of this record" disabled'}>${icon("chevron-down")}</button>
      </div>
      ${r.stops ? `<ul hidden>${r.stops.map((s) => stopRow(s)).join("")}</ul>` : ""}
    </article>`).join("");
  $("#record-count").textContent = `${rows.length} records`;
  $$("[data-date]").forEach((node) => {
    const on = node.dataset.date === library.date;
    node.classList.toggle("is-on", on);
    if (node.matches("button")) node.setAttribute("aria-pressed", on);
  });
  $("#library-sort").setAttribute("aria-label", library.sort ? `Sort by date, ${library.sort} first` : "Sort by date");
}

/* ==========================================================================
   9. Events
   ========================================================================== */
document.addEventListener("click", (event) => {
  const hit = (selector) => event.target.closest(selector);
  let node;
  if (!$("#main-menu").hidden && !hit('[data-action="main-menu"]') && (!hit("#main-menu") || hit("#main-menu a"))) toggleMainMenu(false);
  if ((node = hit("[data-language]"))) {
    language = node.dataset.language;
    $$("[data-language]").forEach((button) => button.setAttribute("aria-pressed", button === node));
    if (state.page === "map") renderMap();
    return;
  }
  if (state.menu && !hit(".menu") && !hit("[data-menu-button]")) update({ menu: null });
  if ((node = hit("[data-menu-button]"))) {
    if (state.page === "stop" || node.dataset.menuButton !== "add") openMenu(node.dataset.menuButton, node);
    return;                                    // what + opens on the map was never seen
  }
  if ((node = hit("[data-open]"))) return openView(node.dataset.open, node.closest(".menu") ? opener : node);
  if ((node = hit("[data-action]"))) return actions[node.dataset.action]();
  if (!state.placing && (node = hit("[data-note]"))) return showNote(node.dataset.note);
  if ((node = hit("[data-toggle-label]"))) {
    const note = noteOf(node.dataset.toggleLabel);
    note.label = !(note.label ?? state.labelsShown);
    renderScene();
    renderAnnotations();
    return $(`[data-toggle-label="${quoted(keyOf(note))}"]`)?.focus({ preventScroll: true });
  }
  if ((node = hit("[data-toggle-marker]"))) {
    const note = noteOf(node.dataset.toggleMarker);
    note.hidden = !note.hidden;
    renderScene();
    renderAnnotations();
    return $(`[data-toggle-marker="${quoted(keyOf(note))}"]`)?.focus({ preventScroll: true });
  }
  if ((node = hit("[data-reply]"))) {
    replyTo = currentStop().comments[node.dataset.reply];
    $("#comment-text").value = `@${replyTo.by} `;
    return $("#comment-text").focus();
  }
  if ((node = hit("[data-collection]"))) {
    const collection = COLLECTIONS[node.dataset.collection];
    collection.open = !collection.open;
    renderCollections();
    return $(`[data-collection="${node.dataset.collection}"]`).focus({ preventScroll: true });
  }
  if ((node = hit("[data-bookmark]"))) return openBookmark(node.dataset.bookmark.split(" "));
  if ((node = hit("[data-tab-button]"))) return update({ tab: node.dataset.tabButton, view: "stop", panel: "open" });
  if ((node = hit("[data-shape]"))) {
    const corners = node.dataset.shape !== "point" && state.shape !== "point";   // a line can become an area
    update({ shape: node.dataset.shape, placed: corners ? state.placed : null });
    Object.assign(draft, { placed: state.placed, shape: state.shape });
    return renderScene();
  }
  if ((node = hit("[data-like-comment]"))) {
    const comment = currentStop().comments[node.dataset.likeComment];
    comment.liked = !comment.liked;
    comment.likes += comment.liked ? 1 : -1;
    return renderComments();
  }
  if ((node = hit("[data-clear-library]"))) return clearLibrary(node.dataset.clearLibrary);
  if ((node = hit("[data-action-record]"))) {
    const list = node.closest(".record-item").querySelector("ul");
    list.hidden = !list.hidden;
    return node.setAttribute("aria-expanded", !list.hidden);
  }
  if (hit(".menu [data-todo], .sheet-menu [data-todo]")) return afterMenu();
  if (state.placing && hit(".picture")) return placePoint(event);
  // Tapping the picture lowers an open phone sheet
  if (isPhone() && state.panel === "open" && hit(".picture")) lowerSheet();
});

// A tap puts the point there, or adds the next corner of the line or the area
function placePoint(event) {
  const box = $(".picture").getBoundingClientRect();
  const point = { x: (event.clientX - box.left) / box.width, y: (event.clientY - box.top) / box.height };
  state.placed = state.shape === "point" ? [point] : [...(state.placed || []), point];
  Object.assign(draft, { placed: state.placed, shape: state.shape });
  renderScene();
}

document.addEventListener("submit", (event) => {
  event.preventDefault();                      // nothing leaves this page
  ({ annotation: saveAnnotation, bookmark: saveBookmark, comment: postComment }[event.target.dataset.form] || closeView)();
});

document.addEventListener("input", (event) => {
  const input = event.target;
  if (input.closest('[data-form="annotation"]')) checkAnnotation();
  if (input.dataset.search === "annotations") renderAnnotations();
  if (input.dataset.search === "media") renderMedia();
  if (input.dataset.search === "locations") renderMap();
  if (input.dataset.search === "stops") renderLocation();
  if (input.id === "comment-text" && !input.value) replyTo = null;
  if (input.id === "library-search") { library.text = input.value; renderLibrary(); }
});

$(".filters__types").addEventListener("change", (event) => {
  library.types[event.target.checked ? "add" : "delete"](event.target.value);
  renderLibrary();
});
$(".filters__dates").addEventListener("click", (event) => {
  const chip = event.target.closest("button[data-date]");
  if (chip) { library.date = chip.dataset.date; $("#library-year").value = ""; renderLibrary(); }
});
$("#library-year").addEventListener("change", (event) => {
  if (!event.target.value) return;
  Object.assign(library, { date: "year", year: Number(event.target.value) });
  renderLibrary();
});
$("#library-sort").addEventListener("click", () => {
  library.sort = { null: "newest", newest: "oldest", oldest: null }[library.sort];
  renderLibrary();
});

["#media-file", "#media-photo"].forEach((id) => $(id).addEventListener("change", (event) => { addFiles(event.target.files); event.target.value = ""; }));

document.addEventListener("keydown", (event) => {
  const { key } = event;
  const typing = event.target.matches?.("input:not([type=checkbox]), textarea, select");
  if (key === "Escape") return onEscape();
  if (key === "Enter" && event.target.id === "note-tags") { event.preventDefault(); return takeTag(); }
  if (key === "Enter" && ["note-reference", "note-link"].includes(event.target.id)) { event.preventDefault(); return takeReference(); }
  if (key === "Backspace" && event.target.id === "note-tags" && !event.target.value && draft.tags.length) { draft.tags.pop(); return renderDraft(); }
  if (key === "Enter" && event.target.dataset?.search === "locations") {
    const first = searchText("locations") && $("#location-list a");
    if (first) location.hash = first.getAttribute("href");
    return;
  }
  if (event.target.matches?.(".sheet-handle") && ["ArrowUp", "ArrowDown"].includes(key)) {
    event.preventDefault();
    if (key === "ArrowUp") raiseSheet(); else lowerSheet();
    return;
  }
  // Arrow keys inside a menu or the tabs
  const menu = event.target.closest?.(".menu");
  if (menu && ["ArrowDown", "ArrowUp"].includes(key)) {
    const items = $$(".menu__item", menu);
    const next = items.indexOf(document.activeElement) + (key === "ArrowDown" ? 1 : -1);
    items[(next + items.length) % items.length].focus();
    return event.preventDefault();
  }
  if (event.target.matches?.('[role="tab"]') && ["ArrowRight", "ArrowLeft"].includes(key)) {
    const tabs = $$('[role="tab"]');
    const next = tabs[(tabs.indexOf(event.target) + (key === "ArrowRight" ? 1 : 2)) % 3];
    update({ tab: next.dataset.tabButton });
    return next.focus();
  }
  if (typing || event.ctrlKey || event.metaKey || event.altKey || document.body.className !== "viewer-page") return;
  // The letters written in the app's own menus and shortcut list
  const letter = key.toLowerCase();
  if (letter === "f") return actions.fullscreen();
  if (letter === "o" && !(state.page === "map" && isPhone())) return actions[state.panel === "open" ? "close-panel" : "open-panel"]();
  if (key === "+" || key === "=") return actions["zoom-in"]();
  if (key === "-") return actions["zoom-out"]();
  if (key === "/" && state.page === "map") { event.preventDefault(); if (!state.search) actions.search(); return; }
  if (state.page !== "stop" || state.placing) return;
  if (letter === "l") actions["show-labels"]();
  if (letter === "p") actions.screenshot();
  if (letter === "n") { event.preventDefault(); actions["start-placing"](); }
  if (letter === "m") { event.preventDefault(); openView("add-media", addButton()); }
  if (letter === "h") actions["hide-markers"]();
  if (letter === "u") actions["copy-link"]();
});

function onEscape() {
  if (!$("#main-menu").hidden) {
    toggleMainMenu(false);
    return $$('[data-action="main-menu"]').find((node) => node.offsetParent)?.focus();
  }
  if (document.body.className !== "viewer-page") return;
  if (state.menu) return closeMenu();
  if (state.search) return toggleSearch(state.search);
  if (state.placing) return actions["cancel-placing"]();
  if (!$(".shortcuts").hidden) return actions.shortcuts();
  if (state.page === "stop" && state.view !== "stop") return closeView();
  if (state.note) return actions["close-note"]();
  if (state.panel === "open" && !(state.page === "map" && isPhone())) actions["close-panel"]();
}

/* ==========================================================================
   10. Start
   ========================================================================== */
$$("[data-menu-items]").forEach((node) => {
  const inMenu = node.matches(".menu");
  const role = (item) => !inMenu ? "" : ["hide-markers", "show-labels"].includes(item.action) ? ' role="menuitemcheckbox"' : ' role="menuitem"';
  node.innerHTML = MENUS[node.dataset.menuItems].map((item) => item === "rule" ? '<div class="menu__rule"></div>' : `
    <button type="button" class="menu__item"${role(item)}${item.action ? ` data-action="${item.action}"` : ""}${item.open ? ` data-open="${item.open}"` : ""}${item.todo ? ` data-todo="${item.todo}"` : ""}>${icon(item.icon, item.kind)}${item.label}</button>`).join("");
});
$("#library-year").innerHTML = '<option value=""></option>' + [...new Set(RECORDS.map((r) => new Date(r.date).getFullYear()))].map((y) => `<option>${y}</option>`).join("");
window.addEventListener("hashchange", () => {
  readAddress();
  $$("h1").find((title) => !title.closest("[hidden]")).focus({ preventScroll: true });
  window.scrollTo(0, 0);
});
window.matchMedia("(max-width: 767.98px)").addEventListener("change", changeLayout);
readAddress();
