/* global L, noUiSlider, BUILDINGS, RomeCheckins, RomeAccount */

const PERIOD_COLORS = {
  "Ancient Roman": "marker-ancient-roman",
  "Early Christian": "marker-early-christian",
  Medieval: "marker-medieval",
  Renaissance: "marker-renaissance",
  Baroque: "marker-baroque",
  Neoclassical: "marker-neoclassical",
  Modern: "marker-modern",
  Contemporary: "marker-contemporary",
};

const PERIOD_IMAGES = {
  "Ancient Roman":
    "https://commons.wikimedia.org/wiki/Special:FilePath/Colosseum_-_Rome_-_Italy_(16800139540).jpg",
  "Early Christian":
    "https://commons.wikimedia.org/wiki/Special:FilePath/Basilica_di_Santa_Maria_Maggiore_1.jpg",
  Medieval:
    "https://commons.wikimedia.org/wiki/Special:FilePath/Santa_Maria_in_Trastevere_2014.jpg",
  Renaissance:
    "https://commons.wikimedia.org/wiki/Special:FilePath/St._Peter%27s_Basilica_(51188242904).jpg",
  Baroque:
    "https://commons.wikimedia.org/wiki/Special:FilePath/Trevi_fountain_with_crowds.jpg",
  Neoclassical:
    "https://commons.wikimedia.org/wiki/Special:FilePath/Piazza_del_Popolo_-_Rome.jpg",
  Modern:
    "https://commons.wikimedia.org/wiki/Special:FilePath/Vittoriano%2C_Rome%2C_Italy.jpg",
  Contemporary:
    "https://commons.wikimedia.org/wiki/Special:FilePath/Maxxi_Museum_(67561577).jpeg",
};
const WIKIPEDIA_TITLE_OVERRIDES = {
  "St Peter's Basilica": "St Peter's Basilica",
  "Piazza San Pietro": "St. Peter's Square",
  "Basilica of San Giovanni in Laterano": "Archbasilica of Saint John Lateran",
  "San Paolo fuori le Mura": "Basilica of Saint Paul Outside the Walls",
  "Vittoriano (Altare della Patria)": "Victor Emmanuel II Monument",
  "Rome Convention Center (La Nuvola)": "Rome Convention Center La Nuvola",
  "Tempietto of Bramante": "Tempietto",
  "Giardino degli Aranci": "Giardino degli Aranci",
};

// Include every building so list navigation can reveal even the oldest sites.
const DEFAULT_RANGE = [
  Math.min(-500, ...BUILDINGS.map((building) => building.year_start)),
  Math.max(2024, ...BUILDINGS.map((building) => building.year_end)),
];

const PERIOD_ORDER = [
  "Ancient Roman",
  "Early Christian",
  "Medieval",
  "Renaissance",
  "Baroque",
  "Neoclassical",
  "Modern",
  "Contemporary",
];
const PERIOD_RANGES = {
  "Ancient Roman": { start: DEFAULT_RANGE[0], end: 299 },
  "Early Christian": { start: 300, end: 799 },
  Medieval: { start: 800, end: 1399 },
  Renaissance: { start: 1400, end: 1599 },
  Baroque: { start: 1600, end: 1749 },
  Neoclassical: { start: 1750, end: 1899 },
  Modern: { start: 1900, end: 1969 },
  Contemporary: { start: 1970, end: DEFAULT_RANGE[1] },
};
const TYPE_ORDER = [
  "Religious Architecture",
  "Civic Architecture",
  "Monument",
  "Urban Space",
  "Landscape Architecture",
];
const HERITAGE_ORDER = [
  "UNESCO World Heritage",
  "National Monument",
  "Protected Monument",
];
const ARCHITECTURE_SUBTYPES = [
  "Religious Architecture",
  "Civic Architecture",
  "Monument",
];
const TYPE_SVGS = {
  "Religious Architecture": `
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 4v5"/>
      <path d="M10 26V13l6-5 6 5v13"/>
      <path d="M13 26v-6h6v6"/>
      <path d="M7 26h18"/>
    </svg>
  `,
  "Civic Architecture": `
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M6 26h20"/>
      <path d="M8 26V12l8-5 8 5v14"/>
      <path d="M12 26v-7h8v7"/>
      <path d="M9 12h14"/>
    </svg>
  `,
  Monument: `
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M7 26h18"/>
      <path d="M10 26V14a6 6 0 0 1 12 0v12"/>
      <path d="M13 26v-8h6v8"/>
    </svg>
  `,
  "Landscape Architecture": `
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 26v-8"/>
      <path d="M10 18a6 6 0 1 1 12 0"/>
      <path d="M9 26h14"/>
    </svg>
  `,
  "Urban Space": `
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <rect x="7" y="9" width="18" height="14" rx="2"/>
      <path d="M12 14h8M12 18h8"/>
    </svg>
  `,
};
const TYPE_LEGEND_ITEMS = [
  { key: "religious", type: "Religious Architecture" },
  { key: "civic", type: "Civic Architecture" },
  { key: "monument", type: "Monument" },
  { key: "landscape", type: "Landscape Architecture" },
  { key: "urban", type: "Urban Space" },
];

const LABELS = {
  en: {
    period: {
      "Ancient Roman": "Ancient Roman",
      "Early Christian": "Early Christian",
      Medieval: "Medieval",
      Renaissance: "Renaissance",
      Baroque: "Baroque",
      Neoclassical: "Neoclassical",
      Modern: "Modern",
      Contemporary: "Contemporary",
    },
    type: {
      "Religious Architecture": "Religious Architecture",
      "Civic Architecture": "Civic Architecture",
      Monument: "Monument",
      "Urban Space": "Urban Space",
      "Landscape Architecture": "Landscape Architecture",
    },
    heritage: {
      "UNESCO World Heritage": "UNESCO World Heritage",
      "National Monument": "National Monument",
      "Protected Monument": "Protected Monument",
    },
  },
  zh: {
    period: {
      "Ancient Roman": "古罗马",
      "Early Christian": "早期基督教",
      Medieval: "中世纪",
      Renaissance: "文艺复兴",
      Baroque: "巴洛克",
      Neoclassical: "新古典主义",
      Modern: "现代",
      Contemporary: "当代",
    },
    type: {
      "Religious Architecture": "宗教建筑",
      "Civic Architecture": "公共建筑",
      Monument: "纪念性建筑",
      "Urban Space": "城市空间",
      "Landscape Architecture": "景观建筑",
    },
    heritage: {
      "UNESCO World Heritage": "世界文化遗产",
      "National Monument": "国家级文保",
      "Protected Monument": "受保护文物",
    },
  },
};

