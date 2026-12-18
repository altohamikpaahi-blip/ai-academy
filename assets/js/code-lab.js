/* AI ACADEMY - code-lab.js v2 : minimal code lab (Python via Pyodide, JavaScript, HTML) */
(function () {
  const $ = id => document.getElementById(id);
  const D = {
    ar: { title: "مختبر البرمجة", run: "▶ تشغيل", stop: "■ إيقاف", stdin: "مدخلات (سطر لكل input)", loadingPy: "جارٍ تحميل Python (أول مرة فقط)...", running: "يعمل...", done: "تم",
      timeout: "توقف التنفيذ: تجاوز 20 ثانية.", stopped: "تم الإيقاف.", empty: "(لا مخرجات)" },
    en: { title: "Code Lab", run: "▶ Run", stop: "■ Stop", stdin: "Input (one line per input call)", loadingPy: "Loading Python (first time only)...", running: "Running...", done: "Done",
      timeout: "Stopped: ran longer than 20 seconds.", stopped: "Stopped.", empty: "(no output)" }
  };
  const lang = () => (document.documentElement.lang === "en" ? "en" : "ar");
  const t = k => D[lang()][k] || k;
  const START = {
    python: 'print("مرحباً بالعالم")\nprint(2 + 3)\n',
    javascript: 'console.log("مرحباً بالعالم");\nconsole.log(2 + 3);\n',
    html: '<h1>مرحباً</h1>\n<button onclick="this.textContent = \'تم الضغط!\'">اضغط هنا</button>\n'
  };

  /* workers run off the page so an endless loop can be stopped */
  function pyWorkerMain() {
    importScripts("https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js");
    let py = null;
    loadPyodide({ indexURL: "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/" }).then(p => { py = p; postMessage({ t: "ready" }); }).catch(e => postMessage({ t: "fatal", s: String(e) }));
    onmessage = async ev => {
      const code = ev.data.code, lines = String(ev.data.stdin || "").split("\n");
      let i = 0;
      py.setStdin({ stdin: () => (i < lines.length ? lines[i++] : undefined) });
      py.setStdout({ batched: s => postMessage({ t: "out", s: s }) });
      py.setStderr({ batched: s => postMessage({ t: "out", s: s }) });
      try {
        await py.loadPackagesFromImports(code);
        const ns = py.globals.get("dict")();
        await py.runPythonAsync(code, { globals: ns });
        ns.destroy();
      } catch (e) { postMessage({ t: "err", s: String((e && e.message) || e) }); }
      postMessage({ t: "done" });
    };
  }
  function jsWorkerMain() {
    const fmt = x => { if (typeof x === "string") return x; try { return String(JSON.stringify(x)); } catch (e) { return String(x); } };
    const log = (...a) => postMessage({ t: "out", s: a.map(fmt).join(" ") });
    self.console = { log: log, info: log, warn: log, error: log };
    onmessage = ev => {
      try { (0, eval)(ev.data.code); } catch (e) { postMessage({ t: "err", s: String(e) }); }
      postMessage({ t: "done" });
    };
  }
  const mkWorker = fn => new Worker(URL.createObjectURL(new Blob(["(" + fn.toString() + ")()"], { type: "text/javascript" })));

  let pyW = null, pyP = null, cur = null, busy = false;
  function startPy() {
    const w = (pyW = mkWorker(pyWorkerMain));
    pyP = new Promise((res, rej) => {
      w.addEventListener("message", ev => { if (ev.data.t === "ready") res(); if (ev.data.t === "fatal") rej(new Error(ev.data.s)); });
      w.addEventListener("error", e => rej(new Error(e.message || "Worker error")));
    });
    pyP.catch(() => { if (pyW === w) { pyW = null; pyP = null; } });
  }
  function kill(w) { w.terminate(); if (w === pyW) { pyW = null; pyP = null; } }
  function exec(w, payload, onOut, ms) {
    return new Promise(resolve => {
      let over = false;
      const finish = r => { if (over) return; over = true; clearTimeout(timer); w.removeEventListener("message", h); cur = null; resolve(r); };
      const h = ev => { const d = ev.data; if (d.t === "out") onOut(d.s, false); else if (d.t === "err") onOut(d.s, true); else if (d.t === "done") finish("done"); };
      w.addEventListener("message", h);
      const timer = setTimeout(() => { kill(w); finish("timeout"); }, ms);
      cur = { stop: () => { kill(w); finish("stopped"); } };
      w.postMessage(payload);
    });
  }

  /* ---- UI ---- */
  const S = { lang: "python", code: { python: START.python, javascript: START.javascript, html: START.html } };
  let ta, out, st, stdinEl, preview, runBtn;
  function append(s, err) { const sp = document.createElement("span"); if (err) sp.className = "e"; sp.textContent = s + "\n"; out.append(sp); out.scrollTop = out.scrollHeight; }
  function setBusy(b) { busy = b; runBtn.textContent = b ? t("stop") : t("run"); }
  function view() {
    $("stdinBox").hidden = !(S.lang === "python" && /input\s*\(/.test(ta.value));
    preview.hidden = S.lang !== "html"; out.hidden = S.lang === "html";
    document.querySelectorAll("#langs button").forEach(b => b.classList.toggle("on", b.dataset.l === S.lang));
  }
  function setLang(l) { S.code[S.lang] = ta.value; S.lang = l; ta.value = S.code[l]; out.replaceChildren(); st.textContent = ""; view(); }
  function text() {
    document.querySelectorAll("[data-t]").forEach(e => { e.textContent = t(e.dataset.t); });
    stdinEl.placeholder = t("stdin"); if (!busy) runBtn.textContent = t("run");
  }

  async function run() {
    setBusy(true); out.replaceChildren(); st.textContent = "";
    try {
      if (S.lang === "html") { preview.srcdoc = ta.value; setBusy(false); return; }
      let w;
      if (S.lang === "python") {
        if (!pyW) { startPy(); st.textContent = t("loadingPy"); }
        await pyP; w = pyW;
      } else { w = mkWorker(jsWorkerMain); }
      st.textContent = t("running");
      let any = false;
      const r = await exec(w, { code: ta.value, stdin: stdinEl.value }, (s, e) => { any = true; append(s, e); }, 20000);
      if (S.lang === "javascript") w.terminate();
      if (r === "timeout") append(t("timeout"), true); else if (r === "stopped") append(t("stopped"), true); else if (!any) append(t("empty"), false);
      st.textContent = r === "done" ? t("done") : "";
    } catch (e) { append(String((e && e.message) || e), true); st.textContent = ""; }
    setBusy(false);
  }

  document.addEventListener("DOMContentLoaded", () => {
    ta = $("code"); out = $("out"); st = $("st"); stdinEl = $("stdin"); preview = $("preview"); runBtn = $("run");
    document.querySelectorAll("#langs button").forEach(b => { b.onclick = () => { if (!busy) setLang(b.dataset.l); }; });
    runBtn.onclick = () => { if (busy) { if (cur) cur.stop(); } else run(); };
    ta.value = S.code.python; ta.addEventListener("input", view);
    ta.addEventListener("keydown", e => { if (e.key === "Tab") { e.preventDefault(); ta.setRangeText("    ", ta.selectionStart, ta.selectionEnd, "end"); } });
    ta.addEventListener("beforeinput", e => {
      if ((e.inputType !== "insertLineBreak" && e.inputType !== "insertParagraph") || S.lang === "html") return;
      e.preventDefault();
      const v = ta.value, s = ta.selectionStart, ls = v.lastIndexOf("\n", s - 1) + 1, line = v.slice(ls, s);
      const ind = (line.match(/^\s*/) || [""])[0], extra = /[:{(\[]\s*$/.test(line) ? "    " : "";
      ta.setRangeText("\n" + ind + extra, s, ta.selectionEnd, "end");
    });
    text(); view();
    new MutationObserver(text).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  });
})();
