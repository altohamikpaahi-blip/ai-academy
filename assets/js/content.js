/* AI ACADEMY - content.js : shared helpers for content pages (window.App) */
(function () {
  const D = {
    ar: { loading: "جارٍ التحميل...", soon: "المحتوى قادم قريباً.", err: "تعذر تحميل المحتوى. حاول لاحقاً.", nf: "لم نجد هذه الصفحة.", cfg: "Supabase غير مربوط بعد.",
      courses: "كورسات", lessons: "دروس", min: "دقيقة", hrs: "ساعة", prereq: "يتطلب أولاً:", prev: "الدرس السابق", next: "الدرس التالي",
      res: "مصادر إضافية", back: "العودة للكورس", paths: "المسارات", open: "افتح الكورس", watch: "فتح الفيديو",
      lvl: { beginner: "مبتدئ", intermediate: "متوسط", advanced: "متقدم", expert: "خبير" } },
    en: { loading: "Loading...", soon: "Content coming soon.", err: "Could not load the content. Try again later.", nf: "We could not find this page.", cfg: "Supabase is not connected yet.",
      courses: "courses", lessons: "lessons", min: "min", hrs: "h", prereq: "Requires first:", prev: "Previous lesson", next: "Next lesson",
      res: "Further resources", back: "Back to course", paths: "Paths", open: "Open course", watch: "Open video",
      lvl: { beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced", expert: "Expert" } }
  };
  const lang = () => (document.documentElement.lang === "en" ? "en" : "ar");
  const App = {
    lang,
    t: k => D[lang()][k],
    lvl: l => D[lang()].lvl[l] || l,
    pick: (r, f) => r[f + "_" + lang()] || r[f + "_ar"] || "",
    param: n => new URLSearchParams(location.search).get(n),
    // Safe element builder: text is always inserted as text, never as HTML.
    h(tag, attrs, ...kids) {
      const e = document.createElement(tag);
      for (const k in attrs || {}) { if (k === "class") e.className = attrs[k]; else e.setAttribute(k, attrs[k]); }
      kids.flat().forEach(c => { if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(String(c))); });
      return e;
    },
    mount(id, ...nodes) { const el = document.getElementById(id); el.replaceChildren(...nodes.flat().filter(n => n != null && n !== false)); },
    msg(id, key) { App.mount(id, App.h("p", { class: "sub" }, App.t(key))); },
    onLang(fn) { fn(); new MutationObserver(fn).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] }); },
    youtube(url) {
      try {
        const u = new URL(url), host = u.hostname.replace(/^www\./, "");
        let id = null;
        if (host === "youtu.be") id = u.pathname.slice(1);
        else if (host === "youtube.com" || host === "youtube-nocookie.com") id = u.searchParams.get("v") || (u.pathname.startsWith("/embed/") ? u.pathname.split("/")[2] : null);
        return id && /^[\w-]{6,20}$/.test(id) ? "https://www.youtube-nocookie.com/embed/" + id : null;
      } catch (e) { return null; }
    }
  };
  window.App = App;
})();
