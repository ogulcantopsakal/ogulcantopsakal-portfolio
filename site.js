const EXTS = ["jpg", "jpeg", "png", "webp"];

const ICONS = {
  linkedin:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10v7M7 7h.01M11 17v-4a2 2 0 1 1 4 0v4M11 13v4"/></svg>',
  github:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18c-4 1.2-4-2-5-2m10 4v-3a3 3 0 0 0-.8-2.2c2.6-.3 5.3-1.3 5.3-5.8a4.4 4.4 0 0 0-1.2-3 4 4 0 0 0-.1-3.1s-1-.3-3.2 1.2a11 11 0 0 0-5.8 0C6.9 2.6 5.9 2.9 5.9 2.9a4 4 0 0 0-.1 3.1 4.4 4.4 0 0 0-1.2 3c0 4.5 2.7 5.5 5.3 5.8A3 3 0 0 0 9 16.8V20"/></svg>',
  mail:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4 7 8 6 8-6"/></svg>',
};

// Motion timings come from the CSS tunables in styles.css :root.
function motionMs(name) {
  return parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name)) || 0;
}

// Top-level pieces that enter on their own; nested ones ride with their parent.
const REVEAL =
  ".lead, .facts, .filters, .page-title, .project-meta, .project-note, .project-stats, .store-links, " +
  ".group-heading, .index-heading, .entry, .block, .back, #main > .empty-note, .filter-empty";

const revealer = new IntersectionObserver(
  (records) => {
    const step = motionMs("--t-step");
    const cap = motionMs("--t-cap");
    let order = 0;
    for (const record of records) {
      if (!record.isIntersecting) continue;
      revealer.unobserve(record.target);
      record.target.style.setProperty("--d", `${Math.min(order * step, cap)}ms`);
      record.target.classList.add("in");
      order += 1;
    }
  },
  { rootMargin: "0px 0px -6% 0px" }
);

function reveal(element) {
  element.classList.add("reveal");
  element.classList.remove("in");
  revealer.unobserve(element);
  revealer.observe(element);
}

function revealIn(root) {
  root.querySelectorAll(REVEAL).forEach(reveal);
}

function headOk(url) {
  return fetch(url, { method: "HEAD" }).then(
    (res) => (res.ok ? url : null),
    () => null
  );
}

async function firstExisting(paths) {
  const found = await Promise.all(paths.map(headOk));
  return found.find(Boolean) || null;
}

function loadImage(src) {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve(src);
    image.onerror = () => resolve(null);
    image.src = src;
  });
}

async function findCover(slug) {
  for (const name of ["cover", "01"]) {
    for (const ext of ["png", "jpg", "jpeg", "webp"]) {
      const src = await loadImage(`images/${slug}/${name}.${ext}`);
      if (src) return src;
    }
  }
  return null;
}

async function galleryPaths(slug) {
  const base = `images/${slug}/`;
  const first = await firstExisting(EXTS.map((ext) => `${base}01.${ext}`));
  if (!first) return [];
  const ext = first.slice(first.lastIndexOf(".") + 1);
  const images = [first];
  let index = 2;
  while (index <= 48) {
    const urls = [];
    for (let number = index; number <= Math.min(index + 11, 48); number += 1) {
      urls.push(`${base}${String(number).padStart(2, "0")}.${ext}`);
    }
    const found = await Promise.all(urls.map(headOk));
    const missing = found.indexOf(null);
    images.push(...(missing === -1 ? found : found.slice(0, missing)));
    if (missing !== -1) break;
    index += 12;
  }
  return images;
}

