/* AI ACADEMY - courses.js v3 : learning-paths page and course-details page */
(function () {
  const A = window.App;
  const h = A && A.h;
  const enc = encodeURIComponent;
  const byOrder = (a, b) => a.sort_order - b.sort_order;
  const meta = (...p) => h("span", { class: "lvl" }, p.filter(Boolean).join(" · "));
  const soon = () => (A.lang() === "en" ? "Soon" : "قريباً");

  /* ---------- /learning-paths  and  /learning-paths?p=slug ---------- */
  async function paths() {
    A.msg("list", "loading");
    if (!window.sb) return A.msg("list", "cfg");
    const slug = A.param("p");
    if (slug) return pathDetail(slug);
    return pathList();
  }

  async function pathList() {
    const cols = "id,slug,title_ar,title_en,description_ar,description_en,level,sort_order,courses(id)";
    const { data, error } = await sb.from("learning_paths").select(cols).order("sort_order");
    if (error) {
      console.error(error);
      return A.msg("list", "err");
    }
    A.onLang(() => {
      const cards = data.map(p => {
        const n = (p.courses || []).length;
        return h("a", { class: "card path", href: "learning-paths?p=" + enc(p.slug) },
          h("h3", {}, A.pick(p, "title")),
          h("p", {}, A.pick(p, "description")),
          meta(A.lvl(p.level), n ? n + " " + A.t("courses") : soon()));
      });
      A.mount("list", h("h1", {}, A.t("paths")), h("div", { class: "grid" }, cards));
    });
  }

  function lessonItem(l) {
    return h("li", {},
      h("a", { href: "lesson?l=" + enc(l.slug) }, A.pick(l, "title")),
      h("small", {}, " " + l.duration_min + " " + A.t("min")));
  }

  function moduleBox(m) {
    const items = (m.lessons || []).slice().sort(byOrder).map(lessonItem);
    return h("div", { class: "mod" }, h("h3", {}, A.pick(m, "title")), h("ol", {}, items));
  }

  function courseBox(c) {
    const mods = (c.course_modules || []).slice().sort(byOrder).map(moduleBox);
    return h("div", { class: "card pathbox" },
      h("h2", {}, A.pick(c, "title")),
      meta(A.lvl(c.level), c.duration_hours + " " + A.t("hrs")),
      h("p", { class: "sub" }, A.pick(c, "description")),
      mods,
      h("a", { class: "crumb", href: "course-details?c=" + enc(c.slug) }, A.t("open") + " ←"));
  }

  async function pathDetail(slug) {
    const lessons = "lessons(slug,title_ar,title_en,duration_min,sort_order)";
    const modules = "course_modules(id,title_ar,title_en,sort_order," + lessons + ")";
    const courses = "courses(slug,title_ar,title_en,description_ar,description_en,level,duration_hours,sort_order," + modules + ")";
    const { data: p, error } = await sb.from("learning_paths").select("*," + courses).eq("slug", slug).maybeSingle();
    if (error) {
      console.error(error);
      return A.msg("list", "err");
    }
    if (!p) return A.msg("list", "nf");

    let pre = null;
    if (p.prerequisite_path_id) {
      const r = await sb.from("learning_paths").select("slug,title_ar,title_en").eq("id", p.prerequisite_path_id).maybeSingle();
      pre = r.data;
    }
    const cs = (p.courses || []).slice().sort(byOrder);
    let total = 0;
    cs.forEach(c => (c.course_modules || []).forEach(m => { total += (m.lessons || []).length; }));

    A.onLang(() => {
      document.title = A.pick(p, "title") + " | AI ACADEMY";
      const body = cs.length ? cs.map(courseBox) : h("p", { class: "note" }, A.t("soon"));
      const preNote = pre && h("p", { class: "note" }, A.t("prereq") + " ",
        h("a", { href: "learning-paths?p=" + enc(pre.slug) }, A.pick(pre, "title")));
      A.mount("list",
        h("a", { class: "crumb", href: "learning-paths" }, "← " + A.t("paths")),
        h("h1", {}, A.pick(p, "title")),
        meta(A.lvl(p.level), cs.length + " " + A.t("courses"), total + " " + A.t("lessons")),
        h("p", { class: "sub" }, A.pick(p, "description")),
        preNote,
        body);
    });
  }

  /* ---------- /course-details?c=slug ---------- */
  async function course() {
    A.msg("course", "loading");
    if (!window.sb) return A.msg("course", "cfg");
    const slug = A.param("c");
    if (!slug) return A.msg("course", "nf");
    const lessons = "lessons(slug,title_ar,title_en,duration_min,sort_order)";
    const modules = "course_modules(id,title_ar,title_en,sort_order," + lessons + ")";
    const { data: c, error } = await sb.from("courses").select("*,learning_paths(slug,title_ar,title_en)," + modules).eq("slug", slug).maybeSingle();
    if (error) {
      console.error(error);
      return A.msg("course", "err");
    }
    if (!c) return A.msg("course", "nf");

    A.onLang(() => {
      document.title = A.pick(c, "title") + " | AI ACADEMY";
      const lp = c.learning_paths;
      const back = "learning-paths" + (lp ? "?p=" + enc(lp.slug) : "");
      const mods = (c.course_modules || []).slice().sort(byOrder).map(m => {
        const items = (m.lessons || []).slice().sort(byOrder).map(lessonItem);
        return h("div", { class: "card mod" },
          h("h2", {}, A.pick(m, "title")),
          items.length ? h("ol", {}, items) : h("p", { class: "note" }, A.t("soon")));
      });
      A.mount("course",
        h("a", { class: "crumb", href: back }, "← " + (A.pick(lp || {}, "title") || A.t("paths"))),
        h("h1", {}, A.pick(c, "title")),
        meta(A.lvl(c.level), c.duration_hours + " " + A.t("hrs")),
        h("p", { class: "sub" }, A.pick(c, "description")),
        mods);
    });
  }

  /* ---------- start (shows errors on the page instead of staying blank) ---------- */
  function show(msg) {
    const m = document.getElementById("list") || document.getElementById("course");
    if (m) m.textContent = "Error: " + msg;
  }
  window.addEventListener("error", e => show(e.message));
  document.addEventListener("DOMContentLoaded", () => {
    if (!window.App) return show("content.js did not load (check assets/js/content.js)");
    const page = document.body.dataset.page;
    let job = null;
    if (page === "paths") job = paths();
    if (page === "course") job = course();
    Promise.resolve(job).catch(e => {
      console.error(e);
      show((e && e.message) || e);
    });
  });
})();
