const SITE_CONTACTS = [
  {
    labelZh: "GitHub 主页",
    labelEn: "GitHub Profile",
    href: "https://github.com/Senmart",
    primary: true
  }
];

const COPY = {
  zh: {
    pageTitle: "Senmart · 作品展示",
    langToggle: "EN",
    "nav.works": "作品",
    "nav.principles": "原则",
    "nav.contact": "联系",
    "hero.status": "独立制作 · 持续自用",
    "hero.title": "把每天遇到的麻烦，\n做成顺手的 AI 小工具。",
    "hero.lead": "我是 Senmart。这里放着我平时天天在用的两个作品：一个帮我在网页和聊天里更自然地表达，一个帮我把每天的备忘、安排和开销理顺。源码目前保持私有，这里只做展示。",
    "hero.ctaWorks": "看作品",
    "hero.ctaContact": "约演示或交流",
    "common.showcaseOnly": "闭源展示",
    "sidecar.index": "01 · 浏览器侧栏",
    "sidecar.summary": "开在浏览器侧栏里的沟通搭档，帮你想清怎么说、也像你自己。",
    "sidecar.f1Title": "先看懂现场再开口",
    "sidecar.f1Desc": "读懂当前帖子、评论串或聊天记录，起草中文或双语回复；缺少关键信息时会先反问你，不硬编。",
    "sidecar.f2Title": "越改越像你自己",
    "sidecar.f2Desc": "给几条平时发过的话就能起步，每次手改都会慢慢记住你的语气和分寸，少掉生硬的机器味。",
    "sidecar.f3Title": "同屏借几个视角",
    "sidecar.f3Desc": "刷内容或拿不准怎么回时，可以同时看看不同思路的参谋看法，顺眼就借那个角度重写一版。",
    "sidecar.tag1": "内容社区与私聊",
    "sidecar.tag2": "资料留在本机",
    "sidecar.tag3": "发出前人工核对",
    "sidecar.tabSidebar": "拟稿与陪逛",
    "sidecar.tabSetup": "上手与设置",
    "sidecar.zoom": "查看大图",
    "sidecar.capSidebar": "真实界面截图（脱敏示例）：上方起草回复，下方按需展开参谋视角",
    "sidecar.capSetup": "真实界面截图（脱敏示例）：集中管理语气、站点规则与历史记录",
    "harness.index": "02 · 桌面工作台",
    "harness.stage": "内测版",
    "harness.summary": "装在自己电脑里的个人生活助理，把备忘、安排和开销收进一个安静的界面。",
    "harness.f1Title": "想到就记，不用先分类",
    "harness.f1Desc": "默认打开就是备忘录收集箱，长短想法和图片直接丢进去，后台再帮你按主题归整。",
    "harness.f2Title": "只看眼前几件正事",
    "harness.f2Desc": "每天只留少数重点，配合日程约定和作息提醒，尽量减少满屏待办带来的压力。",
    "harness.f3Title": "日常轻巧，模块可插拔",
    "harness.f3Desc": "生活管理和个人业务分开摆放，平时只开需要的部分；记录全存在本地，带本机解锁保护。",
    "harness.tag1": "本机运行",
    "harness.tag2": "数据不离设备",
    "harness.tag3": "日常与业务分离",
    "harness.demoBadge": "可点选示意",
    "harness.groupDaily": "日常管理",
    "harness.navInbox": "备忘录收集箱",
    "harness.navToday": "今日重点",
    "harness.navFinance": "财务与心愿",
    "harness.sampleFoot": "示例数据",
    "harness.memoPlaceholder": "记一条试试，回车放入列表…",
    "harness.memoAdd": "记下",
    "harness.todaySub": "一主两备",
    "harness.mainLabel": "主线一件",
    "harness.backupLabel": "备选两件",
    "harness.rhythmNote": "晚间提醒 · 22:30 放慢节奏，少刷屏幕",
    "harness.monthLabel": "本月概览",
    "harness.budgetLabel": "本月安心享受余额",
    "harness.budgetValue": "¥1,240",
    "harness.budgetHint": "固定开支已留出，花这笔不用纠结",
    "harness.wishRank": "心愿单 #1",
    "harness.wishStatus": "观察满 7 天",
    "harness.wishName": "无线降噪耳机",
    "harness.wishPrice": "¥899",
    "harness.caption": "界面示意（脱敏示例数据）：可点左侧切换，或在收集箱里试记一条",
    "principles.heading": "做东西时守的三条规矩",
    "principles.p1Title": "先给自己用",
    "principles.p1Desc": "两个作品都从每天真实卡住的地方长出来，自己天天在用，顺不顺手第一时间就能发现。",
    "principles.p2Title": "尽量少打扰",
    "principles.p2Desc": "该安静时闭嘴，缺信息时先问，能一步办完不弹三层菜单，不让工具反过来占满注意力。",
    "principles.p3Title": "数据留本地",
    "principles.p3Desc": "聊天语气、备忘记录和个人资料都放在自己电脑里，对外只公开界面和设计思路。",
    "contact.heading": "想看真机演示，或者聊聊合作？",
    "contact.desc": "两个项目目前都在持续自用迭代，源码暂不公开。如果你对这里的思路感兴趣、想看一次演示，或有类似 AI 工作流的定制想法，欢迎找我聊。",
    "footer.note": "仅作作品展示 · 保留所有权利",
    "toast.copied": "已复制：",
    "memo.justNow": "刚刚",
    "memo.newTag": "#新想法",
    "memo.count": (n) => `${n} 条记录`
  },
  en: {
    pageTitle: "Senmart · Selected Work",
    langToggle: "中文",
    "nav.works": "Work",
    "nav.principles": "Principles",
    "nav.contact": "Contact",
    "hero.status": "Independent · Used Daily",
    "hero.title": "Quiet AI tools built for everyday friction.",
    "hero.lead": "I'm Senmart. Here are two tools I built for myself and use every day: one helps me write more natural replies right beside any webpage, and the other keeps notes, plans, and spending in one calm workspace. Both stay closed-source; this page is a showcase.",
    "hero.ctaWorks": "View Work",
    "hero.ctaContact": "Book a Demo",
    "common.showcaseOnly": "Closed-Source",
    "sidecar.index": "01 · Browser Side Panel",
    "sidecar.summary": "A writing partner tucked into your browser sidebar that helps you think clearly and sound like yourself.",
    "sidecar.f1Title": "Reads context before drafting",
    "sidecar.f1Desc": "Follows the current post, thread, or chat to draft replies in one or two languages. When key facts are missing, it asks first instead of guessing.",
    "sidecar.f2Title": "Learns your real voice",
    "sidecar.f2Desc": "Start with a handful of messages you actually wrote. Every small edit shapes future drafts so they stay natural instead of robotic.",
    "sidecar.f3Title": "Second opinions side by side",
    "sidecar.f3Desc": "When you're unsure how to answer, pull up contrasting advisor viewpoints beside your draft and rewrite from any angle you like.",
    "sidecar.tag1": "Feeds & direct chats",
    "sidecar.tag2": "Local personal context",
    "sidecar.tag3": "Human review before send",
    "sidecar.tabSidebar": "Drafting & Views",
    "sidecar.tabSetup": "Setup & Control",
    "sidecar.zoom": "Zoom",
    "sidecar.capSidebar": "Real screenshot (sample data): draft on top, optional advisor perspectives below",
    "sidecar.capSetup": "Real screenshot (sample data): manage voice, site rules, and history in one place",
    "harness.index": "02 · Local Workspace",
    "harness.stage": "Private Beta",
    "harness.summary": "A local personal assistant that gathers quick notes, daily priorities, and guilt-free spending in one quiet window.",
    "harness.f1Title": "Capture first, sort later",
    "harness.f1Desc": "Opens straight to a memo inbox. Drop in rough thoughts or images anytime and let background grouping tidy them up later.",
    "harness.f2Title": "Only what matters today",
    "harness.f2Desc": "Caps the day to one main focus and two backups alongside gentle evening wind-down cues, keeping overwhelm out of sight.",
    "harness.f3Title": "Light core, modular add-ons",
    "harness.f3Desc": "Personal routines stay cleanly separated from optional business plugins. Everything lives on your machine behind native device unlock.",
    "harness.tag1": "Runs locally",
    "harness.tag2": "Data stays on device",
    "harness.tag3": "Modular add-ons",
    "harness.demoBadge": "Interactive Preview",
    "harness.groupDaily": "Daily",
    "harness.navInbox": "Memo Inbox",
    "harness.navToday": "Today's Focus",
    "harness.navFinance": "Budget & Wish",
    "harness.sampleFoot": "Sample data",
    "harness.memoPlaceholder": "Type a quick note and press Enter…",
    "harness.memoAdd": "Save",
    "harness.todaySub": "1 main · 2 backup",
    "harness.mainLabel": "Main focus",
    "harness.backupLabel": "Backup items",
    "harness.rhythmNote": "Evening cue · Wind down at 22:30",
    "harness.monthLabel": "This month",
    "harness.budgetLabel": "Guilt-free balance left",
    "harness.budgetValue": "$180",
    "harness.budgetHint": "Fixed costs are already set aside",
    "harness.wishRank": "Wishlist #1",
    "harness.wishStatus": "7-day cooldown done",
    "harness.wishName": "Noise-cancelling headphones",
    "harness.wishPrice": "$129",
    "harness.caption": "Interactive mockup (sample data): switch tabs on the left or try saving a note",
    "principles.heading": "Three habits behind both tools",
    "principles.p1Title": "Built for daily use first",
    "principles.p1Desc": "Both started from real friction in my own day. Using them constantly exposes rough edges fast.",
    "principles.p2Title": "Low noise by default",
    "principles.p2Desc": "Stay quiet when nothing needs saying, ask when context is missing, and cut extra clicks.",
    "principles.p3Title": "Local-first privacy",
    "principles.p3Desc": "Writing tone, notes, and private profiles stay on my own computer. Only interfaces and ideas live here.",
    "contact.heading": "Want a live walkthrough or custom workflow?",
    "contact.desc": "Both projects are actively used and kept private. If you'd like to see a quick demo or discuss building something similar, feel free to reach out.",
    "footer.note": "Portfolio showcase only · All rights reserved",
    "toast.copied": "Copied: ",
    "memo.justNow": "Just now",
    "memo.newTag": "#note",
    "memo.count": (n) => `${n} notes`
  }
};