function sectionFor(slug) {
  return SITE.sections.find((section) => section.projects.includes(slug));
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function isLocal() {
  return location.hostname === "127.0.0.1" || location.hostname === "localhost";
}

function publicSections() {
  return SITE.sections.filter((section) => section.projects.length > 0);
}

// The menu: groups of sections (Work, Personal). A section in no group becomes its own group.
function allGroups() {
  const listed = new Set();
  const groups = (SITE.groups || []).map((group) => {
    const sections = group.sections
      .map((id) => SITE.sections.find((section) => section.id === id))
      .filter(Boolean);
    sections.forEach((section) => listed.add(section.id));
    return { id: group.id, title: group.title, sections };
  });
  for (const section of SITE.sections) {
    if (!listed.has(section.id)) groups.push({ id: section.id, title: section.title, sections: [section] });
  }
  return groups;
}

function publicGroups() {
  return allGroups()
    .map((group) => ({ ...group, sections: group.sections.filter((section) => section.projects.length > 0) }))
    .filter((group) => group.sections.length > 0);
}

function groupOfSection(sectionId) {
  return allGroups().find((group) => group.sections.some((section) => section.id === sectionId));
}

function projectBlocks(project, galleryHtml) {
  const rows = [];
  const paragraphs = (project.summary || "")
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter((text) => text && !text.startsWith("Keywords"));
  if (paragraphs.length) {
    rows.push(["Description", paragraphs.map((text) => `<p>${escapeHtml(text)}</p>`).join("")]);
  }
  rows.push(["Gallery", galleryHtml]);

  return rows
    .map(
      ([label, body]) => `
      <section class="block">
        <h2>${label}</h2>
        <div>${body}</div>
      </section>`
    )
    .join("");
}

function renderChrome(currentGroupId) {
  const nav = document.querySelector("#nav");
  nav.innerHTML = publicGroups()
    .map((group) => {
      const current = group.id === currentGroupId ? ' aria-current="page"' : "";
      return `<a href="#/${group.id}"${current}>${escapeHtml(group.title)}</a>`;
    })
    .join("");

  const social = document.querySelector("#social");
  social.innerHTML = `
    <a class="social-link" href="${SITE.links.linkedin}" aria-label="LinkedIn">${ICONS.linkedin}</a>
    <a class="social-link github" href="${SITE.links.github}" aria-label="GitHub">${ICONS.github}</a>
    <a class="social-link mail" href="mailto:${SITE.links.email}" aria-label="Email">${ICONS.mail}</a>
  `;
}

function platformsOf(project) {
  return (project.platform || "")
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
}

function entryMarkup(slug) {
  const project = SITE.projects[slug];
  const studio = studioName(project.role);
  const platforms = platformsOf(project);
  const detail = [project.year, platforms.join(" / ")].filter(Boolean).join(" · ");
  const meta = [
    studio ? `<span class="studio">${escapeHtml(studio)}</span>` : "",
    detail ? `<span class="year">${escapeHtml(detail)}</span>` : "",
  ].join("");
  return `
    <a class="entry" href="#/${slug}" data-title="${escapeHtml(project.title)}" data-studio="${escapeHtml(studio)}" data-year="${escapeHtml(project.year || "")}" data-platform="${escapeHtml(platforms.map((name) => `|${name}|`).join(""))}">
      <span class="entry-cover placeholder" data-frame="${slug}"></span>
      <span class="entry-title">${escapeHtml(project.title)}</span>
      <span class="entry-meta">${meta}</span>
      ${project.stats ? `<span class="entry-stats">${escapeHtml(project.stats)}</span>` : ""}
    </a>`;
}

const BACKDROP_MIN = 232;

async function cutout(src) {
  const image = new Image();
  image.src = src;
  await image.decode();
  const scale = Math.min(1, 640 / image.naturalHeight);
  const width = Math.round(image.naturalWidth * scale);
  const height = Math.round(image.naturalHeight * scale);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  context.drawImage(image, 0, 0, width, height);
  const frame = context.getImageData(0, 0, width, height);
  const px = frame.data;
  const isBackdrop = (p) =>
    px[p * 4] > BACKDROP_MIN && px[p * 4 + 1] > BACKDROP_MIN && px[p * 4 + 2] > BACKDROP_MIN;

  const cleared = new Uint8Array(width * height);
  const stack = [];
  for (let x = 0; x < width; x += 1) stack.push(x, (height - 1) * width + x);
  for (let y = 0; y < height; y += 1) stack.push(y * width, y * width + width - 1);
  while (stack.length) {
    const p = stack.pop();
    if (cleared[p] || !isBackdrop(p)) continue;
    cleared[p] = 1;
    px[p * 4 + 3] = 0;
    const x = p % width;
    if (x > 0) stack.push(p - 1);
    if (x < width - 1) stack.push(p + 1);
    if (p >= width) stack.push(p - width);
    if (p < width * (height - 1)) stack.push(p + width);
  }

  let left = width, right = 0, top = height, bottom = 0;
  for (let p = 0; p < width * height; p += 1) {
    if (cleared[p]) continue;
    const x = p % width;
    const y = (p - x) / width;
    const edge =
      (x > 0 && cleared[p - 1]) || (x < width - 1 && cleared[p + 1]) ||
      (y > 0 && cleared[p - width]) || (y < height - 1 && cleared[p + width]);
    if (edge) {
      const lightest = Math.min(px[p * 4], px[p * 4 + 1], px[p * 4 + 2]);
      px[p * 4 + 3] = 255 - lightest;
      px[p * 4] = px[p * 4 + 1] = px[p * 4 + 2] = 0;
    }
    if (x < left) left = x;
    if (x > right) right = x;
    if (y < top) top = y;
    if (y > bottom) bottom = y;
  }
  if (right <= left || bottom <= top) return src;

  context.putImageData(frame, 0, 0);
  const cropped = document.createElement("canvas");
  cropped.width = right - left + 1;
  cropped.height = bottom - top + 1;
  cropped.getContext("2d").drawImage(canvas, -left, -top);
  const blob = await new Promise((resolve) => cropped.toBlob(resolve, "image/png"));
  return blob ? URL.createObjectURL(blob) : src;
}

const cutouts = new Map();

function cutoutFor(slug) {
  if (!cutouts.has(slug)) {
    cutouts.set(
      slug,
      findCover(slug).then((src) => (src ? cutout(src).catch(() => src) : null))
    );
  }
  return cutouts.get(slug);
}

function loadCovers(slugs) {
  for (const slug of slugs) {
    cutoutFor(slug).then((src) => {
      if (!src) return;
      const frame = document.querySelector(`[data-frame="${slug}"]`);
      if (!frame) return;
      const image = new Image();
      image.alt = "";
      image.onload = () => frame.classList.add("ready");
      image.src = src;
      frame.classList.remove("placeholder");
      frame.replaceChildren(image);
    });
  }
}

// heading: h1, h2, h3, or "" for a block whose group heading already names it.
function indexMarkup(section, heading = "h2", lead = "") {
  const entries = section.projects.map((slug) => entryMarkup(slug)).join("");
  const title = `
        <a href="#/${section.id}">${escapeHtml(section.title)}</a>
        <span class="count">${section.projects.length}</span>`;
  const headingHtml = heading ? `<${heading} class="index-heading">${title}</${heading}>` : "";
  return `
    <section class="index-block" id="${section.id}">
      ${headingHtml}
      ${lead}
      <div class="index">${entries}</div>
    </section>`;
}

// A group with one section shows that section's games right under the group heading.
function groupMarkup(group, heading = "h2", lead = "") {
  const single = group.sections.length === 1;
  const inner = heading === "h1" ? "h2" : "h3";
  return `
    <section class="group" id="group-${group.id}">
      <${heading} class="group-heading"><a href="#/${group.id}">${escapeHtml(group.title)}</a></${heading}>
      ${lead}
      ${group.sections.map((section) => indexMarkup(section, single ? "" : inner)).join("")}
    </section>`;
}

function studiosOf(slugs) {
  return [...new Set(slugs.map((slug) => studioName(SITE.projects[slug].role)).filter(Boolean))];
}

function allPlatforms(slugs) {
  return [...new Set(slugs.flatMap((slug) => platformsOf(SITE.projects[slug])))];
}

function yearsOf(slugs) {
  return [...new Set(slugs.map((slug) => SITE.projects[slug].year).filter(Boolean))].sort().reverse();
}

function factsMarkup(groups) {
  const slugs = groups.flatMap((group) => group.sections.flatMap((section) => section.projects));
  const facts = [
    [slugs.length, "Games"],
    ...groups.flatMap((group) =>
      group.sections.length === 1
        ? [[group.sections[0].projects.length, group.title]]
        : group.sections.map((section) => [section.projects.length, section.title])
    ),
    [studiosOf(slugs).filter((name) => name !== PERSONAL).length, "Studios"],
  ];
  return `
    <dl class="facts">
      ${facts
        .map(([value, label]) => `<div><dt>${escapeHtml(label)}</dt><dd>${value}</dd></div>`)
        .join("")}
    </dl>`;
}

function chipGroup(name, label, values) {
  const chips = ["", ...values]
    .map(
      (value) =>
        `<button type="button" class="chip" data-filter="${name}" data-value="${escapeHtml(value)}" aria-pressed="${value === ""}">${escapeHtml(value || "All")}</button>`
    )
    .join("");
  return `<div class="chip-group" role="group" aria-label="${label}"><span class="chip-label">${label}</span><div class="chips">${chips}</div></div>`;
}

function filtersMarkup(slugs) {
  const platforms = allPlatforms(slugs);
  return `
    <div class="filters">
      <label class="search"><span>Search</span><input type="search" placeholder="Game name" aria-label="Search games"></label>
      ${chipGroup("studio", "Studio", studiosOf(slugs))}
      ${platforms.length > 1 ? chipGroup("platform", "Platform", platforms) : ""}
      ${chipGroup("year", "Year", yearsOf(slugs))}
    </div>
    <p class="filter-empty" hidden>No games match.</p>`;
}

const filters = { studio: "", platform: "", year: "", query: "" };

function syncChips() {
  for (const chip of document.querySelectorAll("#main .chip")) {
    chip.setAttribute("aria-pressed", String(filters[chip.dataset.filter] === chip.dataset.value));
  }
}

// Show or hide an element; one that comes back enters again instead of popping in.
function setShown(element, shown, entering = element) {
  const wasHidden = element.hidden;
  element.hidden = !shown;
  if (shown && wasHidden && entering) reveal(entering);
}

// replay: every shown card enters again (after a chip change faded them all out).
function applyFilters({ replay = false } = {}) {
  const main = document.querySelector("#main");
  let shown = 0;
  for (const block of main.querySelectorAll(".index-block:not(.about)")) {
    let visible = 0;
    for (const entry of block.querySelectorAll(".entry")) {
      const match =
        (!filters.query || entry.dataset.title.toLowerCase().includes(filters.query)) &&
        (!filters.studio || entry.dataset.studio === filters.studio) &&
        (!filters.platform || entry.dataset.platform.includes(`|${filters.platform}|`)) &&
        (!filters.year || entry.dataset.year === filters.year);
      setShown(entry, match);
      if (match && replay) reveal(entry);
      if (match) visible += 1;
    }
    setShown(block, visible > 0, block.querySelector(".index-heading"));
    const count = block.querySelector(".count");
    if (count) count.textContent = visible;
    shown += visible;
  }
  for (const group of main.querySelectorAll(".group")) {
    const any = [...group.querySelectorAll(".index-block")].some((block) => !block.hidden);
    setShown(group, any, group.querySelector(".group-heading"));
  }
  syncChips();
  const empty = main.querySelector(".filter-empty");
  if (empty) setShown(empty, shown === 0);
}

// Chip change: the chip answers at once, the cards fade out together, then the matches enter.
let filterTimer = 0;

function refilter() {
  const main = document.querySelector("#main");
  syncChips();
  clearTimeout(filterTimer);
  main.classList.add("filtering");
  filterTimer = setTimeout(() => {
    main.classList.remove("filtering");
    applyFilters({ replay: true });
  }, motionMs("--t-exit"));
}

let renderToken = 0;

function renderHome() {
  renderToken += 1;
  document.title = SITE.name;
  renderChrome("");
  const groups = publicGroups();
  const indexes = groups.map((group) => groupMarkup(group)).join("");
  const blocks = SITE.welcome.blocks
    .map(
      (block) => `
      <section class="block">
        <h2>${escapeHtml(block.label)}</h2>
        <div>${block.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}</div>
      </section>`
    )
    .join("");

  const sections = publicSections();
  filters.studio = "";
  filters.platform = "";
  filters.year = "";
  filters.query = "";
  document.querySelector("#main").innerHTML = `
    <h1 class="lead">Unity game developer, building gameplay systems since 2021.</h1>
    ${factsMarkup(groups)}
    ${filtersMarkup(sections.flatMap((section) => section.projects))}
    ${indexes}
    <section class="index-block about">
      <h2 class="index-heading">About</h2>
      <div class="blocks">${blocks}</div>
    </section>
  `;
  revealIn(document.querySelector("#main"));
  loadCovers(sections.flatMap((section) => section.projects));
}

function studioName(role) {
  if (!role || role.startsWith("Mobile")) return "";
  return role.split(" · ")[0];
}

function renderGroup(group) {
  renderToken += 1;
  document.title = `${group.title} — ${SITE.name}`;
  renderChrome(group.id);
  filters.studio = "";
  filters.platform = "";
  filters.year = "";
  filters.query = "";
  const slugs = group.sections.flatMap((section) => section.projects);
  const filterBar = slugs.length > 1 ? filtersMarkup(slugs) : "";
  document.querySelector("#main").innerHTML = `
    ${groupMarkup(group, "h1", filterBar)}
    <a class="back" href="#/">← Home</a>
  `;
  revealIn(document.querySelector("#main"));
  loadCovers(slugs);
}

function renderSection(section) {
  renderToken += 1;
  const group = groupOfSection(section.id);
  document.title = `${section.title} — ${SITE.name}`;
  renderChrome(group ? group.id : section.id);
  const empty = section.projects.length
    ? ""
    : `<p class="empty-note">No pages in this section yet. Add them in the editor.</p>`;

  filters.studio = "";
  filters.platform = "";
  filters.year = "";
  filters.query = "";
  const filterBar = section.projects.length > 1 ? filtersMarkup(section.projects) : "";
  document.querySelector("#main").innerHTML = `
    ${section.projects.length ? indexMarkup(section, "h1", filterBar) : `<h1 class="page-title">${escapeHtml(section.title)}</h1>`}
    ${empty}
    ${group && group.sections.length > 1 ? `<a class="back" href="#/${group.id}">← ${escapeHtml(group.title)}</a>` : `<a class="back" href="#/">← Home</a>`}
  `;
  revealIn(document.querySelector("#main"));
  loadCovers(section.projects);
}

const STORES = [
  ["ios", "App Store"],
  ["android", "Google Play"],
];

const PERSONAL = "Personal";

function playPath(project) {
  const play = project.play || "";
  return /^https:\/\/[a-z0-9.-]+(\/[\w\-./]*)?$/i.test(play) ? play : "";
}

function storeLinks(project) {
  const links = STORES.filter(([key]) => /^https:\/\//.test(project[key] || "")).map(
    ([key, label]) =>
      `<a class="store-link" href="${escapeHtml(project[key])}" target="_blank" rel="noopener">${label}<span aria-hidden="true">↗</span></a>`
  );
  const play = playPath(project);
  if (play) {
    links.unshift(
      `<a class="store-link play-link" href="${escapeHtml(play)}" target="_blank" rel="noopener">Play in browser<span aria-hidden="true">↗</span></a>`
    );
  }
  return links.length ? `<p class="store-links">${links.join("")}</p>` : "";
}

async function renderProject(slug) {
  const token = (renderToken += 1);
  const project = SITE.projects[slug];
  const section = sectionFor(slug);
  const group = section ? groupOfSection(section.id) : null;
  document.title = `${project.title} — ${SITE.name}`;
  renderChrome(group ? group.id : "");
  // A one-section group is the page people know, so go back there.
  const backTo =
    group && group.sections.length === 1 ? { id: group.id, title: group.title } : section;
  const back = backTo
    ? `<a class="back" href="#/${backTo.id}">← ${escapeHtml(backTo.title)}</a>`
    : `<a class="back" href="#/">← Home</a>`;
  const credit = [studioName(project.role), platformsOf(project).join(" / "), project.year].filter(Boolean);
  const main = document.querySelector("#main");
  const paint = (gallery) => {
    main.innerHTML = `
      <h1 class="page-title">${escapeHtml(project.title)}</h1>
      ${credit.length ? `<p class="project-meta">${credit.map((part) => escapeHtml(part)).join(" · ")}</p>` : ""}
      ${studioName(project.role) === PERSONAL ? `<p class="project-note">Personal project, made on my own time. Not affiliated with any studio or employer.</p>` : ""}
      ${project.stats ? `<p class="project-stats">${escapeHtml(project.stats)}</p>` : ""}
      ${storeLinks(project)}
      <div class="blocks project-copy">${projectBlocks(project, gallery)}</div>
      ${back}
    `;
    revealIn(main);
  };

  paint(`<p class="empty-note">Loading images…</p>`);
  const images = await galleryPaths(slug);
  if (token !== renderToken) return;
  const gallery = images.length
    ? `<div class="gallery">${images
        .map(
          (src) =>
            `<button type="button" class="shot" data-full="${escapeHtml(src)}"><img src="${escapeHtml(src)}" alt="${escapeHtml(project.title)}" decoding="async"></button>`
        )
        .join("")}</div>`
    : `<p class="empty-note">Add the pictures for this page to <code>images/${slug}/</code>. Use <code>cover.jpg</code> for the card and <code>01.jpg</code>, <code>02.jpg</code>, and so on for the page. png and webp work too.</p>`;
  // Swap only the gallery so the page that already entered does not enter again.
  const holder = main.querySelector(".project-copy .block:last-child > div");
  holder.innerHTML = gallery;
  const loaded = holder.firstElementChild;
  loaded.classList.add("reveal", "in");
  loaded.style.setProperty("--d", "0ms");
  for (const image of holder.querySelectorAll(".shot img")) {
    if (image.complete && image.naturalWidth) image.classList.add("loaded");
  }
}

const MOVED = { "mobile-releases": "releases", "mobile-prototypes": "prototypes", "side-projects": "personal" };

function route() {
  const path = (location.hash.replace(/^#\/?/, "") || "").split("/")[0];
  if (MOVED[path]) {
    location.replace(`#/${MOVED[path]}`);
    return;
  }
  if (!path || path === "image-todo") {
    renderHome();
    return;
  }
  const group = publicGroups().find((item) => item.id === path);
  if (group) {
    renderGroup(group);
    return;
  }
  const section = SITE.sections.find((item) => item.id === path);
  if (section) {
    if (!section.projects.length && !isLocal()) {
      renderHome();
      return;
    }
    renderSection(section);
    return;
  }
  if (SITE.projects[path]) {
    renderProject(path);
    return;
  }
  renderHome();
}

const lightbox = document.querySelector(".lightbox");
const lightboxTrack = lightbox.querySelector(".lightbox-track");
const lightboxSlides = [...lightbox.querySelectorAll(".lightbox-slide img")];
const lightboxImage = lightbox.querySelector(".lightbox-current");
const lightboxCount = lightbox.querySelector(".lightbox-count");
let lightboxShots = [];
let lightboxIndex = 0;

let lightboxScroll = 0;
let swipe = null;
let ignoreLightboxClick = false;
const SWIPE_DISTANCE = 56;
const TRACK_CENTER = "translateX(-33.333%)";

function shotAt(offset) {
  const index = (lightboxIndex + offset + lightboxShots.length) % lightboxShots.length;
  return lightboxShots[index];
}

function placeTrack(transform) {
  lightboxTrack.style.transform = transform;
}

function paintSlides() {
  [-1, 0, 1].forEach((offset, position) => {
    const shot = shotAt(offset);
    const image = lightboxSlides[position];
    image.src = shot.dataset.full;
    image.alt = offset === 0 ? shot.querySelector("img").alt : "";
  });
  lightboxCount.textContent = `${lightboxIndex + 1} / ${lightboxShots.length}`;
  lightbox.classList.toggle("single", lightboxShots.length < 2);
}

let lightboxCloseTimer = 0;

function closeLightbox() {
  if (!lightbox.open || lightbox.classList.contains("closing")) return;
  lightbox.classList.add("closing");
  lightboxCloseTimer = setTimeout(() => {
    lightbox.classList.remove("closing");
    lightbox.close();
  }, motionMs("--t-exit"));
}

function showLightbox(index) {
  clearTimeout(lightboxCloseTimer);
  lightbox.classList.remove("closing");
  lightboxIndex = (index + lightboxShots.length) % lightboxShots.length;
  lightbox.classList.add("instant");
  paintSlides();
  placeTrack(TRACK_CENTER);
  if (!lightbox.open) {
    lightboxScroll = window.scrollY;
    lightbox.showModal();
  }
  requestAnimationFrame(() => {
    requestAnimationFrame(() => lightbox.classList.remove("instant"));
  });
}

function slideLightbox(direction) {
  lightbox.classList.remove("dragging");
  void lightboxTrack.offsetWidth;
  if (!direction) {
    placeTrack(TRACK_CENTER);
    return;
  }
  placeTrack(direction > 0 ? "translateX(-66.666%)" : "translateX(0)");
  const finish = (event) => {
    if (event && event.target !== lightboxTrack) return;
    lightboxTrack.removeEventListener("transitionend", finish);
    showLightbox(lightboxIndex + direction);
  };
  lightboxTrack.addEventListener("transitionend", finish);
}

lightbox.addEventListener("close", () => {
  clearTimeout(lightboxCloseTimer);
  lightbox.classList.remove("closing");
  placeTrack(TRACK_CENTER);
  window.scrollTo({ top: lightboxScroll, behavior: "instant" });
});

lightbox.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeLightbox();
});

// Gallery shots fade in as each one arrives instead of popping in.
document.addEventListener(
  "load",
  (event) => {
    if (event.target.matches?.(".shot img")) event.target.classList.add("loaded");
  },
  true
);
document.addEventListener(
  "error",
  (event) => {
    if (event.target.matches?.(".shot img")) event.target.classList.add("loaded");
  },
  true
);

lightbox.addEventListener("pointerdown", (event) => {
  if (!lightbox.open || event.target.closest("button") || lightboxShots.length < 2) return;
  swipe = { id: event.pointerId, x: event.clientX, y: event.clientY };
  lightbox.setPointerCapture(event.pointerId);
});

lightbox.addEventListener("pointermove", (event) => {
  if (!swipe || event.pointerId !== swipe.id) return;
  const dx = event.clientX - swipe.x;
  const dy = event.clientY - swipe.y;
  if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(dy)) return;
  lightbox.classList.add("dragging");
  placeTrack(`translateX(calc(-33.333% + ${dx}px))`);
});

