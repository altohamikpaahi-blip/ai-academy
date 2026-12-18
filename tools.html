/* AI ACADEMY - code-lab.js v1 : in-browser code lab (Python via Pyodide, JavaScript, HTML) */
(function () {
  const $ = id => document.getElementById(id);
  const L = (...a) => a.join("\n");
  const D = {
    ar: { title: "مختبر البرمجة", sub: "اكتب الكود وشغّله مباشرة في المتصفح. Python يعمل عبر Pyodide بلا خادم، وكودك لا يُرسل لأي مكان.",
      run: "▶ تشغيل", stop: "■ إيقاف", reset: "↺ إعادة", copy: "نسخ", stdin: "المدخلات (كل سطر إجابة لـ input)", output: "النتيجة",
      challenges: "تحديات تدريبية (Python)", chload: "حمّل الشيفرة الأولية", chcheck: "تحقق من الحل", examples: "أمثلة",
      loadingPy: "جارٍ تحميل Python (أول مرة فقط، قد يستغرق دقيقة)...", running: "يعمل...", done: "اكتمل", copied: "تم النسخ",
      timeout: "توقف التنفيذ: تجاوز 20 ثانية (ربما حلقة لا تنتهي).", stopped: "تم إيقاف التنفيذ.", empty: "(لا توجد مخرجات)", test: "اختبار",
      expected: "المتوقع", got: "الناتج", passed: "✅ أحسنت! اجتزت كل الاختبارات.", failed: "❌ لم تنجح بعد. راجع الكود وحاول مجدداً.", needpy: "اختر Python لهذه التحديات." },
    en: { title: "Code Lab", sub: "Write code and run it right in your browser. Python runs through Pyodide with no server, and your code is never sent anywhere.",
      run: "▶ Run", stop: "■ Stop", reset: "↺ Reset", copy: "Copy", stdin: "Input (each line answers one input call)", output: "Output",
      challenges: "Practice challenges (Python)", chload: "Load starter code", chcheck: "Check my solution", examples: "Examples",
      loadingPy: "Loading Python (first time only, may take a minute)...", running: "Running...", done: "Done", copied: "Copied",
      timeout: "Stopped: ran longer than 20 seconds (maybe an endless loop).", stopped: "Execution stopped.", empty: "(no output)", test: "Test",
      expected: "Expected", got: "Got", passed: "✅ Well done! All tests passed.", failed: "❌ Not yet. Review your code and try again.", needpy: "Pick Python for these challenges." }
  };
  const lang = () => (document.documentElement.lang === "en" ? "en" : "ar");
  const t = k => D[lang()][k] || k;

  const EX = {
    python: [
      ["مرحباً", "Hello", L('print("مرحباً بالعالم")', "print(2 + 3)"), ""],
      ["حلقة وشرط", "Loop and if", L("for i in range(1, 6):", "    if i % 2 == 0:", '        print(i, "زوجي")', "    else:", '        print(i, "فردي")'), ""],
      ["مدخل من المستخدم", "User input", L('name = input("ما اسمك؟ ")', 'print(f"أهلاً {name}")'), "سارة"],
      ["دالة", "Function", L("def average(numbers):", "    return sum(numbers) / len(numbers)", "", "print(average([80, 90, 70]))"), ""],
      ["عدّ الكلمات", "Word count", L('text = "ai is fun and ai is useful"', "counts = {}", "for word in text.split():", "    counts[word] = counts.get(word, 0) + 1", "print(counts)"), ""]
    ],
    javascript: [
      ["مرحباً", "Hello", L('console.log("مرحباً بالعالم");', "console.log(2 + 3);"), ""],
      ["مصفوفة", "Array", L("const nums = [1, 2, 3, 4];", "const doubled = nums.map(n => n * 2);", "console.log(doubled);"), ""],
      ["دالة", "Function", L("function greet(name) {", "  return 'أهلاً ' + name;", "}", 'console.log(greet("سارة"));'), ""]
    ],
    html: [
      ["زر تفاعلي", "Interactive button", L("<h1>مرحباً</h1>", "<button onclick=\"this.textContent = 'تم الضغط!'\">اضغط هنا</button>"), ""],
      ["أنماط CSS", "CSS styles", L("<style>", "  .box { padding: 16px; border-radius: 12px; background: #7c5cff; color: white; }", "</style>", '<div class="box">صندوق ملوّن</div>'), ""]
    ]
  };
  const CH = [
    { ar: "ترحيب", en: "Greeting", da: "اطبع النص Hello AI بالضبط.", de: "Print exactly: Hello AI", starter: "# اكتب حلك هنا\n", tests: [{ stdin: "", out: "Hello AI" }] },
    { ar: "مربع عدد", en: "Square", da: "اقرأ عدداً صحيحاً بـ input واطبع مربعه.", de: "Read an integer with input and print its square.", starter: "n = int(input())\n# اطبع مربع n\n", tests: [{ stdin: "4", out: "16" }, { stdin: "-3", out: "9" }] },
    { ar: "مجموع الأعداد", en: "Sum 1..n", da: "اقرأ عدداً n واطبع مجموع الأعداد من 1 إلى n.", de: "Read n and print the sum of 1..n.", starter: "n = int(input())\n", tests: [{ stdin: "5", out: "15" }, { stdin: "10", out: "55" }] },
    { ar: "زوجي أو فردي", en: "Even or odd", da: "اقرأ عدداً واطبع even إن كان زوجياً وإلا odd.", de: "Read a number; print even or odd.", starter: "n = int(input())\n", tests: [{ stdin: "7", out: "odd" }, { stdin: "10", out: "even" }] }
  ];

  /* ---- workers (they run off the page, so an endless loop can be stopped) ---- */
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
    pyW = mkWorker(pyWorkerMain);
    const w = pyW;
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
  const S = { lang: "python", ex: 0 };
  let ta, out, st, stdinEl, preview;
  function append(s, err) { const sp = document.createElement("span"); if (err) sp.className = "e"; sp.textContent = s + "\n"; out.append(sp); out.scrollTop = out.scrollHeight; }
  function setBusy(b) { busy = b; $("run").disabled = b; $("chcheck").disabled = b; $("stop").disabled = !b; }
  function fillExamples() {
    const sel = $("ex"); sel.replaceChildren(...EX[S.lang].map((e, i) => new Option(lang() === "en" ? e[1] : e[0], i)));
    sel.value = S.ex;
  }
  function loadExample() { const e = EX[S.lang][S.ex]; ta.value = e[2]; stdinEl.value = e[3]; }
  function applyView() {
    $("stdinBox").hidden = S.lang !== "python"; preview.hidden = S.lang !== "html"; out.hidden = S.lang === "html";
    document.querySelectorAll("#langs button").forEach(b => b.classList.toggle("on", b.dataset.l === S.lang));
  }
  function setLang(l) { S.lang = l; S.ex = 0; fillExamples(); loadExample(); applyView(); out.replaceChildren(); st.textContent = ""; }
  function applyText() {
    document.querySelectorAll("[data-t]").forEach(e => { e.textContent = t(e.dataset.t); });
    fillExamples(); fillChallenges();
  }
  function fillChallenges() {
    const sel = $("chs"), keep = sel.value || 0;
    sel.replaceChildren(...CH.map((c, i) => new Option((i + 1) + ". " + c[lang()], i)));
    sel.value = keep; showChallenge();
  }
  function showChallenge() { const c = CH[$("chs").value || 0]; $("chd").textContent = lang() === "en" ? c.de : c.da; }

  async function run() {
    if (busy) return;
    setBusy(true); out.replaceChildren(); st.textContent = "";
    try {
      if (S.lang === "html") { preview.srcdoc = ta.value; st.textContent = t("done"); setBusy(false); return; }
      let w;
      if (S.lang === "python") {
        if (!pyW) { startPy(); st.textContent = t("loadingPy"); }
        await pyP; w = pyW; st.textContent = t("running");
      } else { w = mkWorker(jsWorkerMain); st.textContent = t("running"); }
      let any = false;
      const r = await exec(w, { code: ta.value, stdin: stdinEl.value }, (s, e) => { any = true; append(s, e); }, 20000);
      if (S.lang === "javascript") w.terminate();
      if (r === "timeout") append(t("timeout"), true); else if (r === "stopped") append(t("stopped"), true); else if (!any) append(t("empty"), false);
      st.textContent = t("done");
    } catch (e) { append(String((e && e.message) || e), true); st.textContent = ""; }
    setBusy(false);
  }
  async function checkChallenge() {
    if (busy) return;
    if (S.lang !== "python") return toastMsg(t("needpy"));
    setBusy(true); out.replaceChildren();
    const c = CH[$("chs").value || 0];
    try {
      if (!pyW) { startPy(); st.textContent = t("loadingPy"); }
      await pyP; st.textContent = t("running");
      let all = true;
      for (let i = 0; i < c.tests.length; i++) {
        const buf = [], tc = c.tests[i];
        const r = await exec(pyW, { code: ta.value, stdin: tc.stdin }, s => buf.push(s), 10000);
        const got = buf.join("\n").trim(), ok = r === "done" && got === tc.out;
        append((ok ? "✅ " : "❌ ") + t("test") + " " + (i + 1) + (ok ? "" : " — " + t("expected") + ": " + tc.out + " | " + t("got") + ": " + (got || "∅")), !ok);
        all = all && ok;
        if (r !== "done") break;
      }
      append(all ? t("passed") : t("failed"), !all);
    } catch (e) { append(String((e && e.message) || e), true); }
    st.textContent = ""; setBusy(false);
  }
  function toastMsg(m) { if (window.toast) window.toast(m, "ok"); else st.textContent = m; }

  document.addEventListener("DOMContentLoaded", () => {
    ta = $("code"); out = $("out"); st = $("st"); stdinEl = $("stdin"); preview = $("preview");
    document.querySelectorAll("#langs button").forEach(b => { b.onclick = () => setLang(b.dataset.l); });
    $("ex").onchange = () => { S.ex = Number($("ex").value); loadExample(); };
    $("run").onclick = run; $("stop").onclick = () => { if (cur) cur.stop(); };
    $("reset").onclick = () => { loadExample(); out.replaceChildren(); st.textContent = ""; };
    $("copy").onclick = async () => { try { await navigator.clipboard.writeText(ta.value); toastMsg(t("copied")); } catch (e) { ta.select(); document.execCommand("copy"); } };
    $("chs").onchange = showChallenge;
    $("chload").onclick = () => { setLang("python"); ta.value = CH[$("chs").value || 0].starter; stdinEl.value = ""; };
    $("chcheck").onclick = checkChallenge;
    ta.addEventListener("keydown", e => { if (e.key === "Tab") { e.preventDefault(); ta.setRangeText("    ", ta.selectionStart, ta.selectionEnd, "end"); } });
    ta.addEventListener("beforeinput", e => {
      if ((e.inputType !== "insertLineBreak" && e.inputType !== "insertParagraph") || S.lang === "html") return;
      e.preventDefault();
      const v = ta.value, s = ta.selectionStart, ls = v.lastIndexOf("\n", s - 1) + 1, line = v.slice(ls, s);
      const ind = (line.match(/^\s*/) || [""])[0], extra = /[:{(\[]\s*$/.test(line) ? "    " : "";
      ta.setRangeText("\n" + ind + extra, s, ta.selectionEnd, "end");
    });
    applyText(); setLang("python");
    new MutationObserver(applyText).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  });
})();