const I18N = {
  en: {
    title: "Rome Architecture Map",
    travel: {
      filters: "Filters", list: "My list", panels: "Map panels", locate: "My location", rome: "Back to Rome",
      locating: "Finding your location…", located: "Your position is shown in blue. The circle indicates estimated accuracy.",
      outside: "You are outside the Rome area. Use Back to Rome to continue exploring buildings.",
      denied: "Location permission was denied. You can still explore buildings and open directions.",
      timeout: "Location timed out. Please try again.", unavailable: "Location is unavailable. Check device location settings and try again.",
      insecure: "Location requires HTTPS or localhost. Directions are still available.", unsupported: "This browser does not support location.",
      position: "Your approximate position", directions: "Get directions ↗", walking: "Walking directions in Google Maps · opens a new tab",
    },
    accounts: {
      title: "Your account", name: "Username", password: "Password",
      login: "Sign in", register: "Create account", logout: "Sign out",
      reload: "Refresh records", migrate: "Import guest records",
      formHint: "Username: 3–32 letters, numbers, dots, underscores or hyphens. Password: 12–128 characters. Guest mode is available without signing in.",
      checking: "Connecting to the account service…",
      guest: "Guest mode · records are saved in this browser.",
      signedIn: (name) => `Signed in as ${name} · records are saved to this server.`,
      unavailable: "Guest mode · account features are available when you open the local backend at http://127.0.0.1:8000.",
      accountHint: "Account records are saved to this server. Guest records stay separate; use Import guest records to merge them, or export a backup.",
      saved: "Visit saved to your account on this server.", wantedSaved: "Added to your account wishlist on this server.",
      loggedIn: "Signed in. Your account records have been loaded.", loggedOut: "Signed out. Your guest records have been restored.",
      refreshed: "Account records refreshed. You can try the change again.", migrated: "Guest records merged into this account. The original browser records have been kept.",
      credentials: "Check the username and password format above.", usernameTaken: "This username is already in use.",
      wrongCredentials: "Incorrect username or password.", unauthorized: "Your session has expired. Sign in again to save changes.",
      forbidden: "Request rejected. Refresh this page and sign in again.", network: "Unable to reach the account service. Your records have not been changed.",
      serverError: "The server could not complete the request. Please try again.", rateLimited: "Too many attempts. Please wait 15 minutes before trying again.",
      conflict: "Another page updated these records. Export your current records if needed, then select Refresh records and try again.",
      busy: "Please wait for the current operation to finish.",
    },
    tagline: "Rome wasn't built in a day.",
    filters: "Filters",
    period: "Period",
    type: "Type",
    heritage: "Heritage",
    constructionWindow: "Construction Window",
    resetRange: "Reset Range",
    checkins: {
      title: "My visits",
      all: "All", visited: "Visited", unvisited: "Not visited", wanted: "Want to go",
      listTitle: "My list", listWant: (count) => `Want to go (${count})`, listVisited: (count) => `Visited (${count})`,
      listHint: "Select a building to find it on the map. This list includes all your saved buildings.",
      emptyWanted: "Your next adventure starts here. Open a building and select ☆ Want to go.",
      emptyVisited: "No visits yet. Open a building and check in to start your travel journal.",
      wantAdd: "☆ Want to go", wantRemove: "★ Remove from wishlist",
      wantedSaved: "Added to your wishlist in this browser.", wantedRemoved: "Removed from your wishlist.",
      findOnMap: (name) => `Find ${name} on the map`, removeWanted: (name) => `Remove ${name} from wishlist`,
      located: (name) => `Located ${name} on the map.`,
      locatedReset: (name) => `Located ${name}. Map filters were reset to show this building.`,
      progress: (count, total) => `${count} / ${total} buildings visited`,
      progressLabel: "Visit progress",
      storageHint: "Saved in this browser only. Export a backup to move to another device or before clearing site data.",
      importHint: "Import merges visits and wishlist items, keeps existing notes, and moves visited buildings out of the wishlist. Older visit backups are supported.",
      export: "Export backup", import: "Import backup",
      add: "Check in", edit: "Edit visit", remove: "Undo check-in",
      date: "Visit date", note: "Notes (optional)",
      notePlaceholder: "What would you like to remember?",
      noteHint: "Up to 1,000 characters.",
      save: "Save visit", cancel: "Cancel",
      visitStatus: (date) => `✓ Visited · ${date}`,
      saved: "Visit saved in this browser.", removed: "Check-in removed.",
      exported: "Backup downloaded. Keep it to restore your visits.",
      imported: ({ added, kept, skipped, wishlistAdded, wishlistKept }) => `Added ${added} visits and ${wishlistAdded} wishlist items; kept ${kept} visits and ${wishlistKept} wishlist items; skipped ${skipped} unknown entries.`,
      invalid: "Use a valid visit date up to today and notes of no more than 1,000 characters.",
      invalidFile: "Import failed. Choose a valid backup exported by this map. Your records have not changed.",
      storage: "Unable to save visits. Allow browser storage and check available space, then reload. Your existing records have not changed.",
      corrupt: "Saved visits could not be read. They have been preserved. Export the saved data for recovery before changing it.",
      readFile: "Unable to read this file. Try selecting it again.",
      tooLarge: "This backup is too large. Choose a JSON file smaller than 2 MB.",
      rawExported: "Original saved data downloaded for recovery.",
    },
    tabs: {
      all: "All",
      architecture: "Architecture",
      landscape: "Landscape",
      urban: "Urban Space",
    },
    popup: {
      period: "Period",
      type: "Type",
      heritage: "Heritage",
    },
  },
  zh: {
    title: "罗马建筑地图",
    travel: {
      filters: "筛选", list: "我的清单", panels: "地图面板", locate: "我的位置", rome: "返回罗马",
      locating: "正在获取位置……", located: "蓝点表示你的位置，圆圈表示估计的定位精度。",
      outside: "你目前位于罗马区域之外，可点击「返回罗马」继续查看建筑。",
      denied: "未获定位权限。你仍可浏览建筑并打开导航。", timeout: "定位超时，请重试。",
      unavailable: "暂时无法获取位置，请检查设备定位设置后重试。",
      insecure: "定位需要 HTTPS 或 localhost，本页仍可打开导航。", unsupported: "当前浏览器不支持定位。",
      position: "你的大致位置", directions: "前往这里 ↗", walking: "在 Google Maps 查看步行路线 · 在新标签页打开",
    },
    accounts: {
      title: "我的账号", name: "用户名", password: "密码",
      login: "登录", register: "注册账号", logout: "退出登录",
      reload: "刷新账号记录", migrate: "导入游客记录",
      formHint: "用户名为 3–32 位字母、数字、点、下划线或短横线；密码为 12–128 个字符。不登录也可使用游客模式。",
      checking: "正在连接账号服务……",
      guest: "游客模式 · 记录保存在当前浏览器。",
      signedIn: (name) => `已登录 ${name} · 记录保存在本地服务的数据库。`,
      unavailable: "游客模式 · 使用 http://127.0.0.1:8000 打开本地后端后，可注册和登录账号。",
      accountHint: "账号记录保存在当前服务的数据库。游客记录单独保留，可点击「导入游客记录」合并，也可导出备份。",
      saved: "打卡已保存到当前账号的数据库。", wantedSaved: "已加入当前账号的想去清单，并保存到数据库。",
      loggedIn: "登录成功，已载入该账号的记录。", loggedOut: "已退出账号，恢复游客记录。",
      refreshed: "已刷新账号记录，可重新操作。", migrated: "游客记录已合并到当前账号，原始浏览器记录仍然保留。",
      credentials: "请检查用户名和密码是否符合上方格式。", usernameTaken: "这个用户名已被使用。",
      wrongCredentials: "用户名或密码不正确。", unauthorized: "登录已过期，请重新登录后保存。",
      forbidden: "请求未通过验证，请刷新页面并重新登录。", network: "无法连接账号服务，原有记录未改变。",
      serverError: "服务暂时无法处理请求，请稍后重试。", rateLimited: "尝试次数过多，请等待 15 分钟后重试。",
      conflict: "另一个页面已更新记录。可先导出当前记录，再点击「刷新账号记录」并重新操作。",
      busy: "正在处理，请等待当前操作完成。",
    },
    tagline: "罗马不是一天建成的。",
    filters: "筛选",
    period: "时期",
    type: "类型",
    heritage: "遗产等级",
    constructionWindow: "建造时间",
    resetRange: "重置范围",
    checkins: {
      title: "我的打卡",
      all: "全部", visited: "已打卡", unvisited: "未打卡", wanted: "想去",
      listTitle: "我的清单", listWant: (count) => `想去（${count}）`, listVisited: (count) => `已打卡（${count}）`,
      listHint: "点击建筑定位到地图。清单展示全部已保存建筑，不受地图筛选影响。",
      emptyWanted: "下一站想去哪里？打开建筑弹窗，点击「☆ 想去」加入清单。",
      emptyVisited: "还没有打卡记录。打开建筑弹窗打卡，开始记录你的旅程。",
      wantAdd: "☆ 想去", wantRemove: "★ 取消收藏",
      wantedSaved: "已加入想去清单，保存在当前浏览器。", wantedRemoved: "已从想去清单移除。",
      findOnMap: (name) => `在地图上查看${name}`, removeWanted: (name) => `将${name}移出想去清单`,
      located: (name) => `已在地图上定位：${name}。`,
      locatedReset: (name) => `已定位：${name}。为显示该建筑，已重置地图筛选。`,
      progress: (count, total) => `已打卡 ${count} / 全部建筑 ${total}`,
      progressLabel: "打卡进度",
      storageHint: "记录仅保存在当前浏览器。换设备或清除网站数据前，请导出备份。",
      importHint: "备份包含打卡与想去清单。导入保留已有备注，已打卡建筑优先归入已打卡；兼容旧版备份。",
      export: "导出记录", import: "导入记录",
      add: "打卡", edit: "编辑记录", remove: "取消打卡",
      date: "到访日期", note: "备注（选填）",
      notePlaceholder: "记下这次到访的感受……",
      noteHint: "最多 1,000 字。",
      save: "保存记录", cancel: "返回",
      visitStatus: (date) => `✓ 已打卡 · ${date}`,
      saved: "打卡记录已保存在当前浏览器。", removed: "已取消打卡。",
      exported: "备份已下载，请妥善保存以便恢复记录。",
      imported: ({ added, kept, skipped, wishlistAdded, wishlistKept }) => `新增 ${added} 条打卡、${wishlistAdded} 个想去，保留 ${kept} 条打卡、${wishlistKept} 个想去，跳过 ${skipped} 个未知条目。`,
      invalid: "请选择不晚于今天的有效日期，备注不能超过 1,000 字。",
      invalidFile: "导入失败，请选择本地图导出的有效备份。原有记录未改变。",
      storage: "无法保存，请允许浏览器存储并检查剩余空间，然后刷新页面。原有记录未改变。",
      corrupt: "已有记录无法读取，原始数据已保留。请先导出原始数据用于恢复。",
      readFile: "无法读取文件，请重新选择。",
      tooLarge: "备份文件过大，请选择小于 2 MB 的 JSON 文件。",
      rawExported: "已下载用于恢复的原始存储数据。",
    },
    tabs: {
      all: "全部",
      architecture: "建筑",
      landscape: "景观建筑",
      urban: "城市空间",
    },
    popup: {
      period: "时期",
      type: "类型",
      heritage: "遗产等级",
    },
  },
};

