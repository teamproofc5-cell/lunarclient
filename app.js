const OLD_STORAGE_KEY = "athex-mods-apks-v1";
const STORAGE_KEY = "lunar-client-apks-v1";
const THEME_KEY = "lunar-client-theme";
const GATEWAY_KEY = "lunar-client-download-gateway";
const TELEGRAM_CHANNEL = "https://t.me/+pV3EOQiEg-dkODdl";
const TELEGRAM_GROUP = "https://t.me/+cZCOknuegy4wNjc1";

const icons = {
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3a6.6 6.6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>',
  settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"/><path d="M19.4 15a1.8 1.8 0 0 0 .36 2l.05.05a2.1 2.1 0 1 1-2.97 2.97l-.05-.05a1.8 1.8 0 0 0-2-.36 1.8 1.8 0 0 0-1.08 1.65V21a2.1 2.1 0 1 1-4.2 0v-.08a1.8 1.8 0 0 0-1.18-1.66 1.8 1.8 0 0 0-1.9.4l-.05.05a2.1 2.1 0 1 1-2.97-2.97l.05-.05a1.8 1.8 0 0 0 .36-2 1.8 1.8 0 0 0-1.65-1.08H3a2.1 2.1 0 1 1 0-4.2h.08a1.8 1.8 0 0 0 1.66-1.18 1.8 1.8 0 0 0-.4-1.9l-.05-.05A2.1 2.1 0 1 1 7.26 3.3l.05.05a1.8 1.8 0 0 0 2 .36H9.3A1.8 1.8 0 0 0 10.38 2H10.5a2.1 2.1 0 1 1 4.2 0v.08a1.8 1.8 0 0 0 1.08 1.65 1.8 1.8 0 0 0 2-.36l.05-.05a2.1 2.1 0 1 1 2.97 2.97l-.05.05a1.8 1.8 0 0 0-.36 2v.01A1.8 1.8 0 0 0 22 10.38H22a2.1 2.1 0 1 1 0 4.2h-.08A1.8 1.8 0 0 0 19.4 15Z"/></svg>',
  spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 3 1.7 5.2L19 10l-5.3 1.8L12 17l-1.7-5.2L5 10l5.3-1.8L12 3Z"/><path d="m19 16 .7 2.1L22 19l-2.3.9L19 22l-.7-2.1L16 19l2.3-.9L19 16Z"/></svg>',
  save: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M17 21v-8H7v8"/><path d="M7 3v5h8"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14"/><path d="M5 12h14"/></svg>',
  export: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12"/><path d="m7 8 5-5 5 5"/><path d="M5 21h14"/></svg>',
  import: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21V9"/><path d="m7 14 5 5 5-5"/><path d="M5 3h14"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
  send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>'
};

const starterApps = [
  {
    id: "shadow-racer-mod",
    name: "Shadow Racer MOD",
    category: "Games",
    version: "v2.8.1",
    size: "148 MB",
    rating: 4.8,
    downloads: "240K",
    downloadUrl: "https://www.mediafire.com/",
    icon: "SR",
    tags: ["unlimited coins", "offline", "no ads"],
    description: "Fast racing APK with unlocked cars, premium tracks, and tuned offline gameplay.",
    whatsNew: "Added new event tracks and fixed Android 14 launch issues.",
    featured: true,
    updatedAt: "2026-06-05"
  },
  {
    id: "pixel-editor-pro",
    name: "Pixel Editor Pro",
    category: "Creative",
    version: "v6.4.0",
    size: "82 MB",
    rating: 4.6,
    downloads: "91K",
    downloadUrl: "https://www.mediafire.com/",
    icon: "PE",
    tags: ["premium", "filters", "export"],
    description: "Photo editor APK with premium filters, export tools, and watermark-free saves.",
    whatsNew: "Improved export speed and added new presets.",
    featured: false,
    updatedAt: "2026-06-01"
  },
  {
    id: "stream-box-lite",
    name: "Stream Box Lite",
    category: "Media",
    version: "v3.2.7",
    size: "37 MB",
    rating: 4.5,
    downloads: "135K",
    downloadUrl: "https://www.mediafire.com/",
    icon: "SB",
    tags: ["lite", "fast", "media"],
    description: "Lightweight media app listing with a simple installer and clean update notes.",
    whatsNew: "Reduced app size and improved player stability.",
    featured: true,
    updatedAt: "2026-05-28"
  }
];