function endSwipe(event, commit) {
  if (!swipe || event.pointerId !== swipe.id) return;
  const dx = event.clientX - swipe.x;
  swipe = null;
  if (commit && Math.abs(dx) > 10) ignoreLightboxClick = true;
  const direction = commit && dx <= -SWIPE_DISTANCE ? 1 : commit && dx >= SWIPE_DISTANCE ? -1 : 0;
  lightbox.classList.remove("dragging");

  if (!direction) {
    void lightboxTrack.offsetWidth;
    placeTrack(TRACK_CENTER);
    return;
  }

  const width = lightbox.querySelector(".lightbox-viewport").clientWidth;
  const parked = direction > 0 ? dx + width : dx - width;
  lightbox.classList.add("instant");
  lightboxIndex = (lightboxIndex + direction + lightboxShots.length) % lightboxShots.length;
  paintSlides();
  placeTrack(`translateX(calc(-33.333% + ${parked}px))`);
  void lightboxTrack.offsetWidth;
  requestAnimationFrame(() => {
    lightbox.classList.remove("instant");
    placeTrack(TRACK_CENTER);
  });
}

lightbox.addEventListener("pointerup", (event) => endSwipe(event, true));
lightbox.addEventListener("pointercancel", (event) => endSwipe(event, false));