let currentLang = "en";

const map = L.map("map", {
  center: [41.9028, 12.4964],
  zoom: 13,
});

L.tileLayer(
  "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png?key=cb1_4g2k_1_ad6741852bc5019b7f5ed83d",
  {
    subdomains: "abcd",
    maxZoom: 20,
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a> ' +
      '&copy; <a href="https://carto.com/attributions" target="_blank">CARTO</a>',
  },
).addTo(map);

const markerLayer = L.layerGroup().addTo(map);
const mobileViewport = window.matchMedia("(max-width: 900px)");
const appShell = document.querySelector(".app");
let mobilePanelOpen = false;
let locationBusy = false;
let locationStatus = "";
let positionMarker = null;
let positionAccuracy = null;

function updateTravelText() {
  const labels = I18N[currentLang].travel;
  document.getElementById("mobile-filters").textContent = labels.filters;
  document.getElementById("mobile-list").textContent = labels.list;
  document.querySelector(".mobile-panel-controls").setAttribute("aria-label", labels.panels);
  document.getElementById("locate-me").textContent = labels.locate;
  document.getElementById("locate-me").disabled = locationBusy;
  document.getElementById("return-rome").textContent = labels.rome;
  document.getElementById("location-status").textContent = labels[locationStatus] || "";
  if (positionMarker) positionMarker.setTooltipContent(labels.position);
}

function setMobilePanel(open) {
  mobilePanelOpen = mobileViewport.matches && open;
  appShell.classList.toggle("filters-collapsed", mobileViewport.matches && !mobilePanelOpen);
  for (const id of ["mobile-filters", "mobile-list"]) {
    document.getElementById(id).setAttribute("aria-expanded", String(mobilePanelOpen));
  }
  requestAnimationFrame(() => map.invalidateSize({ pan: false }));
}

document.getElementById("mobile-filters").addEventListener("click", () => {
  setMobilePanel(!mobilePanelOpen);
  if (mobilePanelOpen) document.getElementById("filters-panel").scrollIntoView({ block: "start" });
});
document.getElementById("mobile-list").addEventListener("click", () => {
  setMobilePanel(true);
  document.querySelector(".my-list").open = true;
  document.getElementById("my-list-title").scrollIntoView({ block: "center" });
  document.querySelector("[data-list-filter][aria-pressed='true']")?.focus({ preventScroll: true });
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && mobilePanelOpen) {
    setMobilePanel(false);
    document.getElementById("mobile-filters").focus();
  }
});
mobileViewport.addEventListener("change", () => {
  const panelHadFocus = document.getElementById("filters-panel").contains(document.activeElement);
  setMobilePanel(false);
  if (mobileViewport.matches && panelHadFocus) document.getElementById("mobile-filters").focus();
});
setMobilePanel(false);

document.getElementById("return-rome").addEventListener("click", () => {
  setMobilePanel(false);
  map.setView([41.9028, 12.4964], 13);
});

document.getElementById("locate-me").addEventListener("click", () => {
  if (locationBusy) return;
  if (!window.isSecureContext) { locationStatus = "insecure"; updateTravelText(); return; }
  if (!navigator.geolocation) { locationStatus = "unsupported"; updateTravelText(); return; }
  locationBusy = true;
  locationStatus = "locating";
  updateTravelText();
  const fail = error => {
    locationBusy = false;
    locationStatus = error.code === 1 ? "denied" : error.code === 3 ? "timeout" : "unavailable";
    updateTravelText();
  };
  try {
    navigator.geolocation.getCurrentPosition(position => {
      const { latitude, longitude, accuracy } = position.coords;
      if (!Number.isFinite(latitude) || !Number.isFinite(longitude) || Math.abs(latitude) > 90 || Math.abs(longitude) > 180) {
        fail({ code: 2 }); return;
      }
      const point = [latitude, longitude];
      if (positionMarker) map.removeLayer(positionMarker);
      if (positionAccuracy) map.removeLayer(positionAccuracy);
      positionAccuracy = L.circle(point, { radius: Number.isFinite(accuracy) ? Math.max(accuracy, 1) : 50, color: "#2474b5", weight: 1, fillOpacity: 0.08, interactive: false }).addTo(map);
      positionMarker = L.circleMarker(point, { radius: 7, color: "#fff", weight: 2, fillColor: "#2474b5", fillOpacity: 1 }).addTo(map);
      positionMarker.bindTooltip(I18N[currentLang].travel.position);
      locationBusy = false;
      locationStatus = Math.abs(latitude - 41.9028) > 0.3 || Math.abs(longitude - 12.4964) > 0.4 ? "outside" : "located";
      setMobilePanel(false);
      map.setView(point, accuracy > 10000 ? 10 : accuracy > 1000 ? 13 : 15);
      updateTravelText();
    }, fail, { enableHighAccuracy: false, timeout: 12000, maximumAge: 60000 });
  } catch { fail({ code: 2 }); }
});