const SHOTS = {
  sidebar: {
    src: "assets/sidecar-sidebar.png",
    width: 500,
    height: 920,
    orientation: "is-portrait",
    captionKey: "sidecar.capSidebar"
  },
  setup: {
    src: "assets/sidecar-setup.png",
    width: 756,
    height: 469,
    orientation: "is-landscape",
    captionKey: "sidecar.capSetup"
  }
};

const DEFAULT_MEMOS = {
  zh: [
    { text: "把展示页的演示图压小一点，手机上点开更顺。", tag: "#作品", time: "今天 08:40" },
    { text: "周末去公园走一圈，出门前记得给耳机充电。", tag: "#日常", time: "昨天 21:15" },
    { text: "好用的工具很少催人整理，都是先接住，再慢慢归位。", tag: "#摘记", time: "昨天 14:22" }
  ],
  en: [
    { text: "Keep showcase screenshots lightweight so mobile opens fast.", tag: "#work", time: "Today 08:40" },
    { text: "Charge headphones before the weekend walk in the park.", tag: "#daily", time: "Yesterday 21:15" },
    { text: "Good tools catch messy thoughts first and organize quietly later.", tag: "#note", time: "Yesterday 14:22" }
  ]
};

const DEFAULT_TASKS = {
  zh: {
    main: [{ id: "m1", text: "发完作品展示页，收集前三条真实反馈" }],
    backup: [
      { id: "b1", text: "补录一段 20 秒的侧栏操作动图" },
      { id: "b2", text: "晚上出门散步半小时" }
    ]
  },
  en: {
    main: [{ id: "m1", text: "Publish portfolio page and gather three real reactions" }],
    backup: [
      { id: "b1", text: "Record a short 20-second sidebar clip" },
      { id: "b2", text: "Take a 30-minute evening walk" }
    ]
  }
};

