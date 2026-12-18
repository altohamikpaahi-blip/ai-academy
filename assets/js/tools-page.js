/* AI ACADEMY - tools-page.js v1 : AI tools directory (data from /data/ai-tools.json) */
(function () {
  const A = window.App, h = A && A.h, $ = id => document.getElementById(id);
  const D = {
    ar: { title: "دليل أدوات الذكاء الاصطناعي", sub: "ملخصات تعليمية لأشهر الأدوات: ما تفعله وأين تستخدمها وحدودها.", search: "ابحث عن أداة...", all: "الكل",
      uses: "الاستخدامات", strengths: "المميزات", limits: "الحدود", example: "مثال تطبيقي", visit: "زيارة الموقع الرسمي ↗", reviewed: "آخر مراجعة", close: "إغلاق",
      none: "لا توجد نتائج.", note: "تتغير الأدوات بسرعة (الميزات والأسعار والتراخيص). هذه ملخصات عامة، فراجع الموقع الرسمي دائماً قبل الاعتماد على أي تفصيل.", err: "تعذر تحميل البيانات." },
    en: { title: "AI Tools Directory", sub: "Educational summaries of popular tools: what they do, where to use them and their limits.", search: "Search tools...", all: "All",
      uses: "Uses", strengths: "Strengths", limits: "Limits", example: "Practical example", visit: "Visit official site ↗", reviewed: "Last reviewed", close: "Close",
      none: "No results.", note: "Tools change fast (features, pricing, licenses). These are general summaries, so always check the official site before relying on any detail.", err: "Could not load the data." }
  };
  const lang = () => (document.documentElement.lang === "en" ? "en" : "ar");
  const t = k => D[lang()][k];
  const S = { data: null, cat: "", q: "" };

  function list(title, items) { return h("div", {}, h("h3", {}, title), h("ul", {}, (items || []).map(x => h("li", {}, x)))); }
  function open(tool) {
    const dlg = $("dlg"), x = h("button", { class: "b", type: "button", "aria-label": t("close") }, "✕");
    x.onclick = () => dlg.close();
    const safe = /^https:\/\//.test(tool.url) ? h("p", {}, h("a", { class: "b pri", href: tool.url, target: "_blank", rel: "noopener noreferrer" }, t("visit"))) : null;
    dlg.replaceChildren(
      h("div", { class: "dh" }, h("h2", {}, tool.name), x),
      h("div", { class: "db" }, h("p", {}, A.pick(tool, "summary")),
        list(t("uses"), A.pick(tool, "uses")), list(t("strengths"), A.pick(tool, "strengths")), list(t("limits"), A.pick(tool, "limits")),
        h("h3", {}, t("example")), h("p", {}, A.pick(tool, "example")),
        h("p", { class: "note" }, t("reviewed") + ": " + (tool.reviewed || S.data.reviewed)), safe));
    dlg.showModal();
  }
  function render() {
    const cats = S.data.categories, l = lang() === "en" ? 1 : 0;
    A.mount("cats", h("button", { type: "button", class: S.cat ? "" : "on", "data-c": "" }, t("all")),
      Object.keys(cats).map(k => h("button", { type: "button", class: S.cat === k ? "on" : "", "data-c": k }, cats[k][l])));
    $("cats").querySelectorAll("button").forEach(b => { b.onclick = () => { S.cat = b.dataset.c; render(); }; });
    const q = S.q.trim().toLowerCase();
    const shown = S.data.tools.filter(x => (!S.cat || x.category === S.cat) && (!q || (x.name + " " + A.pick(x, "summary")).toLowerCase().includes(q)));
    A.mount("grid", shown.length ? shown.map(x => {
      const c = h("button", { type: "button", class: "card path" }, h("h3", {}, x.name), h("p", {}, A.pick(x, "summary")), h("span", { class: "lvl" }, cats[x.category][l]));
      c.onclick = () => open(x); return c;
    }) : h("p", { class: "sub" }, t("none")));
  }
  function text() {
    document.querySelectorAll("[data-t]").forEach(e => { e.textContent = t(e.dataset.t); });
    $("q").placeholder = t("search");
    if (S.data) render();
  }
  document.addEventListener("DOMContentLoaded", async () => {
    if (!A) { $("grid").textContent = "Error: content.js did not load"; return; }
    $("q").oninput = () => { S.q = $("q").value; if (S.data) render(); };
    text();
    try {
      const r = await fetch("/data/ai-tools.json", { cache: "no-cache" });
      if (!r.ok) throw new Error("HTTP " + r.status);
      S.data = await r.json();
    } catch (e) { console.error(e); A.mount("grid", h("p", { class: "sub" }, t("err") + " " + e.message)); return; }
    text();
    new MutationObserver(text).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  });
})();