const periodFiltersEl = document.getElementById("period-filters");
const typeFiltersAllEl = document.getElementById("type-filters-all");
const heritageFiltersEl = document.getElementById("heritage-filters");
const rangeReadout = document.getElementById("range-readout");
const resetBtn = document.getElementById("reset-btn");
const sliderEl = document.getElementById("time-slider");
const periodLegendEl = document.getElementById("period-legend");
const titleEl = document.getElementById("app-title");
const taglineEl = document.getElementById("app-tagline");
const filtersTitleEl = document.getElementById("filters-title");
const periodTitleEl = document.getElementById("period-title");
const typeTitleEl = document.getElementById("type-title");
const heritageTitleEl = document.getElementById("heritage-title");
const sliderTitleEl = document.getElementById("slider-title");
const langButtons = document.querySelectorAll(".lang-btn");
const checkinFilterButtons = document.querySelectorAll("[data-checkin-filter]");
const checkinProgressEl = document.getElementById("checkin-progress");
const checkinProgressBar = document.getElementById("checkin-progress-bar");
const checkinMessageEl = document.getElementById("checkin-message");
const checkinImportFile = document.getElementById("checkin-import-file");
const myListButtons = document.querySelectorAll("[data-list-filter]");
const myListItems = document.getElementById("my-list-items");
let activeListFilter = "wanted";
let activeCheckinFilter = "all";
let checkinMessage = null;
let checkinStorage = null;
try { checkinStorage = window.localStorage; } catch { /* Display a storage error below. */ }
let checkinStore = new RomeCheckins.Store(checkinStorage, BUILDINGS.map((building) => building.id));
let accountUser = null;
let accountAvailable = false;
let accountBusy = false;
let accountChecking = true;
let accountMessage = null;
const accountAPI = new RomeAccount.API();

function accountFeedback(key, error = false) {
  accountMessage = { key, error };
  const labels = I18N[currentLang].accounts;
  const element = document.getElementById("account-message");
  element.textContent = labels[key] || I18N[currentLang].checkins[key] || labels.serverError;
  element.classList.toggle("is-error", error);
}

function updateAccountPanel() {
  const labels = I18N[currentLang].accounts;
  const names = { title: "title", nameLabel: "name", passwordLabel: "password", login: "login", register: "register", logout: "logout", reload: "reload", migrate: "migrate", formHint: "formHint" };
  Object.entries(names).forEach(([id, label]) => {
    document.getElementById(`account-${id.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`)}`).textContent = labels[label];
  });
  document.getElementById("account-status").textContent = accountChecking ? labels.checking : accountUser
    ? labels.signedIn(accountUser.username) : accountAvailable ? labels.guest : labels.unavailable;
  document.getElementById("account-form").hidden = !accountAvailable || Boolean(accountUser);
  document.getElementById("account-actions").hidden = !accountUser;
  document.querySelectorAll(".account-panel button").forEach(button => { button.disabled = accountBusy; });
  if (accountMessage) accountFeedback(accountMessage.key, accountMessage.error);
}

async function accountAction(action) {
  if (accountBusy || checkinStore.busy) { accountFeedback("busy", true); return; }
  accountBusy = true;
  updateAccountPanel();
  try { await action(); }
  catch (error) { accountFeedback(error.message, true); }
  finally { accountBusy = false; updateAccountPanel(); }
}

function useAccount(user, snapshot) {
  // Construct first: an invalid response must not replace the current records.
  const store = user ? new RomeAccount.Store(accountAPI, BUILDINGS.map(building => building.id), snapshot)
    : new RomeCheckins.Store(checkinStorage, BUILDINGS.map(building => building.id));
  accountUser = user;
  checkinStore = store;
  activeCheckinFilter = "all";
  checkinMessage = null;
  checkinMessageEl.textContent = "";
  refreshCheckins();
  if (store.loadError) showCheckinMessage(store.loadError, null, true);
}

async function signIn(register) {
  const form = document.getElementById("account-form");
  if (!form.reportValidity()) return;
  await accountAction(async () => {
    const username = document.getElementById("account-name").value;
    const password = document.getElementById("account-password").value;
    const session = await accountAPI.request(register ? "register" : "login", "POST", { username, password });
    const snapshot = await accountAPI.request("state");
    useAccount(session.user, snapshot);
    document.getElementById("account-password").value = "";
    accountFeedback("loggedIn");
  });
}

document.getElementById("account-form").addEventListener("submit", event => { event.preventDefault(); signIn(false); });
document.getElementById("account-register").addEventListener("click", () => signIn(true));
document.getElementById("account-logout").addEventListener("click", () => accountAction(async () => {
  try { await accountAPI.request("logout", "POST", {}); }
  catch (error) { if (error.message !== "unauthorized") throw error; }
  accountAPI.csrf = "";
  useAccount(null);
  accountFeedback("loggedOut");
}));
document.getElementById("account-reload").addEventListener("click", () => accountAction(async () => {
  const session = await accountAPI.request("session");
  if (!session.user) { useAccount(null); throw new Error("unauthorized"); }
  useAccount(session.user, await accountAPI.request("state"));
  accountFeedback("refreshed");
}));
document.getElementById("account-migrate").addEventListener("click", () => accountAction(async () => {
  const guest = new RomeCheckins.Store(checkinStorage, BUILDINGS.map(building => building.id));
  if (guest.loadError) throw new Error(guest.loadError);
  await checkinStore.importJSON(guest.exportJSON());
  refreshCheckins();
  accountFeedback("migrated");
}));

async function initializeAccount() {
  // A GitHub Pages deployment remains a standalone, fully functional guest site.
  if (!["127.0.0.1", "localhost", "::1", "[::1]"].includes(window.location.hostname)) {
    accountChecking = false;
    updateAccountPanel();
    return;
  }
  accountBusy = true;
  try {
    const session = await accountAPI.request("session");
    accountAvailable = true;
    if (session.user) useAccount(session.user, await accountAPI.request("state"));
  } catch { /* Live Server and a stopped backend keep the guest mode available. */ }
  finally { accountChecking = false; accountBusy = false; updateAccountPanel(); }
}

function showCheckinMessage(key, data = null, error = false) {
  checkinMessage = { key, data, error };
  const text = (accountUser && I18N[currentLang].accounts[key]) || I18N[currentLang].checkins[key] || I18N[currentLang].accounts[key] || I18N[currentLang].accounts.serverError;
  checkinMessageEl.textContent = typeof text === "function" ? text(data) : text;
  checkinMessageEl.classList.toggle("is-error", error);
}

function updateCheckinPanel() {
  const labels = I18N[currentLang].checkins;
  document.getElementById("checkin-title").textContent = labels.title;
  document.getElementById("checkin-storage-hint").textContent = accountUser ? I18N[currentLang].accounts.accountHint : labels.storageHint;
  updateAccountPanel();
  document.getElementById("checkin-import-hint").textContent = labels.importHint;
  document.getElementById("checkin-export").textContent = labels.export;
  document.getElementById("checkin-import").textContent = labels.import;
  checkinProgressEl.textContent = labels.progress(checkinStore.size, BUILDINGS.length);
  checkinProgressBar.max = BUILDINGS.length;
  checkinProgressBar.value = checkinStore.size;
  checkinProgressBar.setAttribute("aria-label", labels.progressLabel);
  checkinFilterButtons.forEach((button) => {
    button.textContent = labels[button.dataset.checkinFilter];
    button.setAttribute("aria-pressed", String(button.dataset.checkinFilter === activeCheckinFilter));
  });
  renderMyList();
  if (checkinMessage) showCheckinMessage(checkinMessage.key, checkinMessage.data, checkinMessage.error);
}

function formatVisitDate(date) {
  return new Intl.DateTimeFormat(currentLang === "zh" ? "zh-CN" : "en-GB", {
    year: "numeric", month: "short", day: "numeric",
  }).format(new Date(`${date}T12:00:00`));
}

function renderMyList() {
  const labels = I18N[currentLang].checkins;
  document.getElementById("my-list-title").textContent = labels.listTitle;
  document.getElementById("my-list-hint").textContent = labels.listHint;
  myListButtons.forEach((button) => {
    const wanted = button.dataset.listFilter === "wanted";
    button.textContent = wanted ? labels.listWant(checkinStore.wantSize) : labels.listVisited(checkinStore.size);
    button.setAttribute("aria-pressed", String(button.dataset.listFilter === activeListFilter));
  });
  const buildings = BUILDINGS.filter((building) => activeListFilter === "wanted"
    ? checkinStore.wants(building.id) : checkinStore.has(building.id));
  buildings.sort((a, b) => {
    if (activeListFilter === "visited") {
      const byDate = checkinStore.get(b.id).date.localeCompare(checkinStore.get(a.id).date);
      if (byDate) return byDate;
    }
    return a.name.localeCompare(b.name);
  });
  const empty = document.getElementById("my-list-empty");
  empty.textContent = activeListFilter === "wanted" ? labels.emptyWanted : labels.emptyVisited;
  empty.hidden = buildings.length > 0;
  myListItems.replaceChildren();
  buildings.forEach((building, index) => {
    const item = document.createElement("li");
    const locate = document.createElement("button");
    locate.type = "button";
    locate.className = "my-list-location";
    locate.dataset.buildingId = building.id;
    locate.setAttribute("aria-label", labels.findOnMap(building.name));
    const name = document.createElement("span");
    name.className = "my-list-name";
    name.textContent = building.name;
    const meta = document.createElement("span");
    meta.className = "my-list-meta";
    const record = checkinStore.get(building.id);
    meta.textContent = record ? `✓ ${formatVisitDate(record.date)}` : `☆ ${translateLabel("type", building.type)}`;
    locate.append(name, meta);
    if (record?.note) {
      const note = document.createElement("span");
      note.className = "my-list-note";
      note.textContent = record.note;
      locate.appendChild(note);
    }
    locate.addEventListener("click", () => focusBuilding(building.id));
    item.appendChild(locate);
    if (!record) {
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "my-list-remove";
      remove.textContent = "×";
      remove.setAttribute("aria-label", labels.removeWanted(building.name));
      remove.title = labels.removeWanted(building.name);
      remove.addEventListener("click", async () => {
        if (!await setWanted(building.id, false)) return;
        const remaining = myListItems.querySelectorAll(".my-list-location");
        (remaining[Math.min(index, remaining.length - 1)] || myListButtons[0]).focus();
      });
      item.appendChild(remove);
    }
    myListItems.appendChild(item);
  });
}

async function setWanted(id, wanted) {
  try {
    if (accountBusy) throw new Error("busy");
    await checkinStore.setWanted(id, wanted);
    refreshCheckins();
    showCheckinMessage(wanted ? "wantedSaved" : "wantedRemoved");
    return true;
  } catch (error) {
    showCheckinMessage(error.message, null, true);
    return false;
  }
}

function focusBuilding(id) {
  const entry = buildingMarkers.find(({ building }) => building.id === id);
  if (!entry) return;
  const { building, marker } = entry;
  const [start, end] = getActiveRange();
  const reset = !passesFilters(building) || building.year_start < start || building.year_end > end;
  if (reset) {
    activeCheckinFilter = "all";
    periodState.forEach((_, value) => periodState.set(value, true));
    typeState.forEach((_, value) => typeState.set(value, true));
    heritageState.forEach((_, value) => heritageState.set(value, true));
    setActiveTypeTab("all");
    renderFilters();
    setTypeFilterVisibility("all");
    updateTypeLegend("all");
    sliderEl.noUiSlider.set(DEFAULT_RANGE);
    updateCheckinPanel();
    updateMarkers();
  }
  setMobilePanel(false);
  map.setView([building.lat, building.lon], Math.max(map.getZoom(), 15), { animate: false });
  document.getElementById("map").scrollIntoView({ block: "center", behavior: "auto" });
  map.invalidateSize({ pan: false });
  marker.openPopup();
  marker.getPopup().getElement()?.querySelector(".checkin-primary")?.focus({ preventScroll: true });
  showCheckinMessage(reset ? "locatedReset" : "located", building.name);
}

myListButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeListFilter = button.dataset.listFilter;
    renderMyList();
  });
});

function refreshCheckins() {
  buildingMarkers.forEach(({ building, marker }) => {
    marker.setIcon(createMarkerIcon(building));
    marker.setPopupContent(createPopupContent(building));
  });
  updateCheckinPanel();
  updateMarkers();
}

checkinFilterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCheckinFilter = button.dataset.checkinFilter;
    updateCheckinPanel();
    updateMarkers();
  });
});

document.getElementById("checkin-export").addEventListener("click", () => {
  try {
    if (checkinStore.loadError === "storage") throw new Error("storage");
    const raw = checkinStore.loadError === "corrupt";
    const payload = raw ? checkinStorage.getItem(RomeCheckins.STORAGE_KEY) : checkinStore.exportJSON();
    if (payload === null) throw new Error("storage");
    const url = URL.createObjectURL(new Blob([payload], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `rome-visits-${raw ? "recovery-" : ""}${RomeCheckins.today()}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showCheckinMessage(raw ? "rawExported" : "exported");
  } catch { showCheckinMessage("storage", null, true); }
});

