/* AI ACADEMY - courses.js : learning-paths page and course-details page */
(function () {
  const A = window.App, h = A.h;
  const byOrder = (a, b) => a.sort_order - b.sort_order;
  const meta = (...p) => h("span", { class: "lvl" }, p.filter(Boolean).join(" · "));

  const enc = encodeURIComponent, soon = () => (A.lang() === "en" ? "Soon" : "قريباً");

  async function paths() {
    A.msg("list", "loading");
    if (!window.sb) return A.msg("list", "cfg");
    const slug = A.param("p");
    return slug ? pathDetail(slug) : pathList();
  }

  // All paths as compact cards. Each card opens that path only.
  async function pathList() {
    const { data, error } = await sb.from("learning_paths")
      .select("id,slug,title_ar,title_en,description_ar,description_en,level,sort_order,courses(id)").order("sort_order");
    if (error) { console.error(error); return A.msg("list", "err"); }
    A.onLang(() => A.mount("list", h("h1", {}, A.t("paths")),
      h("div", { class: "grid" }, data.map(p => { const n = (p.courses || []).length;
        return h("a", { class: "card path", href: "learning-paths?p=" + enc(p.slug) }, h("h3", {}, A.pick(p, "title")), h("p", {}, A.pick(p, "description")),
          meta(A.lvl(p.level), n ? n + " " + A.t("courses") : soon())); }))));
  }

  // One path: its courses, modules and lessons.
  async function pathDetail(slug) {
    const { data: p, error } = await sb.from("learning_paths")
      .select("*,courses(slug,title_ar,title_en,description_ar,description_en,level,duration_hours,sort_order,course_modules(id,title_ar,title_en,sort_order,lessons(slug,title_ar,title_en,duration_min,sort_order)))")
      .eq("slug", slug).maybeSingle();
    if (error) { console.error(error); return A.msg("list", "err"); }
    if (!p) return A.msg("list", "nf");
    let pre = null;
    if (p.prerequisite_path_id) { const r = await sb.from("learning_paths").select("slug,title_ar,title_en").eq("id", p.prerequisite_path_id).maybeSingle(); pre = r.data; }
        pre && h("p", { class: "note" }, A.t("prereq") + " ", h("a", { href: "learning-paths?p=" + enc(pre.slug) }, A.pick(pre, "title"))),
        cs.length ? cs.map(c => h("div", { class: "card pathbox" },
          h("h2", {}, A.pick(c, "title")), meta(A.lvl(c.level), c.duration_hours + " " + A.t("hrs")), h("p", { class: "sub" }, A.pick(c, "description")),
          (c.course_modules || []).slice().sort(byOrder).map(m => h("div", { class: "mod" }, h("h3", {}, A.pick(m, "title")),
            h("ol", {}, (m.lessons || []).slice().sort(byOrder).map(l => h("li", {}, h("a", { href: "lesson?l=" + enc(l.slug) }, A.pick(l, "title")), h("small", {}, " " + l.duration_min + " " + A.t("min"))))))),
          h("a", { class: "crumb", href: "course-details?c=" + enc(c.slug) }, A.t("open") + " ←")))
          : h("p", { class: "note" }, A.t("soon")));
    });
  }

  async function course() {
    A.msg("course", "loading");
    if (!window.sb) return A.msg("course", "cfg");
    const slug = A.param("c");
    if (!slug) return A.msg("course", "nf");
    const { data: c, error } = await sb.from("courses")
      .select("*,learning_paths(slug,title_ar,title_en),course_modules(id,title_ar,title_en,sort_order,lessons(slug,title_ar,title_en,duration_min,sort_order))")
      .eq("slug", slug).maybeSingle();
    if (error) { console.error(error); return A.msg("course", "err"); }
    if (!c) return A.msg("course", "nf");
    A.onLang(() => {
      document.title = A.pick(c, "title") + " | AI ACADEMY";
      A.mount("course",
        h("a", { class: "crumb", href: "learning-paths" + (c.learning_paths ? "?p=" + encodeURIComponent(c.learning_paths.slug) : "") }, "← " + (A.pick(c.learning_paths || {}, "title") || A.t("paths"))),
        h("h1", {}, A.pick(c, "title")), meta(A.lvl(c.level), c.duration_hours + " " + A.t("hrs")),
        h("p", { class: "sub" }, A.pick(c, "description")),
        (c.course_modules || []).slice().sort(byOrder).map(m => h("section", { class: "card mod" },
          h("h2", {}, A.pick(m, "title")),
          (m.lessons || []).length ? h("ol", {}, m.lessons.slice().sort(byOrder).map(l => h("li", {},
            h("a", { href: "lesson?l=" + encodeURIComponent(l.slug) }, A.pick(l, "title")), h("small", {}, " " + l.duration_min + " " + A.t("min"))))) : h("p", { class: "note" }, A.t("soon")))));
    });
  }
  document.addEventListener("DOMContentLoaded", () => { const p = document.body.dataset.page; if (p === "paths") paths(); if (p === "course") course(); });
})();