const state = {
  apps: [],
  selectedCategory: "All",
  pendingDownloadUrl: "",
  pendingDownloadId: "",
  gateway: {
    channelOpened: false,
    groupOpened: false,
    channelVerified: false,
    groupVerified: false
  }
};

document.addEventListener("DOMContentLoaded", () => {
  applyTheme();
  renderIcons();
  bindThemeToggle();
  state.apps = loadApps();

  if (document.getElementById("apkGrid")) {
    initPublicPage();
  }

  if (document.getElementById("apkForm")) {
    initAdminPage();
  }
});

function loadApps() {
  const saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(OLD_STORAGE_KEY);
  if (!saved) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(starterApps));
    return [...starterApps];
  }

  try {
    const parsed = JSON.parse(saved);
    if (Array.isArray(parsed)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
      return parsed;
    }
    return [...starterApps];
  } catch {
    return [...starterApps];
  }
}

function saveApps() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.apps));
}

function initPublicPage() {
  document.getElementById("searchInput").addEventListener("input", renderPublic);
  document.getElementById("sortSelect").addEventListener("change", renderPublic);
  bindDownloadModal();
  renderPublic();
}

function initAdminPage() {
  document.getElementById("apkForm").addEventListener("submit", saveForm);
  document.getElementById("iconFile").addEventListener("change", previewIconUpload);
  document.getElementById("resetFormBtn").addEventListener("click", resetForm);
  document.getElementById("exportBtn").addEventListener("click", exportApps);
  document.getElementById("importInput").addEventListener("change", importApps);
  renderAdmin();
}

function renderPublic() {
  renderStats();
  renderCategoryTabs();

  const grid = document.getElementById("apkGrid");
  const empty = document.getElementById("emptyState");
  const search = document.getElementById("searchInput").value.trim().toLowerCase();
  const sort = document.getElementById("sortSelect").value;

  const apps = state.apps
    .filter((app) => state.selectedCategory === "All" || app.category === state.selectedCategory)
    .filter((app) => {
      const haystack = [app.name, app.category, app.version, app.description, app.whatsNew, ...(app.tags || [])].join(" ").toLowerCase();
      return haystack.includes(search);
    })
    .sort((a, b) => sortApps(a, b, sort));

  document.getElementById("libraryCount").textContent = `${apps.length} APK${apps.length === 1 ? "" : "s"}`;
  empty.hidden = apps.length !== 0;
  grid.innerHTML = apps.map(renderApkCard).join("");
  renderIcons();

  grid.querySelectorAll("[data-download-id]").forEach((button) => {
    button.addEventListener("click", () => openDownloadModal(button.dataset.downloadId));
  });
}

function renderStats() {
  const categories = new Set(state.apps.map((app) => app.category));
  document.getElementById("statApps").textContent = state.apps.length;
  document.getElementById("statCategories").textContent = categories.size;
  document.getElementById("statFeatured").textContent = state.apps.filter((app) => app.featured).length;
}

function renderCategoryTabs() {
  const tabs = document.getElementById("categoryTabs");
  const categories = ["All", ...new Set(state.apps.map((app) => app.category).filter(Boolean))];
  tabs.innerHTML = categories
    .map((category) => `<button class="tab-btn ${category === state.selectedCategory ? "active" : ""}" type="button" data-category="${escapeHtml(category)}">${escapeHtml(category)}</button>`)
    .join("");

  tabs.querySelectorAll("[data-category]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedCategory = button.dataset.category;
      renderPublic();
    });
  });
}

function renderApkCard(app) {
  const tags = (app.tags || []).slice(0, 3).map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("");
  return `
    <article class="apk-card">
      <div class="card-top">
        <div class="app-id">
          ${renderAppIcon(app)}
          <div>
            <h3>${escapeHtml(app.name)}</h3>
            <div class="meta-line">${escapeHtml(app.version)} / ${escapeHtml(app.category)}</div>
          </div>
        </div>
        ${app.featured ? '<span class="featured-badge">Popular</span>' : ""}
      </div>
      <p class="card-desc">${escapeHtml(app.description)}</p>
      <div class="tag-row">${tags}</div>
      <div class="card-footer">
        <span class="tiny-meta">Rating ${Number(app.rating).toFixed(1)} / ${escapeHtml(app.size)} / ${escapeHtml(app.downloads)}</span>
        <button class="primary-btn compact" type="button" data-download-id="${escapeHtml(app.id)}">
          <span data-icon="download"></span>
          Download
        </button>
      </div>
    </article>
  `;
}

