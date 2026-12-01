const TOOLS = [
  { id: "grammar-platform", group: "core", zh: "文法學習平台", en: "Grammar Platform", code: "CORE · 01", file: "grammar-platform/index.html", color: "#aab7c9" },
  { id: "cap-grammar", group: "core", zh: "會考文法", en: "CAP Grammar", code: "CORE · 02", file: "cap-grammar/index.html", color: "#e6a23c" },
  { id: "grammar-music", group: "music", zh: "聽歌學文法", en: "Grammar Music Garden", code: "MUSIC · 01", file: "music-garden/learning/index.html", color: "#5bbf9b" },
  { id: "irregular-nouns", group: "forms", zh: "不規則名詞複數", en: "Irregular Nouns", code: "FORM · N", file: "grammar-platform/irregular/nouns/index.html", color: "#d9e3ef" },
  { id: "irregular-verbs", group: "forms", zh: "不規則動詞", en: "Irregular Verbs", code: "FORM · V", file: "grammar-platform/irregular/verbs/index.html", color: "#ed5f78" }
];

const GROUP_LABELS = { core: "Core systems", music: "Music learning", forms: "Irregular forms" };
const state = { tool: "grammar-platform", loadTimer: null, resizeObserver: null };
const el = {
  core: document.querySelector("#coreTools"),
  music: document.querySelector("#musicTools"),
  forms: document.querySelector("#formTools"),
  directory: document.querySelector("#toolDirectory"),
  stage: document.querySelector("#practiceStage"),
  frame: document.querySelector("#practiceFrame"),
  loading: document.querySelector("#loadingState"),
  error: document.querySelector("#errorState"),
  retry: document.querySelector("#retryButton"),
  activeCode: document.querySelector("#activeCode"),
  activeName: document.querySelector("#activeName"),
  activeCollection: document.querySelector("#activeCollection")
};

function requestedTool() {
  const requested = new URLSearchParams(location.search).get("tool");
  return TOOLS.some(item => item.id === requested) ? requested : TOOLS[0].id;
}

function toolLink(tool) {
  const active = tool.id === state.tool;
  return `
    <a
      class="tool-link"
      href="?tool=${encodeURIComponent(tool.id)}"
      data-tool="${tool.id}"
      ${active ? 'aria-current="page"' : ""}
      style="--tool-color:${tool.color}"
    >
      <span class="tool-index">${tool.code.split(" · ").at(-1)}</span>
      <span class="tool-copy"><strong>${tool.en}</strong><small>${tool.zh}</small></span>
      <span class="tool-action" aria-hidden="true">OPEN →</span>
    </a>`;
}

function renderDirectory() {
  el.core.innerHTML = TOOLS.filter(tool => tool.group === "core").map(toolLink).join("");
  el.music.innerHTML = TOOLS.filter(tool => tool.group === "music").map(toolLink).join("");
  el.forms.innerHTML = TOOLS.filter(tool => tool.group === "forms").map(toolLink).join("");
}

function updateURL(toolId, push) {
  const url = new URL(location.href);
  url.searchParams.set("tool", toolId);
  history[push ? "pushState" : "replaceState"]({ tool: toolId }, "", url);
}

function setStageState(mode) {
  el.loading.hidden = mode !== "loading";
  el.error.hidden = mode !== "error";
  el.frame.hidden = mode !== "ready";
  el.stage.setAttribute("aria-busy", String(mode === "loading"));
}

function disconnectFrameObserver() {
  state.resizeObserver?.disconnect();
  state.resizeObserver = null;
}

function syncFrameHeight() {
  try {
    const frameDocument = el.frame.contentDocument;
    if (!frameDocument?.documentElement || !frameDocument.body) return;
    const height = Math.max(frameDocument.documentElement.scrollHeight, frameDocument.body.scrollHeight, 720);
    el.frame.style.height = `${height}px`;
  } catch (error) {
    el.frame.style.height = "960px";
  }
}

function observeFrameSize() {
  disconnectFrameObserver();
  try {
    const frameDocument = el.frame.contentDocument;
    if (!frameDocument?.body || !("ResizeObserver" in window)) return;
    state.resizeObserver = new ResizeObserver(syncFrameHeight);
    state.resizeObserver.observe(frameDocument.body);
  } catch (error) {
    disconnectFrameObserver();
  }
}

function loadTool(toolId, options = {}) {
  const { push = true, moveToStage = false, force = false } = options;
  const tool = TOOLS.find(item => item.id === toolId) || TOOLS[0];
  const sameTool = state.tool === tool.id;
  state.tool = tool.id;
  renderDirectory();
  el.activeCode.textContent = tool.code;
  el.activeName.textContent = `${tool.en} · ${tool.zh}`;
  el.activeCollection.textContent = GROUP_LABELS[tool.group];
  el.frame.title = `${tool.en} ${tool.zh}`;
  document.title = `${tool.en}｜E Grammar`;
  updateURL(tool.id, push);

  if (!sameTool || force || !el.frame.getAttribute("src")) {
    clearTimeout(state.loadTimer);
    disconnectFrameObserver();
    setStageState("loading");
    el.frame.style.height = "720px";
    const source = force ? `${tool.file}?reload=${Date.now()}` : tool.file;
    el.frame.setAttribute("src", source);
    state.loadTimer = setTimeout(() => setStageState("error"), 15000);
  }

  if (moveToStage) {
    el.stage.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
  }
}

function reducedMotion() {
  return matchMedia("(prefers-reduced-motion: reduce)").matches;
}

el.directory.addEventListener("click", event => {
  const link = event.target.closest("[data-tool]");
  if (!link) return;
  event.preventDefault();
  loadTool(link.dataset.tool, { push: true, moveToStage: true });
});

el.frame.addEventListener("load", () => {
  clearTimeout(state.loadTimer);
  setStageState("ready");
  syncFrameHeight();
  observeFrameSize();
});

el.frame.addEventListener("error", () => {
  clearTimeout(state.loadTimer);
  setStageState("error");
});

el.retry.addEventListener("click", () => loadTool(state.tool, { push: false, force: true }));
window.addEventListener("popstate", () => loadTool(requestedTool(), { push: false }));
window.addEventListener("resize", syncFrameHeight);

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    revealObserver.unobserve(entry.target);
  });
}, { threshold: .1 });

document.querySelectorAll(".reveal").forEach(item => revealObserver.observe(item));
loadTool(requestedTool(), { push: false, force: true });