let galleryDrag = null;
let ignoreGalleryClick = false;

document.addEventListener("pointerdown", (event) => {
  const gallery = event.target.closest(".gallery");
  if (!gallery || event.pointerType !== "mouse" || event.button !== 0) return;
  galleryDrag = { id: event.pointerId, x: event.clientX, scroll: gallery.scrollLeft, gallery, moved: false };
});

document.addEventListener("pointermove", (event) => {
  if (!galleryDrag || event.pointerId !== galleryDrag.id) return;
  const dx = event.clientX - galleryDrag.x;
  if (!galleryDrag.moved && Math.abs(dx) < 8) return;
  if (!galleryDrag.moved) galleryDrag.gallery.setPointerCapture(event.pointerId);
  galleryDrag.moved = true;
  galleryDrag.gallery.classList.add("dragging");
  galleryDrag.gallery.scrollLeft = galleryDrag.scroll - dx;
});

function endGalleryDrag(event) {
  if (!galleryDrag || event.pointerId !== galleryDrag.id) return;
  if (galleryDrag.moved) ignoreGalleryClick = true;
  galleryDrag.gallery.classList.remove("dragging");
  galleryDrag = null;
}

document.addEventListener("pointerup", endGalleryDrag);
document.addEventListener("pointercancel", endGalleryDrag);

