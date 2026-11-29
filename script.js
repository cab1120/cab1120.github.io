const projects = [
  {
    id: "ai-pet",
    title: "AI 桌宠助手",
    visualTitle: "AI PET",
    period: "2026.05 — 至今",
    role: "个人独立项目",
    stack: "Unity / C# / SQLite / Win32 / LLM",
    accent: "#66e3ff",
    description: "面向 Windows 的桌面 AI 客户端，融合原生窗口交互、角色化对话、本地数据与桌面上下文感知。",
    points: ["透明窗口、点击穿透、多显示器与 DPI 适配", "长期记忆、情绪关系与主动交互", "C# / C++ Native Plugin 分层重构"],
    image: "./pic/AIPet.png",
    video: "https://www.bilibili.com/video/BV13vb765Es6",
    download: "https://github.com/cab1120/AIDesktopPetty/releases/download/v1.0.0/v1.0.0.zip"
  },
  {
    id: "yuna",
    title: "Y.U.N.A",
    visualTitle: "Y.U.N.A",
    period: "2025.10",
    role: "聚光灯游戏开发大赛",
    stack: "Unity / XNode / Gameplay",
    accent: "#ff4fc8",
    description: "赛博故障艺术风格的回合制策略战棋游戏，负责剧情、UI、技能属性、网格地图及整体客户端流程。",
    points: ["基于 XNode 的可视化剧情编辑器", "数据驱动的技能与角色属性体系", "战斗、剧情与关卡流程衔接"],
    image: "./pic/YUNA.png",
    video: "https://www.bilibili.com/video/BV1Dvb76VE4L",
    download: "https://github.com/ETN-xun/spotlight/releases/download/v1.3/Y.U.N.A1.3.zip"
  },
  {
    id: "illusion",
    title: "ILLUSION",
    visualTitle: "ILLUSION",
    period: "2025.09",
    role: "国家级一等奖 · 独立项目",
    stack: "Unity / C# / URP",
    accent: "#a58cff",
    description: "以视觉错觉为核心机制的独立 3D 解谜游戏，独立完成程序、美术、关卡设计与最终交付。",
    points: ["基于透视原理的视距变换机制", "完整关卡逻辑与交互物体系统", "URP 与 ShaderGraph 视觉表现"],
    image: "./pic/Illusion.jpg",
    video: "https://www.bilibili.com/video/BV1UXYt6jE1c",
    download: "https://github.com/cab1120/GameLearn/releases/download/v1.0.0/Illusion.zip"
  },
  {
    id: "word-fu",
    title: "嘴上功夫",
    visualTitle: "WORD FU",
    period: "GAME JAM",
    role: "限时团队项目",
    stack: "Unity / UGUI / Collaboration",
    accent: "#ffb454",
    description: "在 Game Jam 限时协作环境中完成客户端功能实现、美术资源接入与 Unity 工程联调。",
    points: ["UI 界面与交互实现", "聊天窗口 ScrollView 体验", "团队协作与限时交付"],
    image: "./pic/Bubble.png",
    video: "https://www.bilibili.com/video/BV1twN6eaEht/",
    download: "https://pan.baidu.com/s/1sbAfyDYu5nvTkL1Lq5EVXg?pwd=kdqv"
  },
  {
    id: "dream-maze",
    title: "诡梦迷宫",
    visualTitle: "DREAM MAZE",
    period: "GAME JAM",
    role: "限时团队项目",
    stack: "Unity / UI / Integration",
    accent: "#7df57b",
    description: "围绕迷宫主题完成的 Game Jam 项目，聚焦界面、交互、美术资源接入与工程整合。",
    points: ["客户端 UI 功能", "美术资源接入", "Unity 工程联调与交付"],
    image: "./pic/Maze.png",
    video: "https://www.bilibili.com/video/BV1Dvb76VE6o",
    download: "https://github.com/ETN-xun/spotlight/releases/download/v1.3/Y.U.N.A1.3.zip"
  }
];

const list = document.querySelector("#project-list");
const dialog = document.querySelector("#media-dialog");
const videoStage = document.querySelector("#video-stage");
const dialogTitle = document.querySelector("#dialog-title");
const dialogNote = document.querySelector("#dialog-note");

const action = (label, url, className = "") => url
  ? `<a class="button ${className}" href="${url}" target="_blank" rel="noopener">${label}</a>`
  : `<span class="button ${className}" aria-disabled="true" title="资源待补充">${label} · 待补充</span>`;

list.innerHTML = projects.map((project, index) => `
  <article class="project" style="--accent:${project.accent}">
    <span class="project-no">${String(index + 1).padStart(2, "0")}</span>
    <div class="project-visual" role="button" tabindex="0" data-project="${project.id}" aria-label="播放 ${project.title} 演示视频">
      ${project.image ? `<img src="${project.image}" alt="${project.title} 项目截图" />` : ""}
      <div class="visual-label"><strong>${project.visualTitle}</strong><span class="play" aria-hidden="true">▶</span></div>
    </div>
    <div class="project-copy">
      <div class="project-meta"><span>${project.period}</span><span>/</span><span>${project.role}</span></div>
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <ul class="project-points">${project.points.map(point => `<li>${point}</li>`).join("")}</ul>
      <div class="project-actions">
        <button class="button demo-button" type="button" data-project="${project.id}">播放演示</button>
        ${action("下载 Windows 版", project.download)}
      </div>
    </div>
  </article>
`).join("");

function openDemo(id) {
  const project = projects.find(item => item.id === id);
  if (!project) return;
  dialogTitle.textContent = project.title;
  dialogNote.textContent = project.video ? "演示视频正在播放。" : "演示视频地址暂未添加。填写 script.js 中该项目的 video 字段后，此处将自动显示播放器。";
  videoStage.innerHTML = project.video
    ? `<iframe src="${project.video}" title="${project.title} 演示视频" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`
    : `<p>VIDEO SOURCE<br />COMING SOON</p>`;
  dialog.showModal();
}

document.addEventListener("click", event => {
  const trigger = event.target.closest("[data-project]");
  if (trigger) openDemo(trigger.dataset.project);
});

document.addEventListener("keydown", event => {
  const trigger = event.target.closest?.(".project-visual[data-project]");
  if (trigger && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    openDemo(trigger.dataset.project);
  }
});

document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener("close", () => { videoStage.innerHTML = ""; });
document.querySelector("#year").textContent = new Date().getFullYear();
