const state = {
  mode: "search",
  language: "en",
  qr: null,
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

const text = {
  en: {
    htmlLang: "en",
    title: "Google Maps Link Generator | Search, Directions, Map & Street View URL",
    description:
      "Free Google Maps Link Generator to create share-ready Search, Directions, Map View, and Street View URLs with QR codes.",
    ogDescription:
      "Generate Google Maps links for search, directions, map view, and Street View quickly from your browser.",
    locale: "en_US",
    generatorAria: "Map link generator",
    modeTabsAria: "Choose link type",
    heroCopy:
      "Create Google Maps links for Search, Directions, Map View, and Street View with automatic encoding and a ready-to-share QR code.",
    searchQueryLabel: "Place, address, or coordinates",
    searchQueryPlaceholder: "Example: Monas Jakarta",
    placeIdLabel: "Place ID",
    optional: "optional",
    originLabel: "Origin",
    originPlaceholder: "Starting point",
    destinationLabel: "Destination",
    destinationPlaceholder: "Destination place",
    travelModeLabel: "Travel mode",
    waypointsLabel: "Waypoints",
    waypointsHint: "optional, one per line",
    navigateLabel: "Open navigation mode when available",
    centerLabel: "Center coordinates",
    zoomLabel: "Zoom",
    basemapLabel: "Basemap",
    layerLabel: "Layer",
    viewpointLabel: "Viewpoint coordinates or Pano ID",
    panoIdLabel: "Pano ID",
    headingLabel: "Heading",
    pitchLabel: "Pitch",
    fovLabel: "FOV",
    utmSummary: "Optional UTM tracking",
    resultTitle: "Your link is ready",
    copyBtn: "Copy Link",
    openMaps: "Open Maps",
    qrEyebrow: "QR Code",
    qrTitle: "Scan-ready Google Maps QR",
    qrAria: "Generated QR Code",
    qrMessage: "QR code updates automatically from the generated link.",
    qrUnavailable: "QR library could not load. Check your internet connection, then refresh the page.",
    downloadQr: "Download QR",
    aboutTitle: "Create Google Maps URLs Faster",
    aboutCopy:
      "This tool helps you create clean Google Maps links for websites, business catalogs, digital invitations, landing pages, and WhatsApp messages. Choose a link type, enter a place or coordinates, then copy the generated URL.",
    searchSeo: "Create a search link for a place, address, business keyword, or coordinates.",
    directionsSeo: "Create a route from origin to destination with driving, walking, transit, and more.",
    mapSeo: "Create map views or Street View panoramas with coordinates, zoom, heading, pitch, and FOV.",
    searchRequired: "Enter a place, address, keyword, or coordinates for Search.",
    destinationRequired: "Enter a destination to create a Directions link.",
    panoRequired: "Enter viewpoint coordinates or a Pano ID for Street View.",
    tooLong: "The URL exceeds the 2,048 character limit. Remove parameters or waypoints.",
    valid: "The link is valid and encoded automatically.",
    copied: "Link copied.",
    qrDownloaded: "QR code downloaded.",
    qrBlocked: "Create a valid link first to generate the QR code.",
  },
  id: {
    htmlLang: "id",
    title: "Google Maps Link Generator | URL Search, Directions, Map & Street View",
    description:
      "Google Maps Link Generator gratis untuk membuat URL Search, Directions, Map View, dan Street View lengkap dengan QR Code.",
    ogDescription:
      "Generate link Google Maps untuk search, directions, map view, dan Street View secara cepat dari browser.",
    locale: "id_ID",
    generatorAria: "Generator link peta",
    modeTabsAria: "Pilih tipe link",
    heroCopy:
      "Buat link Google Maps untuk Search, Directions, Map View, dan Street View yang otomatis encoded dan siap dibagikan sebagai QR Code.",
    searchQueryLabel: "Tempat, alamat, atau koordinat",
    searchQueryPlaceholder: "Contoh: Monas Jakarta",
    placeIdLabel: "Place ID",
    optional: "opsional",
    originLabel: "Origin",
    originPlaceholder: "Lokasi awal",
    destinationLabel: "Destination",
    destinationPlaceholder: "Lokasi tujuan",
    travelModeLabel: "Travel mode",
    waypointsLabel: "Waypoints",
    waypointsHint: "opsional, pisahkan baris",
    navigateLabel: "Langsung mode navigate bila tersedia",
    centerLabel: "Center koordinat",
    zoomLabel: "Zoom",
    basemapLabel: "Basemap",
    layerLabel: "Layer",
    viewpointLabel: "Viewpoint koordinat atau Pano ID",
    panoIdLabel: "Pano ID",
    headingLabel: "Heading",
    pitchLabel: "Pitch",
    fovLabel: "FOV",
    utmSummary: "UTM tracking opsional",
    resultTitle: "Link siap dipakai",
    copyBtn: "Copy Link",
    openMaps: "Open Maps",
    qrEyebrow: "QR Code",
    qrTitle: "QR Google Maps siap scan",
    qrAria: "QR Code yang sudah dibuat",
    qrMessage: "QR Code otomatis mengikuti link yang sedang dibuat.",
    qrUnavailable: "Library QR gagal dimuat. Cek koneksi internet, lalu refresh halaman.",
    downloadQr: "Download QR",
    aboutTitle: "Buat Google Maps URL dengan Cepat",
    aboutCopy:
      "Tool ini membantu membuat link Google Maps yang rapi untuk kebutuhan website, katalog bisnis, undangan digital, landing page, dan pesan WhatsApp. Pilih tipe link, isi lokasi atau koordinat, lalu copy URL yang sudah dibuat otomatis.",
    searchSeo: "Buat link pencarian tempat, alamat, keyword bisnis, atau koordinat.",
    directionsSeo: "Buat rute dari origin ke destination dengan mode driving, walking, transit, dan lainnya.",
    mapSeo: "Buat tampilan peta atau panorama Street View memakai koordinat, zoom, heading, pitch, dan FOV.",
    searchRequired: "Isi tempat, alamat, keyword, atau koordinat untuk Search.",
    destinationRequired: "Isi destination untuk membuat link Directions.",
    panoRequired: "Isi viewpoint koordinat atau Pano ID untuk Street View.",
    tooLong: "URL melebihi batas 2.048 karakter. Kurangi parameter atau waypoint.",
    valid: "Link valid dan sudah di-encode otomatis.",
    copied: "Link berhasil dicopy.",
    qrDownloaded: "QR Code berhasil didownload.",
    qrBlocked: "Buat link yang valid dulu untuk menghasilkan QR Code.",
  },
};

const fields = {
  searchQuery: $("#searchQuery"),
  queryPlaceId: $("#queryPlaceId"),
  origin: $("#origin"),
  destination: $("#destination"),
  travelmode: $("#travelmode"),
  waypoints: $("#waypoints"),
  navigate: $("#navigate"),
  center: $("#center"),
  zoom: $("#zoom"),
  basemap: $("#basemap"),
  layer: $("#layer"),
  viewpoint: $("#viewpoint"),
  panoId: $("#panoId"),
  heading: $("#heading"),
  pitch: $("#pitch"),
  fov: $("#fov"),
  utmSource: $("#utmSource"),
  utmCampaign: $("#utmCampaign"),
};

const resultUrl = $("#resultUrl");
const urlLength = $("#urlLength");
const formMessage = $("#formMessage");
const qrMessage = $("#qrMessage");
const openLink = $("#openLink");
const copyBtn = $("#copyBtn");
const downloadQrBtn = $("#downloadQrBtn");
const languageToggle = $("#languageToggle");
const qrCode = $("#qrCode");

function t(key) {
  return text[state.language][key];
}

function value(name) {
  return fields[name].value.trim();
}

function appendIfPresent(params, key, nextValue) {
  if (nextValue !== "" && nextValue !== null && nextValue !== undefined) {
    params.set(key, nextValue);
  }
}

function appendUtm(params) {
  appendIfPresent(params, "utm_source", value("utmSource"));
  appendIfPresent(params, "utm_campaign", value("utmCampaign"));
}

function buildUrl() {
  const params = new URLSearchParams({ api: "1" });
  let baseUrl = "https://www.google.com/maps/search/";
  let error = "";

  if (state.mode === "search") {
    const query = value("searchQuery");
    const placeId = value("queryPlaceId");

    if (!query) {
      error = t("searchRequired");
    }

    appendIfPresent(params, "query", query);
    appendIfPresent(params, "query_place_id", placeId);
  }

  if (state.mode === "directions") {
    baseUrl = "https://www.google.com/maps/dir/";
    const destination = value("destination");
    const waypoints = value("waypoints")
      .split(/\r?\n/)
      .map((item) => item.trim())
      .filter(Boolean);

    if (!destination) {
      error = t("destinationRequired");
    }

    appendIfPresent(params, "origin", value("origin"));
    appendIfPresent(params, "destination", destination);
    appendIfPresent(params, "travelmode", value("travelmode"));
    appendIfPresent(params, "waypoints", waypoints.join("|"));

    if (fields.navigate.checked) {
      params.set("dir_action", "navigate");
    }
  }

  if (state.mode === "map") {
    baseUrl = "https://www.google.com/maps/@";
    params.set("map_action", "map");
    appendIfPresent(params, "center", value("center"));
    appendIfPresent(params, "zoom", value("zoom"));
    appendIfPresent(params, "basemap", value("basemap"));
    appendIfPresent(params, "layer", value("layer"));
  }

  if (state.mode === "pano") {
    baseUrl = "https://www.google.com/maps/@";
    params.set("map_action", "pano");

    const viewpoint = value("viewpoint");
    const panoId = value("panoId");

    if (!viewpoint && !panoId) {
      error = t("panoRequired");
    }

    appendIfPresent(params, "viewpoint", viewpoint);
    appendIfPresent(params, "pano", panoId);
    appendIfPresent(params, "heading", value("heading"));
    appendIfPresent(params, "pitch", value("pitch"));
    appendIfPresent(params, "fov", value("fov"));
  }

  appendUtm(params);

  return {
    url: `${baseUrl}?${params.toString()}`,
    error,
  };
}

function setFormMessage(message, isOk = false) {
  formMessage.textContent = message;
  formMessage.classList.toggle("ok", isOk);
}

function drawQrIcon() {
  const canvas = qrCode.querySelector("canvas");
  if (!canvas) {
    return;
  }

  const context = canvas.getContext("2d");
  const icon = new Image();
  icon.src = "./assets/googlemap.png";
  icon.onload = () => {
    const size = canvas.width * 0.2;
    const x = (canvas.width - size) / 2;
    const y = (canvas.height - size) / 2;
    const padding = canvas.width * 0.035;

    context.fillStyle = "#ffffff";
    context.beginPath();
    context.arc(canvas.width / 2, canvas.height / 2, size * 0.58, 0, Math.PI * 2);
    context.fill();
    context.drawImage(icon, x + padding / 2, y + padding / 2, size - padding, size - padding);
  };
}

function updateQr(url, canGenerate) {
  downloadQrBtn.disabled = !canGenerate;

  if (!window.QRCode) {
    qrCode.innerHTML = "";
    qrMessage.textContent = t("qrUnavailable");
    return;
  }

  if (!canGenerate) {
    qrCode.innerHTML = "";
    qrMessage.textContent = t("qrBlocked");
    return;
  }

  qrCode.innerHTML = "";
  state.qr = new QRCode(qrCode, {
    text: url,
    width: 280,
    height: 280,
    colorDark: "#000000",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.H,
  });

  qrMessage.textContent = t("qrMessage");
  window.setTimeout(drawQrIcon, 40);
}

function updateResult() {
  const { url, error } = buildUrl();
  const tooLong = url.length > 2048;
  const canUse = !error && !tooLong;

  resultUrl.value = url;
  urlLength.textContent = `${url.length} / 2048`;
  urlLength.classList.toggle("warning", tooLong);

  openLink.href = url;
  openLink.classList.toggle("disabled", !canUse);
  copyBtn.disabled = !canUse;

  if (tooLong) {
    setFormMessage(t("tooLong"));
  } else {
    setFormMessage(error || t("valid"), !error);
  }

  updateQr(url, canUse);
}

function setMode(mode) {
  state.mode = mode;

  $$(".mode-tab").forEach((button) => {
    button.classList.toggle("active", button.dataset.mode === mode);
  });

  $$(".form-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.dataset.panel === mode);
  });

  updateResult();
}

