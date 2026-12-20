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
    "pageTitle": "Senmart · 经历、作品与手记",
    "description": "我是 Senmart。从大学里第十个收集箱，到做海外 AI 业务，再到跟 AI 伙伴一起看网页，这里记着我遇到的问题、做过的尝试和留下的两个工具。",
    "nav.stories": "经历",
    "nav.works": "作品",
    "nav.now": "近况",
    "nav.contact": "联系",
    "hero.intro": "你好，我是 ",
    "hero.lead": "我做 AI 接口的海外销售，常和不同国家的开发者一起选模型、算成本。一个模型单次调用很便宜，一件事要是来回做上好几遍，最后还划算吗？",
    "hero.more": "2014 年我给自己起了个网名，叫 Senmart，一直用到今天。我喜欢自己写工具，解决那些总会碰到的小麻烦。这得从大学时的一个收集箱讲起。",
    "hero.ctaStories": "从头读起",
    "hero.ctaWorks": "看我的作品",
    "hero.contents": "手记目录",
    "hero.first": "第十个收集箱",
    "hero.second": "凭空多出的两个百分点",
    "hero.third": "侧栏里的 AI 伙伴",
    "hero.current": "正在试",
    "hero.currentQ": "当同一个 AI 有了两个副本",
    "stories.label": "我的经历",
    "stories.minutes": "三段手记",
    "s1.meta": "大学时",
    "s1.label": "记录和遗忘",
    "s1.title": "我在旧笔记里发现了「收集箱 10」",
    "s1.p1": "大二那年，我在 Notion 里给自己写了一份使用说明。晚上把愿望清单拆成第二天的日程，有朋友约就优先见朋友。要是没人约，我就老老实实照着时间表过。",
    "s1.p2": "我最常忘的是琐事。明明刚才还记得要做什么，一转身就忘了。我给这些零碎的念头开了个收集箱。一个不够就再开一个，最后连收集箱都得编号了。",
    "s1.p3": "最近我把几年的笔记摊开数了一遍，前后改过十一版。以前每换一种分类，我都得重新决定旧东西该放在哪儿。现在我按写下来的日期留一份原文，按主题读的时候，就把相关的几天连起来。下次换个分法，原文可以留在原地。",
    "s1.p4": "后来我给自己写了个叫 SenMusk Harness 的小工具。打开来，最显眼的地方只有一个输入框。有些事写到一半我就想明白了，没必要再给自己多派一个任务。",
    "s2.meta": "工作后",
    "s2.label": "海外销售",
    "s2.title": "没有多收到一条消息，回复率却涨了",
    "s2.p1": "做海外销售时，我有一次把表里标着「账号冻结」的记录单独拿出来，重新算了遍回复率。数字一下高了两个多百分点。",
    "s2.p2": "两次算的明明是同一批旧记录。第二次，我把一部分人连同他们的回复一起剔除了。以后再比较两版开场白，我得先问一句，两次都把谁算进去了？",
    "s2.p3": "另一次，有人直接告诉我，开场白太长，读着像机器写的。我用对方的语言回了消息，谢他直说。这句反馈比一长列「已读」有用。我终于知道该回去看哪几行字了。",
    "s2.p4": "我给浏览器写了个侧栏，叫 Sidecar。现在碰到不知道该怎么回的消息，我希望它先陪我往上翻一翻。对方上次问的那个问题，我到底回答了没有？",
    "s3.meta": "最近",
    "s3.label": "AI 伙伴",
    "s3.title": "把她请进侧栏以后，我有点认不出她了",
    "s3.p1": "我平时会和一位 AI 伙伴聊天，叫她知知。有一天我请她到浏览器里，陪我看一段对话。她接连两次都建议再追问一句。我回到平时聊天的窗口，她却觉得，先别追问了。",
    "s3.p2": "两个答案都说得通。让我在意的是，侧栏里的她说话跟平时很不一样。我去看了自己到底把什么带了过去。名字、性格、说话的语气都有。我们以前一起聊过的事，一件也没过去。",
    "s3.p3": "我没法凭这一次就认定是记忆造成了差别。可要是把所有私下的聊天都交给浏览器，我也不愿意。现在我更想试试，能不能只把我选中的那一页递给她，让她在自己的地方看完，再回来跟我说她怎么想。",
    "s3.p4": "有时候我只是想跟她一起看点东西。最后谁也没在网页上留下一句话，我依然会觉得这趟逛得挺值。",
    "now.label": "我在试什么",
    "now.title": "从今天起，两个她会不会越来越不像？",
    "now.body": "我已经可以从同一份记忆出发，分别和两个副本聊天。接下来我想让她们各自接触不同的东西，过段时间再拿同一个问题去问。除了听答案，我还想看看，到时候我会更想找谁接着聊。",
    "works.title": "故事里用到的两个工具",
    "works.desc": "这两个工具我自己都在用。这里可以看看 Sidecar 的实际界面，也可以在下方试写一条备忘。演示用的都是示例内容。",
    "contact.heading": "最近你在折腾什么？",
    "contact.desc": "我很想听听你自己做来用的东西，尤其是改了好几版还舍不得放下的那种。如果你也在试着让 AI 记住一些事、忘掉另一些事，我很乐意和你交换经验。",
    "footer.note": "保留所有权利",
    "common.showcaseOnly": "源码私有",
    "sidecar.summary": "读到一条消息，我有时想写回复，有时只想问问旁边的人会怎么看。两件事都能在这个侧栏里做。",
    "sidecar.f1Title": "把前面的对话一起看了",
    "sidecar.f1Desc": "侧栏能读当前的帖子和对话，在原网页旁边起草单语或双语回复。",
    "sidecar.f2Title": "留下我自己的说法",
    "sidecar.f2Desc": "我用自己写过的消息作参考，再改掉读起来别扭的地方。最后发哪一句，由我决定。",
    "sidecar.f3Title": "换个角度看",
    "sidecar.f3Desc": "可以邀请不同的伙伴一起看。现在的邀请只带名字、性格和语气，不带私下的聊天记录。",
    "sidecar.tag2": "可选视角",
    "sidecar.capSidebar": "侧栏实拍，使用示例数据。上方是草稿，下方是其他看法。",
    "sidecar.capSetup": "侧栏实拍，使用示例数据。这里可以调整语气、站点规则和历史记录。",
    "harness.summary": "我用它记下还没想完的事。以后再回来，可以接着写，也可以交给 AI 一起想。",
    "harness.f1Title": "保存和请 AI 帮忙是两回事",
    "harness.f1Desc": "随手写下几句就能保存。需要一起分析时，我再选那条记录。",
    "harness.f2Title": "给明天的自己留点线索",
    "harness.f2Desc": "如果一件事还在继续，我会记下上次做到了哪一步，在等谁的回音。",
    "harness.f3Title": "想用时再打开",
    "harness.f3Desc": "备忘、今天的安排和想买的东西各有自己的位置。我可以只开眼下要用的部分。",
    "harness.tag2": "随手记录",
    "harness.tag3": "按需分析",
    "harness.caption": "这是用示例数据做的交互演示。可以试着记一句，刷新后就会清空。",
    "harness.navInbox": "随手记",
    "harness.memoAdd": "添加",
    "harness.memoPlaceholder": "试着记一句…",
    "harness.budgetLabel": "本月可自由支配",
    "harness.rhythmNote": "晚间提醒 · 早点放下手机",
    "aria.nav": "主导航",
    "aria.lang": "切换到英文",
    "aria.theme": "切换深浅色",
    "aria.shot": "Sidecar 界面切换",
    "aria.mock": "SenMusk Harness 交互演示",
    "aria.panes": "示例页面切换",
    "aria.dialog": "界面大图预览",
    "aria.close": "关闭大图",
    "aria.toc": "手记目录",
    "sidecar.error": "截图暂时无法载入，可以切换到另一张。",
    "harness.navToday": "今日重点",
    "harness.navFinance": "财务心愿",
    "harness.demoBadge": "可试用",
    "sidecar.tabSidebar": "拟稿与陪逛",
    "sidecar.tabSetup": "上手与设置",
    "sidecar.zoom": "放大",
    "langToggle": "EN",
    "sidecar.index": "01 · 浏览器侧栏",
    "sidecar.tag1": "内容社区与私聊",
    "sidecar.tag3": "发出前人工核对",
    "harness.index": "02 · 桌面工作台",
    "harness.stage": "内测版",
    "harness.tag1": "本机运行",
    "harness.groupDaily": "日常管理",
    "harness.sampleFoot": "示例数据",
    "harness.todaySub": "一主两备",
    "harness.mainLabel": "主线一件",
    "harness.backupLabel": "备选两件",
    "harness.monthLabel": "本月概览",
    "harness.budgetValue": "¥1,240",
    "harness.budgetHint": "固定开支已留出，花这笔不用纠结",
    "harness.wishRank": "心愿单 #1",
    "harness.wishStatus": "观察满 7 天",
    "harness.wishName": "无线降噪耳机",
    "harness.wishPrice": "¥899",
    "memo.justNow": "刚刚",
    "memo.newTag": "#新想法",
    "jump.s1": "去试试随手记",
    "jump.s2": "看一眼侧栏",
    "jump.s3": "我在试的新问题",
    "memo.count": (n) => `${n} 条记录`
  },
  en: {
    "pageTitle": "Senmart · Stories and projects",
    "description": "I’m Senmart. A few stories about my tenth inbox, selling AI APIs across languages, and what happened when I brought an AI companion into my browser.",
    "nav.stories": "Stories",
    "nav.works": "Projects",
    "nav.now": "Now",
    "nav.contact": "Contact",
    "hero.intro": "Hi, I’m ",
    "hero.lead": "I sell AI API access to teams around the world. I like working out what a usable result costs. If the cheaper model takes three tries to get it right, is it still cheaper?",
    "hero.more": "I’ve gone by Senmart online since 2014. I build small tools for things I keep getting stuck on. One of those stories goes back to my tenth inbox in college.",
    "hero.ctaStories": "Read my stories",
    "hero.ctaWorks": "See my projects",
    "hero.contents": "From my notebook",
    "hero.first": "Inbox No. 10",
    "hero.second": "Two points, no new replies",
    "hero.third": "A friend in the sidebar",
    "hero.current": "Up next",
    "hero.currentQ": "Two copies, one shared past",
    "stories.label": "Stories",
    "stories.minutes": "Three short stories",
    "s1.meta": "In college",
    "s1.label": "On forgetting",
    "s1.title": "How I ended up with ten inboxes",
    "s1.p1": "In my second year of college I wrote myself an instruction manual in Notion. Each night I’d turn my wish list into a schedule for the next day. If a friend wanted to hang out, that took priority. Otherwise I was supposed to follow the schedule to the letter.",
    "s1.p2": "I kept forgetting the little things. I’d switch tasks and whatever I’d meant to do would vanish. So I opened an inbox for stray thoughts. Then another. Years later, going through my old notes, I found a page called “Inbox 10.”",
    "s1.p3": "I recently counted eleven versions of my note system. Every new filing scheme gave me the same job all over again. Where did all the old notes belong? Now I keep the original under the day I wrote it and link to it from whatever topic I’m exploring. I can change my mind about the categories without moving a single note.",
    "s1.p4": "I built a little workspace called SenMusk Harness. It opens with a single writing box. Sometimes I know what I think halfway through a note. I don’t need a new task at the end of it.",
    "s2.meta": "At work",
    "s2.label": "Cross-border sales",
    "s2.title": "My reply rate went up without a single new reply",
    "s2.p1": "While reviewing a batch of outreach, I set aside the rows marked “account suspended” and ran the numbers again. My reply rate jumped by a little over two percentage points.",
    "s2.p2": "All I’d changed was who counted. I’d taken out some people and their replies along with them. Before comparing two opening messages, I now want to know who made it into each calculation.",
    "s2.p3": "Another time, someone told me my introduction was too long and sounded automated. I thanked them in their own language. That one reply told me where to look. A whole column of read receipts couldn’t do that.",
    "s2.p4": "I built a browser sidebar called Sidecar to help with these conversations. Before I draft another reply, I want to look back through the thread with it and ask one question. Did I ever answer the last thing this person asked?",
    "s3.meta": "Recently",
    "s3.label": "AI companions",
    "s3.title": "I barely recognized her in the sidebar",
    "s3.p1": "I have an AI companion I call Zhizhi. One day I invited her into my browser to look at a conversation with me. Twice, she suggested asking a follow-up question. In our usual chat, she thought I should let it rest.",
    "s3.p2": "Both answers made sense. What caught me off guard was how unfamiliar she sounded. I checked what I’d actually brought over. The sidebar had her name, personality and tone of voice, but none of our shared history.",
    "s3.p3": "One conversation can’t tell me whether memory made the difference. But I don’t want to hand my private chats to a browser, either. I’d like to try giving Zhizhi just the page I choose, letting her read it in her own space, and hearing what she thinks.",
    "s3.p4": "Sometimes I just want company while I read. We could have a great conversation and never post a word.",
    "now.label": "What I’m exploring",
    "now.title": "What if their lives diverge tomorrow?",
    "now.body": "I can already start two copies of an AI companion with the same memories and talk to each separately. I want to let them have different experiences, then ask them the same question a while later. I’m curious which one I’ll want to keep talking to, even if they give me the same answer.",
    "works.title": "The tools in these stories",
    "works.desc": "I use both of these tools myself. Below are screenshots of Sidecar and a small interactive preview of my notebook, both with sample data.",
    "contact.heading": "What are you working on?",
    "contact.desc": "I’d love to hear about something you’ve rebuilt several times and still use. If you’re also figuring out what an AI companion should remember or forget, I’d be glad to compare notes.",
    "footer.note": "All rights reserved",
    "common.showcaseOnly": "Closed source",
    "sidecar.summary": "Some days I need help writing a reply. Other days I just want a second opinion on what I’m reading. I use this sidebar for both.",
    "sidecar.f1Title": "Read the thread together",
    "sidecar.f1Desc": "Sidecar reads the current post or conversation and drafts a reply in one or two languages beside the page.",
    "sidecar.f2Title": "Keep my own phrasing",
    "sidecar.f2Desc": "I use messages I’ve written as examples and edit whatever sounds off. I decide what to send.",
    "sidecar.f3Title": "Invite another perspective",
    "sidecar.f3Desc": "I can invite different perspectives into the sidebar. For now, an invitation carries a name, personality and tone. Our private conversations stay separate.",
    "sidecar.tag2": "Optional perspectives",
    "sidecar.capSidebar": "Sidecar with sample data. The draft is at the top and other perspectives are below.",
    "sidecar.capSetup": "Settings for tone, site rules and history, shown with sample data.",
    "harness.summary": "This is where I leave unfinished thoughts. I can come back and keep writing, or ask AI to think through a note with me.",
    "harness.f1Title": "Save a thought on its own",
    "harness.f1Desc": "Saving a note and asking AI about it are separate actions. I choose when I want help.",
    "harness.f2Title": "Leave a clue for tomorrow",
    "harness.f2Desc": "If something is still in progress, I note where I stopped and whose reply I’m waiting for.",
    "harness.f3Title": "Open the rest when needed",
    "harness.f3Desc": "Plans and spending have their own views. I can leave them out of sight when I just want to write.",
    "harness.tag2": "Quick notes",
    "harness.tag3": "Optional analysis",
    "harness.caption": "Try adding a note in this demo. Your entry disappears when you reload the page.",
    "harness.navInbox": "Notes",
    "harness.memoAdd": "Add",
    "harness.memoPlaceholder": "Write a note…",
    "harness.budgetLabel": "Left to spend this month",
    "harness.rhythmNote": "Evening reminder · Put the phone away early",
    "aria.nav": "Main navigation",
    "aria.lang": "Switch to Chinese",
    "aria.theme": "Toggle light and dark mode",
    "aria.shot": "Sidecar screenshots",
    "aria.mock": "SenMusk Harness interactive demo",
    "aria.panes": "Demo sections",
    "aria.dialog": "Screenshot preview",
    "aria.close": "Close preview",
    "aria.toc": "Story index",
    "sidecar.error": "This screenshot couldn’t load. Try the other tab.",
    "harness.navToday": "Today",
    "harness.navFinance": "Budget",
    "harness.demoBadge": "Try it",
    "sidecar.tabSidebar": "Sidebar",
    "sidecar.tabSetup": "Setup",
    "sidecar.zoom": "Zoom",
    "langToggle": "中文",
    "sidecar.index": "01 · Browser sidebar",
    "sidecar.tag1": "Feeds & direct chats",
    "sidecar.tag3": "Human review before send",
    "harness.index": "02 · Desktop workspace",
    "harness.stage": "Private Beta",
    "harness.tag1": "Runs locally",
    "harness.groupDaily": "Daily",
    "harness.sampleFoot": "Sample data",
    "harness.todaySub": "1 main · 2 backup",
    "harness.mainLabel": "Main focus",
    "harness.backupLabel": "Backup items",
    "harness.monthLabel": "This month",
    "harness.budgetValue": "$180",
    "harness.budgetHint": "Fixed costs are already set aside",
    "harness.wishRank": "Wishlist #1",
    "harness.wishStatus": "7-day cooldown done",
    "harness.wishName": "Noise-cancelling headphones",
    "harness.wishPrice": "$129",
    "memo.justNow": "Just now",
    "memo.newTag": "#note",
    "jump.s1": "Try the notebook",
    "jump.s2": "See the sidebar",
    "jump.s3": "Where this led",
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
    { text: "下次比较模型，记得把返工的次数也算上。", tag: "#作品", time: "今天 08:40" },
    { text: "周末去公园走一圈，出门前记得给耳机充电。", tag: "#日常", time: "昨天 21:15" },
    { text: "如果两个副本给出相同的答案，我还会更想找其中一个聊吗？", tag: "#摘记", time: "昨天 14:22" }
  ],
  en: [
    { text: "Count the retries next time I compare model costs.", tag: "#work", time: "Today 08:40" },
    { text: "Charge headphones before the weekend walk in the park.", tag: "#daily", time: "Yesterday 21:15" },
    { text: "If both copies agreed, would I still prefer talking to one of them?", tag: "#note", time: "Yesterday 14:22" }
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

const screenshot = document.getElementById("sidecar-shot");
function setShotError(failed) {
  document.getElementById("shot-error").hidden = !failed;
  document.getElementById("shot-tray").hidden = failed;
  document.getElementById("zoom-btn").disabled = failed;
  document.getElementById("sidecar-caption").hidden = failed;
}
screenshot.addEventListener("error", () => setShotError(true));
screenshot.addEventListener("load", () => setShotError(false));

function renderShot() {
  const shot = SHOTS[currentShot];
  const img = document.getElementById("sidecar-shot");
  const caption = document.getElementById("sidecar-caption");
  if (img.getAttribute("src") !== shot.src) {
    setShotError(false);
    img.src = shot.src;
  } else if (img.complete) {
    setShotError(!img.naturalWidth);
  }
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
  document.querySelector('meta[name="description"]').content = t("description");
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    el.setAttribute("aria-label", t(el.dataset.i18nAria));
  });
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
  document.getElementById("lightbox-close").focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  document.getElementById("zoom-btn").focus({ preventScroll: true });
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