let currentLang = document.documentElement.lang === "en" ? "en" : "zh";
let currentShot = "sidebar";
const addedMemos = [];
const doneMap = { m1: false, b1: false, b2: true };

function t(key) {
  return COPY[currentLang][key] ?? key;
}

function renderContacts() {
  const wrap = document.getElementById("contact-actions");
  wrap.textContent = "";
  SITE_CONTACTS.forEach((item) => {
    const link = document.createElement("a");
    link.className = item.primary ? "btn btn-primary" : "btn btn-glass";
    link.href = item.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = currentLang === "en" ? item.labelEn : item.labelZh;
    wrap.appendChild(link);
  });
}

function renderShot() {
  const shot = SHOTS[currentShot];
  const img = document.getElementById("sidecar-shot");
  const caption = document.getElementById("sidecar-caption");
  img.src = shot.src;
  img.width = shot.width;
  img.height = shot.height;
  img.className = `shot-img ${shot.orientation}`;
  img.alt = t(shot.captionKey);
  caption.textContent = t(shot.captionKey);

  document.querySelectorAll("[data-shot]").forEach((btn) => {
    const active = btn.dataset.shot === currentShot;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", String(active));
  });
}

function renderMemos() {
  const list = document.getElementById("memo-list");
  const count = document.getElementById("memo-count");
  const userItems = addedMemos.map((text) => ({
    text,
    tag: t("memo.newTag"),
    time: t("memo.justNow")
  }));
  const all = [...userItems, ...DEFAULT_MEMOS[currentLang]];
  count.textContent = t("memo.count")(all.length);
  list.textContent = "";

  all.forEach((memo) => {
    const card = document.createElement("div");
    card.className = "memo-item";

    const p = document.createElement("p");
    p.className = "memo-text";
    p.textContent = memo.text;

    const meta = document.createElement("div");
    meta.className = "memo-meta";

    const tag = document.createElement("span");
    tag.className = "memo-tag";
    tag.textContent = memo.tag;

    const time = document.createElement("span");
    time.textContent = memo.time;

    meta.append(tag, time);
    card.append(p, meta);
    list.appendChild(card);
  });
}