function sortApps(a, b, sort) {
  if (sort === "newest") return new Date(b.updatedAt) - new Date(a.updatedAt);
  if (sort === "rating") return Number(b.rating) - Number(a.rating);
  if (sort === "size") return parseSize(a.size) - parseSize(b.size);
  return Number(b.featured) - Number(a.featured) || new Date(b.updatedAt) - new Date(a.updatedAt);
}

function parseSize(size) {
  const value = parseFloat(String(size).replace(/[^\d.]/g, ""));
  if (String(size).toLowerCase().includes("gb")) return value * 1024;
  return Number.isFinite(value) ? value : 999999;
}

function bindDownloadModal() {
  const modal = document.getElementById("downloadModal");
  const close = document.getElementById("closeModalBtn");
  const joinChannel = document.getElementById("joinChannelBtn");
  const joinGroup = document.getElementById("joinGroupBtn");
  const verifyChannel = document.getElementById("verifyChannelBtn");
  const verifyGroup = document.getElementById("verifyGroupBtn");
  const continueBtn = document.getElementById("continueDownloadBtn");

  close.addEventListener("click", () => {
    modal.close();
  });
  joinChannel.addEventListener("click", () => {
    state.gateway.channelOpened = true;
    saveGatewayState();
    renderGatewayState();
    openTelegram(TELEGRAM_CHANNEL);
  });
  joinGroup.addEventListener("click", () => {
    state.gateway.groupOpened = true;
    saveGatewayState();
    renderGatewayState();
    openTelegram(TELEGRAM_GROUP);
  });
  verifyChannel.addEventListener("click", () => {
    verifyGatewayStep("channel");
  });
  verifyGroup.addEventListener("click", () => {
    verifyGatewayStep("group");
  });
  continueBtn.addEventListener("click", () => {
    if (!state.pendingDownloadUrl) return;
    if (!isGatewayComplete()) {
      toast("Verify both Telegram steps first.");
      return;
    }
    window.location.href = state.pendingDownloadUrl;
    modal.close();
    toast("Opening MediaFire download link.");
  });

  restoreGatewayState();
  if (state.pendingDownloadUrl) {
    const app = state.apps.find((item) => item.id === state.pendingDownloadId);
    document.getElementById("modalAppName").textContent = app ? `Download ${app.name}` : "Continue Download";
    renderGatewayState();
    setTimeout(() => {
      if (!modal.open) modal.showModal();
    }, 300);
  }
}

function openDownloadModal(id) {
  const app = state.apps.find((item) => item.id === id);
  if (!app) return;

  state.pendingDownloadUrl = app.downloadUrl;
  state.pendingDownloadId = app.id;
  state.gateway = {
    channelOpened: false,
    groupOpened: false,
    channelVerified: false,
    groupVerified: false
  };
  saveGatewayState();
  document.getElementById("modalAppName").textContent = `Download ${app.name}`;
  renderGatewayState();
  document.getElementById("downloadModal").showModal();
}

function openTelegram(url) {
  const popup = window.open(url, "_blank", "noopener");
  if (!popup) {
    window.location.href = url;
  }
}

function isGatewayComplete() {
  return state.gateway.channelVerified && state.gateway.groupVerified;
}

function verifyGatewayStep(type) {
  const step = document.getElementById(`${type}Step`);
  const key = `${type}Verified`;
  if (!step || state.gateway[key]) return;

  step.classList.add("verifying");
  window.setTimeout(() => {
    state.gateway[key] = true;
    step.classList.remove("verifying");
    saveGatewayState();
    renderGatewayState();
    toast(`${type === "channel" ? "Channel" : "Group"} step verified.`);
  }, 720);
}

function renderGatewayState() {
  const channelStep = document.getElementById("channelStep");
  const groupStep = document.getElementById("groupStep");
  const channelStatus = document.getElementById("channelStatus");
  const groupStatus = document.getElementById("groupStatus");
  const verifyChannel = document.getElementById("verifyChannelBtn");
  const verifyGroup = document.getElementById("verifyGroupBtn");
  const continueBtn = document.getElementById("continueDownloadBtn");

  if (!channelStep || !groupStep) return;

  verifyChannel.disabled = !state.gateway.channelOpened || state.gateway.channelVerified;
  verifyGroup.disabled = !state.gateway.groupOpened || state.gateway.groupVerified;
  continueBtn.disabled = !isGatewayComplete();
  continueBtn.classList.toggle("gateway-ready", isGatewayComplete());

  channelStep.classList.toggle("done", state.gateway.channelVerified);
  groupStep.classList.toggle("done", state.gateway.groupVerified);
  verifyChannel.classList.toggle("verified", state.gateway.channelVerified);
  verifyGroup.classList.toggle("verified", state.gateway.groupVerified);
  verifyChannel.textContent = state.gateway.channelVerified ? "Done" : "Verify";
  verifyGroup.textContent = state.gateway.groupVerified ? "Done" : "Verify";
  channelStatus.textContent = state.gateway.channelVerified ? "Verified" : state.gateway.channelOpened ? "Opened - verify after joining" : "Not verified";
  groupStatus.textContent = state.gateway.groupVerified ? "Verified" : state.gateway.groupOpened ? "Opened - verify after joining" : "Not verified";
}