function setLanguage(language) {
  state.language = language;
  const dictionary = text[language];

  document.documentElement.lang = dictionary.htmlLang;
  document.title = dictionary.title;
  document.querySelector('meta[name="description"]').setAttribute("content", dictionary.description);
  document.querySelector('meta[property="og:description"]').setAttribute("content", dictionary.ogDescription);
  document.querySelector('meta[name="twitter:description"]').setAttribute("content", dictionary.description);
  document.querySelector('meta[property="og:locale"]').setAttribute("content", dictionary.locale);

  $$("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    element.textContent = dictionary[key];
  });

  $$("[data-i18n-placeholder]").forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    element.setAttribute("placeholder", dictionary[key]);
  });

  $$("[data-i18n-aria]").forEach((element) => {
    const key = element.dataset.i18nAria;
    element.setAttribute("aria-label", dictionary[key]);
  });

  languageToggle.checked = language === "id";
  updateResult();
}

async function copyResult() {
  const { error } = buildUrl();

  if (error || resultUrl.value.length > 2048) {
    return;
  }

  try {
    await navigator.clipboard.writeText(resultUrl.value);
  } catch {
    resultUrl.select();
    document.execCommand("copy");
  }

  setFormMessage(t("copied"), true);
}

function downloadQr() {
  const canvas = qrCode.querySelector("canvas");

  if (!canvas) {
    return;
  }

  const link = document.createElement("a");
  link.download = "google-maps-qr.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
  setFormMessage(t("qrDownloaded"), true);
}

function setExampleValues() {
  fields.searchQuery.value = "Monas Jakarta";
  fields.destination.value = "Borobudur Temple";
  fields.center.value = "-6.175392, 106.827153";
  fields.viewpoint.value = "48.857832, 2.295226";
}

$$(".mode-tab").forEach((button) => {
  button.addEventListener("click", () => setMode(button.dataset.mode));
});

Object.values(fields).forEach((field) => {
  field.addEventListener("input", updateResult);
  field.addEventListener("change", updateResult);
});

languageToggle.addEventListener("change", () => {
  setLanguage(languageToggle.checked ? "id" : "en");
});

copyBtn.addEventListener("click", copyResult);
downloadQrBtn.addEventListener("click", downloadQr);
openLink.addEventListener("click", (event) => {
  const { error } = buildUrl();
  if (error || resultUrl.value.length > 2048) {
    event.preventDefault();
  }
});

setExampleValues();
setLanguage("en");
