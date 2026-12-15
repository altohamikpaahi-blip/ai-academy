/* AI ACADEMY - courses.js : learning-paths page and course-details page */
(function () {
  const A = window.App, h = A.h;
  const byOrder = (a, b) => a.sort_order - b.sort_order;
  const meta = (...p) => h("span", { class: "lvl" }, p.filter(Boolean).join(" · "));

  async function paths() {
    A.msg("list", "loading");
    if (!window.sb) return A.msg("list", "cfg");
    const { data, error } = await sb.from("learning_paths")
      .select("id,slug,title_ar,title_en,description_ar,description_en,level,sort_order,prerequisite_path_id,courses(slug,title_ar,title_en,description_ar,description_en,level,duration_hours,sort_order)")
      .order("sort_order");
    if (error) { console.error(error); return A.msg("list", "err"); }
    const names = {}; data.forEach(p => (names[p.id] = p));
    A.onLang(() => A.mount("list", data.map(p => {
      const cs = (p.courses || []).slice().sort(byOrder), pre = names[p.prerequisite_path_id];
      return h("section", { class: "card pathbox", id: "p" + p.sort_order },
        h("h2", {}, A.pick(p, "title")), meta(A.lvl(p.level), cs.length + " " + A.t("courses")),
        h("p", { class: "sub" }, A.pick(p, "description")),
        pre && h("p", { class: "note" }, A.t("prereq") + " " + A.pick(pre, "title")),
        cs.length ? h("div", { class: "grid" }, cs.map(c => h("a", { class: "card path", href: "course-details?c=" + encodeURIComponent(c.slug) },
          h("h3", {}, A.pick(c, "title")), h("p", {}, A.pick(c, "description")), meta(A.lvl(c.level), c.duration_hours + " " + A.t("hrs")))))
          : h("p", { class: "note" }, A.t("soon")));
    })));
  }

  async function course() {
    A.msg("course", "loading");
    if (!window.sb) return A.msg("course", "cfg");
    const slug = A.param("c");
    if (!slug) return A.msg("course", "nf");
    const { data: c, error } = await sb.from("courses")
      .select("*,learning_paths(title_ar,title_en),course_modules(id,title_ar,title_en,sort_order,lessons(slug,title_ar,title_en,duration_min,sort_order))")
      .eq("slug", slug).maybeSingle();
    if (error) { console.error(error); return A.msg("course", "err"); }
    if (!c) return A.msg("course", "nf");
    A.onLang(() => {
      document.title = A.pick(c, "title") + " | AI ACADEMY";
      A.mount("course",
        h("a", { class: "crumb", href: "learning-paths" }, "← " + A.t("paths") + " / " + A.pick(c.learning_paths || {}, "title")),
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
