/* AI ACADEMY - tools-page.js v2 : simple AI tools list (data is inside this file) */
(function () {
  const $ = id => document.getElementById(id);
  const CATS = {"chatbots": ["روبوتات المحادثة", "AI Chatbots"], "coding": ["أدوات البرمجة", "Coding Tools"], "image": ["توليد الصور", "Image Generation"], "automation": ["الأتمتة", "Automation"], "research": ["البحث", "Research"], "frameworks": ["أطر التطوير", "Frameworks"], "models": ["النماذج", "Models"]};
  const TOOLS = [
 {
  "c": "chatbots",
  "n": "ChatGPT",
  "u": "https://chatgpt.com",
  "a": "مساعد محادثة من OpenAI يجيب عن الأسئلة ويكتب ويحلل ويساعد في البرمجة.",
  "e": "A chat assistant from OpenAI that answers questions, writes, analyzes and helps with coding.",
  "k": [
   "الكتابة والتلخيص والترجمة",
   "شرح المفاهيم وتبسيطها",
   "مساعدة في البرمجة وتحليل الملفات"
  ]
 },
 {
  "c": "chatbots",
  "n": "Claude",
  "u": "https://claude.ai",
  "a": "مساعد ذكاء اصطناعي من Anthropic للمحادثة والكتابة والتحليل والبرمجة.",
  "e": "An AI assistant from Anthropic for conversation, writing, analysis and coding.",
  "k": [
   "تحليل وتلخيص مستندات طويلة",
   "الكتابة والتحرير",
   "مساعدة في كتابة الكود ومراجعته"
  ]
 },
 {
  "c": "chatbots",
  "n": "Google Gemini",
  "u": "https://gemini.google.com",
  "a": "مساعد ذكاء اصطناعي من Google للمحادثة والبحث والعمل مع خدماتها.",
  "e": "Google's AI assistant for conversation, search and working with Google services.",
  "k": [
   "الإجابة عن الأسئلة وتلخيص المحتوى",
   "العمل مع صور ونصوص حسب الإصدار",
   "المساعدة داخل خدمات Google"
  ]
 },
 {
  "c": "coding",
  "n": "GitHub Copilot",
  "u": "https://github.com/features/copilot",
  "a": "مساعد برمجة من GitHub يقترح الكود داخل المحرر ويجيب عن أسئلة تخص مشروعك.",
  "e": "A GitHub coding assistant that suggests code in your editor and answers questions about your project.",
  "k": [
   "إكمال الكود أثناء الكتابة",
   "شرح كود غير مألوف",
   "كتابة اختبارات وتوثيق"
  ]
 },
 {
  "c": "coding",
  "n": "Cursor",
  "u": "https://cursor.com",
  "a": "محرر كود مبني حول الذكاء الاصطناعي، يتيح التعديل والشرح عبر المحادثة داخل المشروع.",
  "e": "A code editor built around AI, letting you edit and explain code through chat inside your project.",
  "k": [
   "تعديل الكود بأوامر نصية",
   "فهم مشروع كبير بسرعة",
   "إصلاح الأخطاء واقتراح التحسينات"
  ]
 },
 {
  "c": "image",
  "n": "Midjourney",
  "u": "https://midjourney.com",
  "a": "أداة لتوليد صور فنية من وصف نصي.",
  "e": "A tool that generates artistic images from text descriptions.",
  "k": [
   "تصميم أفكار بصرية وشعارات أولية",
   "إنشاء صور للعروض والمدونات",
