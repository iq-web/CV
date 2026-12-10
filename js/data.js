/* ERASE CV — content. Edit text here; nothing else needs touching. */
window.ERASE_CONTACT = {
  /* Company contact (used on all three pages). Replace Karar's block with his own details when you have them. */
  studio:  { whatsapp: "9647779836432", instagram: "R_M6H", telegram: "R_M6H" },
  mustafa: { whatsapp: "9647779836432", instagram: "R_M6H", telegram: "R_M6H" },
  karar:   { whatsapp: "9647779836432", instagram: "R_M6H", telegram: "R_M6H" }
};

/* Karar's works. Leave empty to show styled frames, or add real files:
   { type: "image" | "video", src: "media/shot-01.jpg", poster: "media/shot-01.jpg", kind: "photo" | "edit" | "motion" } */
window.ERASE_WORKS = [];

window.ERASE_HERO = {
  hub:     { ar: "ERASE",  en: "ERASE" },
  mustafa: { ar: "مصطفى",  en: "MUSTAFA" },
  karar:   { ar: "كرار",   en: "KARAR" }
};

window.ERASE_TOOLS = [
  "Python", "JavaScript", "TypeScript", "React", "Node.js", "Telegram Bot API",
  "LLM APIs", "Prompt Design", "Supabase", "Three.js", "GSAP", "Tailwind"
];