document.getElementById("checkin-import").addEventListener("click", () => checkinImportFile.click());
checkinImportFile.addEventListener("change", async () => {
  const file = checkinImportFile.files[0];
  const destinationStore = checkinStore;
  checkinImportFile.value = "";
  if (!file) return;
  if (file.size > 2 * 1024 * 1024) { showCheckinMessage("tooLarge", null, true); return; }
  let contents;
  try { contents = await file.text(); }
  catch { showCheckinMessage("readFile", null, true); return; }
  try {
    if (accountBusy || destinationStore !== checkinStore) throw new Error("busy");
    const result = await checkinStore.importJSON(contents);
    refreshCheckins();
    showCheckinMessage("imported", result);
  } catch (error) {
    showCheckinMessage(error.message === "invalid" ? "invalidFile" : error.message, null, true);
  }
});

window.addEventListener("storage", (event) => {
  if (accountUser) return;
  if (event.key !== RomeCheckins.STORAGE_KEY && event.key !== null) return;
  checkinStore = new RomeCheckins.Store(checkinStorage, BUILDINGS.map((building) => building.id));
  checkinMessage = null;
  checkinMessageEl.textContent = "";
  refreshCheckins();
  if (checkinStore.loadError) showCheckinMessage(checkinStore.loadError, null, true);
});

const periodState = new Map();
const typeState = new Map();
const heritageState = new Map();
let suppressPeriodSync = false;
const wikipediaImageCache = new Map();

function uniqueSorted(values, order = []) {
  const unique = Array.from(new Set(values));
  const ordered = [
    ...order.filter((value) => unique.includes(value)),
    ...unique.filter((value) => !order.includes(value)).sort(),
  ];
  return ordered;
}