function saveGatewayState() {
  sessionStorage.setItem(GATEWAY_KEY, JSON.stringify({
    pendingDownloadId: state.pendingDownloadId,
    pendingDownloadUrl: state.pendingDownloadUrl,
    gateway: state.gateway
  }));
}

function restoreGatewayState() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(GATEWAY_KEY) || "null");
    if (!saved?.pendingDownloadUrl) return;
    state.pendingDownloadId = saved.pendingDownloadId || "";
    state.pendingDownloadUrl = saved.pendingDownloadUrl;
    state.gateway = { ...state.gateway, ...(saved.gateway || {}) };
  } catch {
    sessionStorage.removeItem(GATEWAY_KEY);
  }
}

function renderAdmin() {
  const list = document.getElementById("adminList");
  document.getElementById("adminCount").textContent = `${state.apps.length} total`;
  list.innerHTML = state.apps
    .map((app) => `
      <article class="admin-item">
        <div class="admin-item-top">
          <div class="app-id">
            ${renderAppIcon(app)}
            <div>
              <h3>${escapeHtml(app.name)}</h3>
              <p>${escapeHtml(app.version)} / ${escapeHtml(app.category)} / ${escapeHtml(app.size)}</p>
            </div>
          </div>
          ${app.featured ? '<span class="featured-badge">Featured</span>' : ""}
        </div>
        <p>${escapeHtml(app.description)}</p>
        <div class="item-actions">
          <button class="mini-btn" type="button" data-edit-id="${escapeHtml(app.id)}">Edit</button>
          <button class="mini-btn danger" type="button" data-delete-id="${escapeHtml(app.id)}">Delete</button>
        </div>
      </article>
    `)
    .join("");
  renderIcons();

  list.querySelectorAll("[data-edit-id]").forEach((button) => {
    button.addEventListener("click", () => editApp(button.dataset.editId));
  });
  list.querySelectorAll("[data-delete-id]").forEach((button) => {
    button.addEventListener("click", () => deleteApp(button.dataset.deleteId));
  });
}

function saveForm(event) {
  event.preventDefault();
  const formApp = getFormApp();
  const existingIndex = state.apps.findIndex((app) => app.id === formApp.id);

  if (existingIndex >= 0) {
    state.apps[existingIndex] = formApp;
    toast("APK listing updated.");
  } else {
    state.apps.unshift(formApp);
    toast("New APK listing added.");
  }

  saveApps();
  resetForm();
  renderAdmin();
}

function getFormApp() {
  const existingId = document.getElementById("apkId").value;
  const name = valueOf("name");
  const uploadedIcon = document.getElementById("icon").dataset.uploadedIcon;
  return {
    id: existingId || slugify(name),
    name,
    category: valueOf("category"),
    version: valueOf("version"),
    size: valueOf("size"),
    rating: Number(valueOf("rating")),
    downloads: valueOf("downloads"),
    downloadUrl: valueOf("downloadUrl"),
    icon: uploadedIcon || valueOf("icon") || initials(name),
    tags: valueOf("tags").split(",").map((tag) => tag.trim()).filter(Boolean),
    description: valueOf("description"),
    whatsNew: valueOf("whatsNew"),
    featured: document.getElementById("featured").checked,
    updatedAt: new Date().toISOString().slice(0, 10)
  };
}