window.ERASE_I18N = {
  ar: {
    "doc.hub": "ERASE CV — شركة من بغداد",
    "doc.mustafa": "مصطفى | ERASE CV",
    "doc.karar": "كرار | ERASE CV",

    "nav.erase": "ERASE", "nav.mustafa": "مصطفى", "nav.karar": "كرار",
    "lang.toggle": "EN",
    "dock.top": "البداية", "dock.about": "نبذة", "dock.skills": "المهارات", "dock.work": "الأعمال",
    "dock.people": "الشخصين", "dock.together": "معاً", "dock.process": "الطريقة", "dock.tools": "الأدوات", "dock.contact": "تواصل",
    "cmd.placeholder": "ابحث عن قسم أو أمر",
    "cmd.hint": "↑ ↓ للتنقل، Enter للفتح، Esc للإغلاق",
    "cmd.lang": "تبديل اللغة إلى English",
    "cmd.cv": "حمّل الـ CV (PDF)",
    "cmd.empty": "ما لقينا شي بهذا الاسم",
    "cmd.group.go": "انتقل", "cmd.group.do": "إجراءات",
    "loader.label": "نمسح الشاشة",
    "loader.tag": "مصطفى · كرار · بغداد",

    "hub.tag": "شركة من بغداد: برمجة، ذكاء اصطناعي، تصوير وموشن",
    "hub.line": "نمسح العادي، ونرسم اللي بعده.",
    "hub.sub": "مصطفى يبرمج الأنظمة والذكاء الاصطناعي، وكرار يصوّر ويحرّك الصورة. وسوا نسلّمك الفكرة كاملة، من الكود للمشهد.",
    "hub.cta.m": "شوف مصطفى", "hub.cta.k": "شوف كرار",
    "hub.scroll": "انزل",

    "hub.portals.title": "شخصين، شركة وحدة",
    "hub.portal.m.name": "مصطفى",
    "hub.portal.m.role": "مهندس ذكاء اصطناعي ومطوّر برمجيات",
    "hub.portal.m.text": "يبني مواقع وبوتات تلكرام وأدوات ذكاء اصطناعي بالبايثون، ويكتب البرومبتات اللي تخلّي النموذج يشتغل صح.",
    "hub.portal.k.name": "كرار",
    "hub.portal.k.role": "مونتير، مصمم موشن ومصوّر",
    "hub.portal.k.text": "يصوّر ويمنتج ويحرّك المشهد، حتى الفكرة تنحسّ مو بس تنشاف.",
    "hub.portal.open": "افتح الصفحة",

    "hub.together.title": "لما يلتقي الكود بالكاميرا",
    "hub.t1.title": "مواقع تتحرك",
    "hub.t1.text": "مصطفى يبرمج الموقع، وكرار يضيف الفيديو والحركة. والنتيجة موقع ما يشبه غيره.",
    "hub.t2.title": "ذكاء اصطناعي يوصل للناس",
    "hub.t2.text": "نبني أداة ذكاء اصطناعي، ونصنع لها فيديو يشرحها بدقيقة.",
    "hub.t3.title": "بوت بهوية كاملة",
    "hub.t3.text": "بوت تلكرام يشتغل، ومعاه تصميم ومحتوى يعرّف الناس عليه.",
    "hub.t4.title": "صورة وصفحة لمشروعك",
    "hub.t4.text": "نصوّر نشاطك باحتراف، ونبني صفحة تعرضه بأحسن شكل.",

    "hub.process.title": "كيف نشتغل",
    "hub.s1.title": "نسمع", "hub.s1.text": "نفهم فكرتك وجمهورك وهدفك قبل ما نبدي.",
    "hub.s2.title": "نرسم", "hub.s2.text": "نجهّز نماذج سريعة للشكل والحركة، تشوفها وتعدّل عليها.",
    "hub.s3.title": "نبني", "hub.s3.text": "البرمجة والتصوير والمونتاج تمشي سوا بنفس الوقت.",
    "hub.s4.title": "نسلّم", "hub.s4.text": "نطلق المشروع، ونبقى وياك بعد التسليم.",

    "hub.contact.title": "خل نبدي",
    "hub.contact.text": "راسلنا على واتساب أو إنستغرام أو تلكرام، ونرد عليك بأسرع وقت.",
    "hub.cv.m": "حمّل CV مصطفى", "hub.cv.k": "حمّل CV كرار",

    "contact.whatsapp": "واتساب", "contact.instagram": "إنستغرام", "contact.telegram": "تلكرام",
    "contact.cv": "حمّل الـ CV (PDF)",
    "contact.save": "احفظ الرقم", "contact.save.co": "احفظ الرقم", "contact.share": "شارك الصفحة", "share.copied": "انتسخ الرابط، الصقه وين ما تريد",
    "footer.line": "© 2026 ERASE. نمسح العادي.",
    "footer.top": "للأعلى",

    "m.tag": "مهندس ذكاء اصطناعي ومطوّر من بغداد",
    "m.roles": "مهندس ذكاء اصطناعي|مهندس برومبتات|مطوّر بايثون|مطوّر مواقع|بوتات تلكرام|Vibe Coding",
    "m.about.title": "من الفكرة إلى منتج يشتغل",
    "m.about.text": "مصطفى مهندس ذكاء اصطناعي وشريك في شركة ERASE. يبني مواقع وبوتات تلكرام وأدوات بالبايثون، ويربطها بنماذج الذكاء الاصطناعي. يشتغل بإيده ويستعين بالذكاء الاصطناعي، فيطلع الشغل سريع وبعناية إنسان.",
    "m.skills.title": "شنو يبني",
    "m.tile.python.t": "بايثون", "m.tile.python.d": "سكربتات وأنظمة تشتغل بثبات وتوفّر وقتك.",
    "m.tile.bots.t": "بوتات تلكرام", "m.tile.bots.d": "بوتات تستقبل الطلبات وترد على الزباين بدالك.",
    "m.tile.web.t": "مواقع إلكترونية", "m.tile.web.d": "مواقع سريعة، بتصميم وحركة بمستوى احترافي.",
    "m.tile.prompt.t": "هندسة البرومبتات", "m.tile.prompt.d": "تعليمات دقيقة تخلّي النموذج يجاوب مثل ما تريد بالضبط.",
    "m.tile.vibe.t": "Vibe Coding", "m.tile.vibe.d": "من الوصف للنتيجة بسرعة، وكل سطر يراجعه بإيده.",
    "m.tile.ai.t": "هندسة الذكاء الاصطناعي", "m.tile.ai.d": "يربط نماذج الذكاء الاصطناعي بمنتجك حتى تشتغل لك.",
    "m.demo.bot.user": "/start", "m.demo.bot.reply": "هلا! شنو تحتاج اليوم؟",
    "m.demo.bot.b1": "حجز", "m.demo.bot.b2": "أسعار", "m.demo.bot.user2": "حجز",
    "m.demo.bot.reply2": "تمام، أي يوم يناسبك؟",
    "m.demo.prompt.label": "البرومبت", "m.demo.prompt.out": "الناتج",
    "m.demo.prompt.text": "اكتب ردّاً قصيراً ومهذباً للزبون، بدون وعود بمواعيد.",
    "m.demo.vibe.label": "الإحساس",
    "m.demo.vibe.1": "زجاجي وهادئ", "m.demo.vibe.2": "حاد وجريء", "m.demo.vibe.3": "ناعم ومرِح",
    "m.tools.title": "الأدوات",
    "m.tools.drag": "اسحب",
    "m.private.title": "مشاريعه خاصة",
    "m.private.text": "مشاريع مصطفى مو مفتوحة المصدر، فما نكدر نعرضها هنا. راسله ويوريك أمثلة تناسب طلبك.",
    "m.contact.title": "عندك فكرة؟",
    "m.contact.text": "احچي وية مصطفى مباشرة، ونحوّلها لمنتج يشتغل.",

    "k.tag": "منتج فيديو، مصمم موشن ومصوّر محترف",
    "k.roles": "مونتير|مصمم موشن جرافيك|مصوّر محترف",
    "k.about.title": "الفكرة تصير مشهد",
    "k.about.text": "كرار منتج فيديو ومصمم موشن ومصوّر محترف، وشريك في شركة ERASE. يصوّر اللقطة، يقصّها، يحرّكها ويضبط ضوءها ولونها، حتى الصورة تحچي الحكاية بدون شرح.",
    "k.skills.title": "شنو يسوي",
    "k.tile.edit.t": "مونتاج", "k.tile.edit.d": "إيقاع وقطع يخلّي المشاهد يكمل للنهاية.",
    "k.tile.motion.t": "موشن جرافيك", "k.tile.motion.d": "حركة سلسة توصّل الفكرة بأقل كلام.",
    "k.tile.photo.t": "تصوير احترافي", "k.tile.photo.d": "ضوء وزاوية وتفاصيل تبين من أول لقطة.",
    "k.tile.grade.t": "تصحيح الألوان", "k.tile.grade.d": "لون موحّد يعطي شغلك هوية واضحة.",
    "k.demo.grade.before": "قبل", "k.demo.grade.after": "بعد",
    "k.demo.motion.hint": "اسحب النقطتين لتغيّر الحركة",
    "k.work.title": "الأعمال",
    "k.work.kind.photo": "تصوير", "k.work.kind.edit": "مونتاج", "k.work.kind.motion": "موشن",
    "k.contact.title": "عندك مشهد بذهنك؟",
    "k.contact.text": "احچي وية كرار، ويحوّله لصورة وحركة.",

    "pc.about": "نبذة", "pc.skills": "المهارات", "pc.contact": "التواصل", "pc.location": "بغداد، العراق",
    "pc.m.skills": "بايثون|مواقع إلكترونية|بوتات تلكرام|هندسة الذكاء الاصطناعي|هندسة البرومبتات|Vibe Coding",
    "pc.k.skills": "مونتاج فيديو|موشن جرافيك|تصوير احترافي|تصحيح الألوان"
  },

  en: {
    "doc.hub": "ERASE CV — a company from Baghdad",
    "doc.mustafa": "Mustafa | ERASE CV",
    "doc.karar": "Karar | ERASE CV",

    "nav.erase": "ERASE", "nav.mustafa": "Mustafa", "nav.karar": "Karar",
    "lang.toggle": "عربي",
    "dock.top": "Top", "dock.about": "About", "dock.skills": "Skills", "dock.work": "Work",
    "dock.people": "People", "dock.together": "Together", "dock.process": "Process", "dock.tools": "Tools", "dock.contact": "Contact",
    "cmd.placeholder": "Search a section or command",
    "cmd.hint": "↑ ↓ to move, Enter to open, Esc to close",
    "cmd.lang": "Switch language to عربي",
    "cmd.cv": "Download CV (PDF)",
    "cmd.empty": "Nothing matches that",
    "cmd.group.go": "Go to", "cmd.group.do": "Actions",
    "loader.label": "Erasing the screen",
    "loader.tag": "Mustafa · Karar · Baghdad",

    "hub.tag": "A Baghdad company for code, AI, photo and motion.",
    "hub.line": "We erase the ordinary, then draw what's next.",
    "hub.sub": "Mustafa builds software and AI. Karar shoots, edits and animates. Together we deliver the whole idea, from code to camera.",
    "hub.cta.m": "Meet Mustafa", "hub.cta.k": "Meet Karar",
    "hub.scroll": "Scroll",

    "hub.portals.title": "Two people, one company",
    "hub.portal.m.name": "Mustafa",
    "hub.portal.m.role": "AI engineer and software developer",
    "hub.portal.m.text": "Builds websites, Telegram bots and AI tools in Python, and writes the prompts that make models behave.",
    "hub.portal.k.name": "Karar",
    "hub.portal.k.role": "Editor, motion designer and photographer",
    "hub.portal.k.text": "Shoots, edits and animates so an idea is felt, not just seen.",
    "hub.portal.open": "Open page",

    "hub.together.title": "When code meets camera",
    "hub.t1.title": "Websites that move",
    "hub.t1.text": "Mustafa codes the site, Karar adds the video and motion. The result looks like nobody else's.",
    "hub.t2.title": "AI people actually get",
    "hub.t2.text": "We build the AI tool, then make a video that explains it in a minute.",
    "hub.t3.title": "Bots with a full identity",
    "hub.t3.text": "A working Telegram bot, with the design and content that introduce it.",
    "hub.t4.title": "Visuals and a page for your business",
    "hub.t4.text": "We photograph your business properly and build a page that shows it at its best.",

    "hub.process.title": "How we work",
    "hub.s1.title": "Listen", "hub.s1.text": "We get your idea, audience and goal before we start.",
    "hub.s2.title": "Sketch", "hub.s2.text": "Quick drafts of the look and motion that you can react to.",
    "hub.s3.title": "Build", "hub.s3.text": "Code, shoot and edit run side by side.",
    "hub.s4.title": "Ship", "hub.s4.text": "We launch, and stay with you after delivery.",

    "hub.contact.title": "Let's start",
    "hub.contact.text": "Message us on WhatsApp, Instagram or Telegram and we'll get back to you fast.",
    "hub.cv.m": "Download Mustafa's CV", "hub.cv.k": "Download Karar's CV",

    "contact.whatsapp": "WhatsApp", "contact.instagram": "Instagram", "contact.telegram": "Telegram",
    "contact.cv": "Download CV (PDF)",
    "contact.save": "Save contact", "contact.save.co": "Save contact", "contact.share": "Share this page", "share.copied": "Link copied, paste it anywhere",
    "footer.line": "© 2026 ERASE. We erase the ordinary.",
    "footer.top": "Back to top",

    "m.tag": "AI engineer and developer from Baghdad",
    "m.roles": "AI engineer|Prompt engineer|Python developer|Web developer|Telegram bots|Vibe coding",
    "m.about.title": "From an idea to a product that runs",
    "m.about.text": "Mustafa is an AI engineer and a partner at ERASE. He builds websites, Telegram bots and Python tools, and connects them to AI models. He builds by hand with AI as a partner, so the work ships fast and still gets a human's care.",
    "m.skills.title": "What he builds",
    "m.tile.python.t": "Python", "m.tile.python.d": "Scripts and systems that run steadily and save you time.",
    "m.tile.bots.t": "Telegram bots", "m.tile.bots.d": "Bots that take orders and answer customers for you.",
    "m.tile.web.t": "Websites", "m.tile.web.d": "Fast sites with professional-grade design and motion.",
    "m.tile.prompt.t": "Prompt engineering", "m.tile.prompt.d": "Precise instructions that make a model answer exactly how you need.",
    "m.tile.vibe.t": "Vibe coding", "m.tile.vibe.d": "From description to result fast, with every line reviewed by hand.",
    "m.tile.ai.t": "AI engineering", "m.tile.ai.d": "AI models wired into your product so they work for you.",
    "m.demo.bot.user": "/start", "m.demo.bot.reply": "Hi! What do you need today?",
    "m.demo.bot.b1": "Book", "m.demo.bot.b2": "Prices", "m.demo.bot.user2": "Book",
    "m.demo.bot.reply2": "Great, which day works for you?",
    "m.demo.prompt.label": "Prompt", "m.demo.prompt.out": "Output",
    "m.demo.prompt.text": "Write a short, polite reply to the customer. Don't promise dates.",
    "m.demo.vibe.label": "Vibe",
    "m.demo.vibe.1": "Glassy and calm", "m.demo.vibe.2": "Sharp and bold", "m.demo.vibe.3": "Soft and playful",
    "m.tools.title": "Tools",
    "m.tools.drag": "Drag",
    "m.private.title": "His projects are private",
    "m.private.text": "Mustafa's projects aren't open source, so we can't show them here. Message him and he'll show you examples that fit your request.",
    "m.contact.title": "Got an idea?",
    "m.contact.text": "Talk to Mustafa directly and we'll turn it into a product that runs.",

    "k.tag": "Video producer, motion designer and professional photographer",
    "k.roles": "Video editor|Motion designer|Professional photographer",
    "k.about.title": "An idea becomes a scene",
    "k.about.text": "Karar is a video producer, motion designer and professional photographer, and a partner at ERASE. He shoots the footage, cuts it, animates it and shapes its light and colour until the image tells the story on its own.",
    "k.skills.title": "What he does",
    "k.tile.edit.t": "Editing", "k.tile.edit.d": "Rhythm and cuts that keep viewers watching to the end.",
    "k.tile.motion.t": "Motion graphics", "k.tile.motion.d": "Smooth motion that gets the idea across with fewer words.",
    "k.tile.photo.t": "Professional photography", "k.tile.photo.d": "Light, angle and detail you notice from the first frame.",
    "k.tile.grade.t": "Colour grading", "k.tile.grade.d": "One consistent look that gives your work a clear identity.",
    "k.demo.grade.before": "Before", "k.demo.grade.after": "After",
    "k.demo.motion.hint": "Drag the two handles to change the motion",
    "k.work.title": "Work",
    "k.work.kind.photo": "Photo", "k.work.kind.edit": "Edit", "k.work.kind.motion": "Motion",
    "k.contact.title": "Got a scene in mind?",
    "k.contact.text": "Talk to Karar and he'll turn it into image and motion.",

    "pc.about": "About", "pc.skills": "Skills", "pc.contact": "Contact", "pc.location": "Baghdad, Iraq",
    "pc.m.skills": "Python|Websites|Telegram bots|AI engineering|Prompt engineering|Vibe coding",
    "pc.k.skills": "Video editing|Motion graphics|Professional photography|Colour grading"
  }
};