function syncCheckboxes(value, checked) {
  const safeValue = value.replace(/"/g, '\\"');
  const nodes = document.querySelectorAll(
    `input[data-filter-value="${safeValue}"]`,
  );
  nodes.forEach((node) => {
    node.checked = checked;
  });
}

function buildFilterItems(container, items, stateMap, options = {}) {
  const {
    colorMap = null,
    swatch = "legend",
    onChange = null,
    countsMap = null,
    labelMap = null,
    labelFn = null,
  } = options;
  container.innerHTML = "";
  items.forEach((item) => {
    if (!stateMap.has(item)) {
      stateMap.set(item, true);
    }

    const label = document.createElement("label");
    label.className = "filter-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = stateMap.get(item);
    checkbox.value = item;
    checkbox.dataset.filterValue = item;
    checkbox.addEventListener("change", () => {
      stateMap.set(item, checkbox.checked);
      syncCheckboxes(item, checkbox.checked);
      if (onChange) {
        onChange();
      }
      updateMarkers();
    });

    let swatchEl = null;
    if (swatch === "legend") {
      swatchEl = document.createElement("span");
      if (colorMap && colorMap[item]) {
        swatchEl.className = `legend-dot ${colorMap[item].replace("marker-", "")}`;
      } else {
        swatchEl.className = "legend-dot neutral";
      }
    } else if (swatch === "type") {
      swatchEl = document.createElement("span");
      swatchEl.className = "type-icon";
      swatchEl.innerHTML = TYPE_SVGS[item] || TYPE_SVGS["Civic Architecture"];
    }

    const textWrap = document.createElement("span");
    textWrap.className = "filter-text-wrap";

    const text = document.createElement("span");
    text.className = "filter-text";
    const labelText = labelFn ? labelFn(item) : labelMap?.[item] || item;
    text.textContent = labelText;
    textWrap.appendChild(text);

    if (countsMap) {
      const count = countsMap.get(item) || 0;
      const countEl = document.createElement("span");
      countEl.className = "filter-count";
      countEl.textContent = `(${count})`;
      textWrap.appendChild(countEl);
    }

    label.appendChild(checkbox);
    if (swatchEl) {
      label.appendChild(swatchEl);
    }
    label.appendChild(textWrap);
    container.appendChild(label);
  });
}

function translateLabel(kind, value) {
  return LABELS[currentLang]?.[kind]?.[value] || value;
}

function renderPeriodLegend(periodsList) {
  if (!periodLegendEl) return;
  periodLegendEl.innerHTML = "";
  periodsList.forEach((period) => {
    const item = document.createElement("span");
    item.className = "legend-item";
    item.dataset.period = period;

    const dot = document.createElement("span");
    const colorClass =
      PERIOD_COLORS[period]?.replace("marker-", "") || "neutral";
    dot.className = `legend-dot ${colorClass}`;

    const label = document.createElement("span");
    label.textContent = translateLabel("period", period);

    item.appendChild(dot);
    item.appendChild(label);
    periodLegendEl.appendChild(item);
  });
}

const periods = uniqueSorted(
  BUILDINGS.map((b) => b.period),
  PERIOD_ORDER,
);
const types = uniqueSorted(
  BUILDINGS.map((b) => b.type),
  TYPE_ORDER,
);
const periodCounts = BUILDINGS.reduce((map, building) => {
  map.set(building.period, (map.get(building.period) || 0) + 1);
  return map;
}, new Map());
const typeCounts = BUILDINGS.reduce((map, building) => {
  map.set(building.type, (map.get(building.type) || 0) + 1);
  return map;
}, new Map());
const heritages = uniqueSorted(
  BUILDINGS.map((b) => b.heritage).filter(Boolean),
  HERITAGE_ORDER,
);
const heritageCounts = BUILDINGS.reduce((map, building) => {
  if (!building.heritage) return map;
  map.set(building.heritage, (map.get(building.heritage) || 0) + 1);
  return map;
}, new Map());

function renderFilters() {
  buildFilterItems(periodFiltersEl, periods, periodState, {
    colorMap: PERIOD_COLORS,
    swatch: "legend",
    countsMap: periodCounts,
    onChange: () => updateRangeForSelectedPeriods(),
    labelMap: LABELS[currentLang].period,
  });

  buildFilterItems(typeFiltersAllEl, types, typeState, {
    swatch: "type",
    countsMap: typeCounts,
    labelMap: LABELS[currentLang].type,
  });

  buildFilterItems(heritageFiltersEl, heritages, heritageState, {
    swatch: null,
    countsMap: heritageCounts,
    labelMap: LABELS[currentLang].heritage,
  });
}
const architectureTypes = types.filter((type) =>
  ARCHITECTURE_SUBTYPES.includes(type),
);
const landscapeTypes = types.filter(
  (type) => type === "Landscape Architecture",
);
const urbanTypes = types.filter((type) => type === "Urban Space");
const allTypes = types;

renderFilters();
renderPeriodLegend(periods);

const typeTabs = document.querySelectorAll(".type-tab");
let activeTypeTab = "all";

function setActiveTypeTab(tabName) {
  activeTypeTab = tabName;
  typeTabs.forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.tab === tabName);
  });
}

function setTypeFilterVisibility(tabName) {
  const presets = {
    all: new Set(allTypes),
    architecture: new Set(architectureTypes),
    landscape: new Set(landscapeTypes),
    urban: new Set(urbanTypes),
  };
  const allowed = presets[tabName] || new Set(allTypes);
  const labels = typeFiltersAllEl.querySelectorAll(".filter-item");
  labels.forEach((label) => {
    const input = label.querySelector("input");
    if (!input) return;
    label.style.display = allowed.has(input.value) ? "flex" : "none";
  });
}

function setTypePreset(tabName) {
  const presets = {
    all: allTypes,
    architecture: architectureTypes,
    landscape: landscapeTypes,
    urban: urbanTypes,
  };
  const active = new Set(presets[tabName] || allTypes);

  allTypes.forEach((type) => {
    const enabled = active.has(type);
    typeState.set(type, enabled);
    syncCheckboxes(type, enabled);
  });

  updateMarkers();
}

typeTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const tabName = tab.dataset.tab;
    setActiveTypeTab(tabName);
    setTypeFilterVisibility(tabName);
    setTypePreset(tabName);
    updateTypeLegend(tabName);
  });
});

setActiveTypeTab("all");
setTypeFilterVisibility("all");
const typeLegendEl = document.getElementById("type-legend");
let typeLegendItems = [];

function buildTypeLegend() {
  if (!typeLegendEl) return;
  typeLegendEl.innerHTML = "";
  TYPE_LEGEND_ITEMS.forEach((item) => {
    const span = document.createElement("span");
    span.className = "type-legend-item";
    span.dataset.type = item.key;

    const icon = document.createElement("span");
    icon.className = "type-icon";
    icon.innerHTML = TYPE_SVGS[item.type] || TYPE_SVGS["Civic Architecture"];

    const label = document.createElement("span");
    label.textContent = translateLabel("type", item.type);

    span.appendChild(icon);
    span.appendChild(label);
    typeLegendEl.appendChild(span);
  });
  typeLegendItems = Array.from(
    typeLegendEl.querySelectorAll(".type-legend-item"),
  );
}

buildTypeLegend();
updateTypeLegend("all");

function updateTypeLegend(tabName) {
  const presets = {
    all: new Set(["religious", "civic", "monument", "landscape", "urban"]),
    architecture: new Set(["religious", "civic", "monument"]),
    landscape: new Set(["landscape"]),
    urban: new Set(["urban"]),
  };
  const allowed = presets[tabName] || presets.all;
  typeLegendItems.forEach((item) => {
    const key = item.dataset.type;
    item.style.display = allowed.has(key) ? "inline-flex" : "none";
  });
}

noUiSlider.create(sliderEl, {
  start: DEFAULT_RANGE,
  connect: true,
  range: {
    min: DEFAULT_RANGE[0],
    max: DEFAULT_RANGE[1],
  },
  step: 1,
  tooltips: true,
  format: {
    to: (value) => Math.round(value),
    from: (value) => Number(value),
  },
});

function formatYear(year, lang = currentLang) {
  if (lang === "zh") {
    return year < 0 ? `公元前${Math.abs(year)}年` : `公元${year}年`;
  }
  if (year < 0) {
    return `${Math.abs(year)} BC`;
  }
  return `${year} AD`;
}

function getActiveRange() {
  return sliderEl.noUiSlider.get().map((value) => Number(value));
}