document.addEventListener("input", (event) => {
  if (!event.target.matches(".search input")) return;
  filters.query = event.target.value.trim().toLowerCase();
  applyFilters();
});

document.addEventListener("click", (event) => {
  const chip = event.target.closest(".chip");
  if (chip) {
    filters[chip.dataset.filter] = chip.dataset.value;
    refilter();
    return;
  }
  const shot = event.target.closest(".shot");
  if (shot) {
    if (ignoreGalleryClick) {
      ignoreGalleryClick = false;
      return;
    }
    lightboxShots = [...shot.closest(".gallery").querySelectorAll(".shot")];
    showLightbox(lightboxShots.indexOf(shot));
    return;
  }
  if (!lightbox.open) return;
  if (ignoreLightboxClick) {
    ignoreLightboxClick = false;
    return;
  }
  if (event.target.closest(".lightbox-close") || event.target === lightbox) closeLightbox();
  if (event.target.closest(".lightbox-prev")) slideLightbox(-1);
  if (event.target.closest(".lightbox-next")) slideLightbox(1);
});

document.addEventListener("keydown", (event) => {
  if (!lightbox.open || lightboxShots.length < 2) return;
  if (event.key === "ArrowLeft") slideLightbox(-1);
  if (event.key === "ArrowRight") slideLightbox(1);
});

// Page change: the old page fades out, the new one starts at its top (or where it was left) and enters.
history.scrollRestoration = "manual";
const scrollMemory = new Map();
let currentHash = location.hash;
let leaveTimer = 0;

window.addEventListener("hashchange", () => {
  if (lightbox.open) lightbox.close();
  scrollMemory.set(currentHash, window.scrollY);
  currentHash = location.hash;
  clearTimeout(leaveTimer);
  clearTimeout(filterTimer);
  const main = document.querySelector("#main");
  main.classList.add("leaving");
  leaveTimer = setTimeout(() => {
    main.classList.remove("leaving", "filtering");
    route();
    window.scrollTo({ top: scrollMemory.get(location.hash) || 0, behavior: "instant" });
  }, motionMs("--t-exit"));
});
route();