function renderTasks() {
  const data = DEFAULT_TASKS[currentLang];
  const fillGroup = (elId, items) => {
    const el = document.getElementById(elId);
    el.textContent = "";
    items.forEach((task) => {
      const done = Boolean(doneMap[task.id]);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `task-btn${done ? " is-done" : ""}`;
      btn.setAttribute("aria-pressed", String(done));

      const check = document.createElement("span");
      check.className = "task-check";
      check.setAttribute("aria-hidden", "true");
      check.textContent = done ? "✓" : "";

      const label = document.createElement("span");
      label.textContent = task.text;

      btn.append(check, label);
      btn.addEventListener("click", () => {
        doneMap[task.id] = !doneMap[task.id];
        renderTasks();
      });
      el.appendChild(btn);
    });
  };
  fillGroup("task-main", data.main);
  fillGroup("task-backup", data.backup);
}

function applyLanguage() {
  document.documentElement.lang = currentLang === "en" ? "en" : "zh-CN";
  document.title = t("pageTitle");
  document.getElementById("lang-toggle").textContent = t("langToggle");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const val = COPY[currentLang][el.dataset.i18n];
    if (typeof val === "string") {
      el.textContent = val;
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const val = COPY[currentLang][el.dataset.i18nPlaceholder];
    if (typeof val === "string") {
      el.placeholder = val;
    }
  });

  renderShot();
  renderMemos();
  renderTasks();
  renderContacts();
}

document.getElementById("lang-toggle").addEventListener("click", () => {
  currentLang = currentLang === "zh" ? "en" : "zh";
  try {
    localStorage.setItem("senmart_lang", currentLang);
  } catch (_) {}
  applyLanguage();
});

document.getElementById("theme-toggle").addEventListener("click", () => {
  const root = document.documentElement;
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const activeDark = root.dataset.theme ? root.dataset.theme === "dark" : prefersDark;
  const next = activeDark ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("senmart_theme", next);
  } catch (_) {}
});

document.querySelectorAll("[data-shot]").forEach((btn) => {
  btn.addEventListener("click", () => {
    currentShot = btn.dataset.shot;
    renderShot();
  });
});

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

function openLightbox() {
  const shot = SHOTS[currentShot];
  lightboxImg.src = shot.src;
  lightboxImg.alt = t(shot.captionKey);
  lightbox.hidden = false;
}

function closeLightbox() {
  lightbox.hidden = true;
}

document.getElementById("shot-tray").addEventListener("click", openLightbox);
document.getElementById("zoom-btn").addEventListener("click", openLightbox);
document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
});

document.querySelectorAll("[data-pane]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.pane;
    document.querySelectorAll("[data-pane]").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.pane === target);
    });
    document.querySelectorAll("[data-pane-panel]").forEach((panel) => {
      panel.classList.toggle("is-active", panel.dataset.panePanel === target);
    });
  });
});

document.getElementById("memo-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("memo-input");
  const value = input.value.trim();
  if (!value) return;
  addedMemos.unshift(value);
  if (addedMemos.length > 5) addedMemos.pop();
  input.value = "";
  renderMemos();
});

applyLanguage();