function updateReadout() {
  const [start, end] = getActiveRange();
  if (currentLang === "zh") {
    rangeReadout.textContent = `显示建成于${formatYear(start)}至${formatYear(end)}之间的建筑。`;
    return;
  }
  rangeReadout.textContent = `Showing buildings completed between ${formatYear(start)} and ${formatYear(end)}.`;
}

function updateStaticText() {
  updateTravelText();
  const langPack = I18N[currentLang];
  document.title = langPack.title;
  if (titleEl) titleEl.textContent = langPack.title;
  if (taglineEl) taglineEl.textContent = langPack.tagline;
  if (filtersTitleEl) filtersTitleEl.textContent = langPack.filters;
  if (periodTitleEl) periodTitleEl.textContent = langPack.period;
  if (typeTitleEl) typeTitleEl.textContent = langPack.type;
  if (heritageTitleEl) heritageTitleEl.textContent = langPack.heritage;
  if (sliderTitleEl) sliderTitleEl.textContent = langPack.constructionWindow;
  if (resetBtn) resetBtn.textContent = langPack.resetRange;

  typeTabs.forEach((tab) => {
    const key = tab.dataset.tab;
    if (langPack.tabs[key]) {
      tab.textContent = langPack.tabs[key];
    }
  });

  document.documentElement.lang = currentLang === "zh" ? "zh" : "en";
  updateCheckinPanel();
  updateReadout();
}

function setLanguage(lang) {
  if (!I18N[lang]) return;
  currentLang = lang;
  langButtons.forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.lang === lang);
  });

  updateStaticText();
  renderFilters();
  renderPeriodLegend(periods);
  setTypeFilterVisibility(activeTypeTab);
  buildTypeLegend();
  updateTypeLegend(activeTypeTab);
  rebuildMarkers();
  updateMarkers();
}

function updateRangeForSelectedPeriods() {
  const activePeriods = new Set(
    Array.from(periodState.entries())
      .filter(([, enabled]) => enabled)
      .map(([period]) => period),
  );

  if (!activePeriods.size) {
    suppressPeriodSync = true;
    sliderEl.noUiSlider.set(DEFAULT_RANGE);
    updateReadout();
    return;
  }

  const ranges = Array.from(activePeriods)
    .map((period) => PERIOD_RANGES[period])
    .filter(Boolean);
  const minStart = Math.min(...ranges.map((range) => range.start));
  const maxEnd = Math.max(...ranges.map((range) => range.end));

  suppressPeriodSync = true;
  sliderEl.noUiSlider.set([minStart, maxEnd]);
  updateReadout();
}

function updatePeriodsForRange() {
  const [start, end] = getActiveRange();
  const activePeriods = new Set();

  periods.forEach((period) => {
    const range = PERIOD_RANGES[period];
    if (!range) return;
    const overlaps = range.end >= start && range.start <= end;
    if (overlaps) {
      activePeriods.add(period);
    }
  });

  periods.forEach((period) => {
    const enabled = activePeriods.has(period);
    periodState.set(period, enabled);
    syncCheckboxes(period, enabled);
  });
}

function updateFilterCounts(container, countsMap) {
  const labels = container.querySelectorAll(".filter-item");
  labels.forEach((label) => {
    const input = label.querySelector("input");
    const countEl = label.querySelector(".filter-count");
    if (!input || !countEl) return;
    const count = countsMap.get(input.value) || 0;
    countEl.textContent = `(${count})`;
  });
}

function updateDynamicCounts() {
  const [start, end] = getActiveRange();
  const typeCountsDynamic = new Map();
  const heritageCountsDynamic = new Map();

  BUILDINGS.forEach((building) => {
    const inRange = building.year_start >= start && building.year_end <= end;
    if (!inRange) return;
    if (!passesFilters(building)) return;
    typeCountsDynamic.set(
      building.type,
      (typeCountsDynamic.get(building.type) || 0) + 1,
    );
    if (building.heritage) {
      heritageCountsDynamic.set(
        building.heritage,
        (heritageCountsDynamic.get(building.heritage) || 0) + 1,
      );
    }
  });

  updateFilterCounts(typeFiltersAllEl, typeCountsDynamic);
  updateFilterCounts(heritageFiltersEl, heritageCountsDynamic);
}

function getImageUrl(building) {
  return (
    building.image || PERIOD_IMAGES[building.period] || PERIOD_IMAGES.Modern
  );
}

function getWikipediaTitle(building) {
  return WIKIPEDIA_TITLE_OVERRIDES[building.name] || building.name;
}

async function fetchWikipediaImage(title) {
  const normalized = title.replace(/ /g, "_");
  const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(normalized)}`;
  try {
    const response = await fetch(url);
    if (!response.ok) return null;
    const data = await response.json();
    if (data.type === "disambiguation") return null;
    if (data.originalimage && data.originalimage.source)
      return data.originalimage.source;
    if (data.thumbnail && data.thumbnail.source) return data.thumbnail.source;
  } catch (error) {
    return null;
  }
  return null;
}

function getTypeClass(type) {
  if (type === "Religious Architecture") return "type-religious";
  if (type === "Civic Architecture") return "type-civic";
  if (type === "Monument") return "type-monument";
  if (type === "Landscape Architecture") return "type-landscape";
  if (type === "Urban Space") return "type-urban";
  return "type-civic";
}

function createMarkerIcon(building) {
  const period = building.period;
  const markerClass = PERIOD_COLORS[period] || "marker-modern";
  const typeClass = getTypeClass(building.type);
  const iconSvg = TYPE_SVGS[building.type] || TYPE_SVGS["Civic Architecture"];
  const visited = checkinStore.has(building.id);
  const wanted = checkinStore.wants(building.id);
  return L.divIcon({
    className: "",
    html: `<div class="marker-icon ${markerClass} ${typeClass}${visited || wanted ? " has-status" : ""}${visited ? " is-visited" : ""}">${iconSvg}${visited ? '<span class="checkin-badge" aria-hidden="true">✓</span>' : wanted ? '<span class="checkin-badge wanted-badge" aria-hidden="true">☆</span>' : ""}</div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
  });

}