function editApp(id) {
  const app = state.apps.find((item) => item.id === id);
  if (!app) return;

  setValue("apkId", app.id);
  setValue("name", app.name);
  setValue("category", app.category);
  setValue("version", app.version);
  setValue("size", app.size);
  setValue("rating", app.rating);
  setValue("downloads", app.downloads);
  setValue("downloadUrl", app.downloadUrl);
  const hasUploadedIcon = /^data:image\//i.test(app.icon || "");
  setValue("icon", hasUploadedIcon ? "Uploaded icon" : app.icon);
  document.getElementById("icon").dataset.uploadedIcon = hasUploadedIcon ? app.icon : "";
  document.getElementById("iconFile").value = "";
  setValue("tags", (app.tags || []).join(", "));
  setValue("description", app.description);
  setValue("whatsNew", app.whatsNew);
  document.getElementById("featured").checked = Boolean(app.featured);
  document.getElementById("name").focus();
  toast("Editing selected APK.");
}

function deleteApp(id) {
  const app = state.apps.find((item) => item.id === id);
  if (!app) return;
  const confirmed = window.confirm(`Delete ${app.name}?`);
  if (!confirmed) return;

  state.apps = state.apps.filter((item) => item.id !== id);
  saveApps();
  renderAdmin();
  toast("APK listing deleted.");
}

function resetForm() {
  document.getElementById("apkForm").reset();
  document.getElementById("apkId").value = "";
  document.getElementById("icon").dataset.uploadedIcon = "";
}

function previewIconUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    toast("Please choose an image file for the app logo.");
    event.target.value = "";
    return;
  }
  if (file.size > 700 * 1024) {
    toast("Logo is too large. Use an image under 700 KB.");
    event.target.value = "";
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    document.getElementById("icon").dataset.uploadedIcon = reader.result;
    document.getElementById("icon").value = file.name;
    toast("Logo uploaded for this APK.");
  };
  reader.readAsDataURL(file);
}

function exportApps() {
  const blob = new Blob([JSON.stringify(state.apps, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "lunar-client-apks.json";
  link.click();
  URL.revokeObjectURL(url);
  toast("Catalog exported as JSON.");
}

function importApps(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const imported = JSON.parse(reader.result);
      if (!Array.isArray(imported)) throw new Error("Invalid catalog");
      state.apps = imported.map(normalizeApp);
      saveApps();
      renderAdmin();
      toast("Catalog imported.");
    } catch {
      toast("Import failed. Use a valid LUNAR CLIENT JSON file.");
    }
  };
  reader.readAsText(file);
  event.target.value = "";
}

function normalizeApp(app) {
  const name = app.name || "Untitled APK";
  return {
    id: app.id || slugify(name),
    name,
    category: app.category || "Apps",
    version: app.version || "v1.0",
    size: app.size || "0 MB",
    rating: Number(app.rating) || 4,
    downloads: app.downloads || "0",
    downloadUrl: app.downloadUrl || "https://www.mediafire.com/",
    icon: app.icon || initials(name),
    tags: Array.isArray(app.tags) ? app.tags : [],
    description: app.description || "",
    whatsNew: app.whatsNew || "",
    featured: Boolean(app.featured),
    updatedAt: app.updatedAt || new Date().toISOString().slice(0, 10)
  };
}

function renderAppIcon(app) {
  const icon = app.icon || initials(app.name);
  if (/^(https?:\/\/|data:image\/)/i.test(icon)) {
    return `<span class="app-icon"><img src="${escapeHtml(icon)}" alt="" loading="lazy" /></span>`;
  }
  return `<span class="app-icon">${escapeHtml(icon.slice(0, 3).toUpperCase())}</span>`;
}

function bindThemeToggle() {
  const button = document.getElementById("themeToggle");
  if (!button) return;
  button.addEventListener("click", () => {
    const next = document.body.classList.contains("light") ? "dark" : "light";
    localStorage.setItem(THEME_KEY, next);
    applyTheme();
  });
}

function applyTheme() {
  document.body.classList.toggle("light", localStorage.getItem(THEME_KEY) === "light");
}

function renderIcons() {
  document.querySelectorAll("[data-icon]").forEach((element) => {
    element.innerHTML = icons[element.dataset.icon] || "";
  });
}

function toast(message) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("show");
  window.clearTimeout(toast.timer);
  toast.timer = window.setTimeout(() => el.classList.remove("show"), 2400);
}

function valueOf(id) {
  return document.getElementById(id).value.trim();
}

function setValue(id, value) {
  document.getElementById(id).value = value ?? "";
}

function slugify(value) {
  const base = String(value).toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const candidate = base || `apk-${Date.now()}`;
  const exists = state.apps.some((app) => app.id === candidate);
  return exists ? `${candidate}-${Date.now().toString(36)}` : candidate;
}

function initials(value) {
  return String(value)
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase() || "AM";
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