function createCheckinControls(building) {
  const labels = I18N[currentLang].checkins;
  const record = checkinStore.get(building.id);
  const section = document.createElement("section");
  section.className = "popup-checkin";
  const summary = document.createElement("div");
  const status = document.createElement("p");
  status.className = "checkin-status";
  if (record) {
    const formatted = formatVisitDate(record.date);
    status.textContent = labels.visitStatus(formatted);
    summary.appendChild(status);
    if (record.note) {
      const note = document.createElement("p");
      note.className = "checkin-note";
      note.textContent = record.note;
      summary.appendChild(note);
    }
  }
  const actions = document.createElement("div");
  actions.className = "checkin-popup-actions";
  const message = document.createElement("p");
  message.className = "checkin-message is-error";
  message.setAttribute("role", "alert");

  async function commit(date, note, remove = false) {
    try {
      if (accountBusy) throw new Error("busy");
      section.querySelectorAll("button").forEach(button => { button.disabled = true; });
      if (remove) await checkinStore.remove(building.id);
      else await checkinStore.save(building.id, date, note);
      refreshCheckins();
      showCheckinMessage(remove ? "removed" : "saved");
      const item = buildingMarkers.find((entry) => entry.building.id === building.id);
      if (item?.marker.isPopupOpen()) item.marker.getPopup().getElement()?.querySelector(".checkin-primary")?.focus();
    } catch (error) {
      showCheckinMessage(error.message, null, true);
      message.textContent = checkinMessageEl.textContent;
    } finally {
      section.querySelectorAll("button").forEach(button => { button.disabled = false; });
    }
  }

  const primary = document.createElement("button");
  primary.type = "button";
  primary.className = "checkin-primary";
  primary.textContent = record ? labels.edit : labels.add;
  actions.appendChild(primary);
  if (!record) {
    const want = document.createElement("button");
    const wanted = checkinStore.wants(building.id);
    want.type = "button";
    want.className = "checkin-want";
    want.textContent = wanted ? labels.wantRemove : labels.wantAdd;
    want.setAttribute("aria-pressed", String(wanted));
    want.addEventListener("click", async () => {
      if (await setWanted(building.id, !wanted)) {
        const entry = buildingMarkers.find(({ building: item }) => item.id === building.id);
        if (entry?.marker.isPopupOpen()) entry.marker.getPopup().getElement()?.querySelector(".checkin-want")?.focus();
      } else {
        message.textContent = checkinMessageEl.textContent;
      }
    });
    actions.appendChild(want);
  }
  if (record) {
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "checkin-remove";
    remove.textContent = labels.remove;
    remove.addEventListener("click", () => commit(null, null, true));
    actions.appendChild(remove);
  }

  const form = document.createElement("form");
  form.className = "checkin-form";
  form.hidden = true;
  const dateLabel = document.createElement("label");
  dateLabel.htmlFor = `visit-date-${building.id}`;
  dateLabel.textContent = labels.date;
  const dateInput = document.createElement("input");
  dateInput.type = "date";
  dateInput.id = dateLabel.htmlFor;
  dateInput.required = true;
  dateInput.min = "0001-01-01";
  dateInput.max = RomeCheckins.today();
  dateInput.value = record?.date || RomeCheckins.today();
  const noteLabel = document.createElement("label");
  noteLabel.htmlFor = `visit-note-${building.id}`;
  noteLabel.textContent = labels.note;
  const noteInput = document.createElement("textarea");
  noteInput.id = noteLabel.htmlFor;
  noteInput.rows = 3;
  noteInput.maxLength = RomeCheckins.MAX_NOTE_LENGTH;
  noteInput.placeholder = labels.notePlaceholder;
  noteInput.value = record?.note || "";
  const noteHint = document.createElement("p");
  noteHint.id = `visit-note-hint-${building.id}`;
  noteHint.className = "checkin-hint";
  noteHint.textContent = labels.noteHint;
  noteInput.setAttribute("aria-describedby", noteHint.id);
  const formActions = document.createElement("div");
  formActions.className = "checkin-popup-actions";
  const save = document.createElement("button");
  save.type = "submit";
  save.className = "checkin-primary";
  save.textContent = labels.save;
  const cancel = document.createElement("button");
  cancel.type = "button";
  cancel.textContent = labels.cancel;
  cancel.addEventListener("click", () => {
    form.hidden = true;
    summary.hidden = false;
    actions.hidden = false;
    message.textContent = "";
    dateInput.value = record?.date || RomeCheckins.today();
    noteInput.value = record?.note || "";
    primary.focus();
  });
  formActions.append(save, cancel);
  form.append(dateLabel, dateInput, noteLabel, noteInput, noteHint, formActions);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    commit(dateInput.value, noteInput.value);
  });
  primary.addEventListener("click", () => {
    if (!record) { commit(RomeCheckins.today(), ""); return; }
    summary.hidden = true;
    actions.hidden = true;
    form.hidden = false;
    dateInput.max = RomeCheckins.today();
    dateInput.focus();
  });
  section.append(summary, actions, form, message);
  return section;
}

function createPopupContent(building) {
  const imageUrl = building.image || wikipediaImageCache.get(getWikipediaTitle(building)) || getImageUrl(building);
  const wikiTitle = getWikipediaTitle(building);
  const popupLabels = I18N[currentLang].popup;
  const architectLine = building.architect
    ? currentLang === "zh"
      ? `建筑师：${building.architect}`
      : `Architect: ${building.architect}`
    : null;
  const heritageLine = building.heritage
    ? `${popupLabels.heritage}: ${translateLabel("heritage", building.heritage)}`
    : null;
  const content = document.createElement("div");
  content.className = "popup-card";
  content.innerHTML = `
      <img src="${imageUrl}" alt="${building.name}" loading="lazy" data-wiki-title="${wikiTitle}" />
      <div class="popup-title">${building.name}</div>
      <div class="popup-meta">${formatYear(building.year_start)} - ${formatYear(building.year_end)}</div>
      <div class="popup-meta">${popupLabels.period}: ${translateLabel("period", building.period)}</div>
      <div class="popup-meta">${popupLabels.type}: ${translateLabel("type", building.type)}</div>
      ${heritageLine ? `<div class="popup-meta">${heritageLine}</div>` : ""}
      ${architectLine ? `<div class="popup-meta">${architectLine}</div>` : ""}
      <div>${building.description}</div>
  `;
  content.appendChild(createCheckinControls(building));
  const directions = document.createElement("a");
  const url = new URL("https://www.google.com/maps/dir/");
  url.searchParams.set("api", "1");
  url.searchParams.set("destination", `${building.lat},${building.lon}`);
  url.searchParams.set("travelmode", "walking");
  directions.href = url.href;
  directions.target = "_blank";
  directions.rel = "noopener noreferrer";
  directions.className = "directions-link";
  directions.textContent = I18N[currentLang].travel.directions;
  directions.title = I18N[currentLang].travel.walking;
  directions.setAttribute("aria-label", `${building.name} · ${I18N[currentLang].travel.walking}`);
  content.appendChild(directions);
  return content;
}

function createMarker(building) {
  const marker = L.marker([building.lat, building.lon], {
    icon: createMarkerIcon(building),
    title: building.name,
  });
  marker.bindPopup(createPopupContent(building), { maxWidth: 290, maxHeight: 360 });
  marker.on("popupopen", async (event) => {
    if (building.image) return;
    const img = event.popup.getElement().querySelector("img[data-wiki-title]");
    if (!img) return;
    const title = img.dataset.wikiTitle;
    if (!title) return;
    if (wikipediaImageCache.has(title)) {
      const cached = wikipediaImageCache.get(title);
      if (cached) {
        img.src = cached;
      }
      return;
    }
    const fetched = await fetchWikipediaImage(title);
    wikipediaImageCache.set(title, fetched);
    if (fetched) {
      img.src = fetched;
    }
  });
  return marker;
}

let buildingMarkers = [];

function rebuildMarkers() {
  markerLayer.clearLayers();
  buildingMarkers = BUILDINGS.map((building) => ({
    building,
    marker: createMarker(building),
  }));
}

function passesFilters(building) {
  const { period, type, heritage } = building;
  const heritageOk = heritage ? heritageState.get(heritage) : true;
  const visited = checkinStore.has(building.id);
  const checkinOk = activeCheckinFilter === "all" || (activeCheckinFilter === "wanted"
    ? checkinStore.wants(building.id) : activeCheckinFilter === "visited" ? visited : !visited);
  return periodState.get(period) && typeState.get(type) && heritageOk && checkinOk;
}

function updateMarkers() {
  const [start, end] = getActiveRange();

  buildingMarkers.forEach(({ building, marker }) => {
    const inRange = building.year_start >= start && building.year_end <= end;

    if (passesFilters(building) && inRange) {
      if (!markerLayer.hasLayer(marker)) markerLayer.addLayer(marker);
    } else if (markerLayer.hasLayer(marker)) {
      markerLayer.removeLayer(marker);
    }
  });

  updateReadout();
  updateDynamicCounts();
}

sliderEl.noUiSlider.on("update", () => {
  if (!suppressPeriodSync) {
    updatePeriodsForRange();
  }
  updateMarkers();
});
sliderEl.noUiSlider.on("set", () => {
  suppressPeriodSync = false;
});
resetBtn.addEventListener("click", () => {
  sliderEl.noUiSlider.set(DEFAULT_RANGE);
});

langButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    setLanguage(btn.dataset.lang);
  });
});

setLanguage(currentLang);
if (checkinStore.loadError) showCheckinMessage(checkinStore.loadError, null, true);
initializeAccount();
