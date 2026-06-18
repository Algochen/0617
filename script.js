const littleMan = document.querySelector("#littleMan");
const manSign = document.querySelector("#manSign");
const punishText = document.querySelector("#punishText");
const punishButtons = document.querySelectorAll(".punish-buttons button");
const agencyButtons = document.querySelectorAll(".agency-choice-list button");
const agencyText = document.querySelector("#agencyText");
const agencyStatus = document.querySelector("#agencyStatus");
const agencyTitle = document.querySelector("#agencyTitle");
const agencyConfirmList = document.querySelector("#agencyConfirmList");
const agencyResult = document.querySelector(".agency-result");
const trainBtn = document.querySelector("#trainBtn");
const trainerNote = document.querySelector("#trainerNote");
const rightName = document.querySelector("#rightName");
const forgiveBar = document.querySelector("#forgiveBar");
const forgiveText = document.querySelector("#forgiveText");
const wishBtn = document.querySelector("#wishBtn");
const wishStars = document.querySelector("#wishStars");
const wishLine = document.querySelector("#wishLine");
const wishBottle = document.querySelector("#wishBottle");
const bottleBase = document.querySelector(".bottle-base");
const promiseItems = Array.from(document.querySelectorAll(".promise-list p"));
const hiddenPromise = document.querySelector("#hiddenPromise");
const canvas = document.querySelector("#starfield");
const ctx = canvas?.getContext("2d");
const repairBtn = document.querySelector("#repairBtn");
const repairPercent = document.querySelector("#repairPercent");
const repairMessage = document.querySelector("#repairMessage");
const repairScene = document.querySelector("#repairScene");
const repairNodes = Array.from(document.querySelectorAll(".repair-node"));
const repairOrb = document.querySelector("#repairOrb");
const repairCore = document.querySelector("#repairCore");
const repairStageTitle = document.querySelector("#repairStageTitle");
const repairStageDetail = document.querySelector("#repairStageDetail");
const statConfirm = document.querySelector("#statConfirm");
const statMouth = document.querySelector("#statMouth");
const statPriority = document.querySelector("#statPriority");
const statSignal = document.querySelector("#statSignal");
const statConsistency = document.querySelector("#statConsistency");
const statusBadge = document.querySelector("#statusBadge");
const promiseTag = document.querySelector("#promiseTag");
const promiseTitle = document.querySelector("#promiseTitle");
const promiseText = document.querySelector("#promiseText");
const redoBtn = document.querySelector("#redoBtn");
const redoStage = document.querySelector("#redoStage");
const redoLine = document.querySelector("#redoLine");

let audioContext;

function getAudioContext() {
  audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
  return audioContext;
}

function playTone({ frequency = 240, duration = 0.12, type = "sine", gain = 0.045 } = {}) {
  try {
    const audio = getAudioContext();
    const oscillator = audio.createOscillator();
    const volume = audio.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, audio.currentTime);
    volume.gain.setValueAtTime(gain, audio.currentTime);
    volume.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + duration);
    oscillator.connect(volume);
    volume.connect(audio.destination);
    oscillator.start();
    oscillator.stop(audio.currentTime + duration);
  } catch {
    // Audio is a bonus; keep the page fully usable if the browser blocks it.
  }
}

function playPunishSound(action) {
  const soundMap = {
    kneel: { frequency: 150, duration: 0.14, type: "square", gain: 0.035 },
    sign: { frequency: 420, duration: 0.12, type: "triangle", gain: 0.04 },
    call: { frequency: 540, duration: 0.1, type: "sine", gain: 0.04 },
    flower: { frequency: 660, duration: 0.16, type: "sine", gain: 0.035 },
    zipper: { frequency: 210, duration: 0.18, type: "sawtooth", gain: 0.028 },
    confess: { frequency: 190, duration: 0.16, type: "triangle", gain: 0.036 },
    quiz: { frequency: 520, duration: 0.11, type: "square", gain: 0.032 },
    pin: { frequency: 760, duration: 0.14, type: "sine", gain: 0.038 },
  };
  playTone(soundMap[action] || {});
}

const punishCopy = {
  kneel: {
    className: "kneel",
    sign: "我错了，老婆",
    status: "低头复盘中",
    text: "已执行：键盘静坐复盘。重点不是疼不疼，是记住在人多的时候，也要第一时间把老婆放回最亲的位置。",
  },
  sign: {
    className: "signing",
    sign: "老婆才是本能",
    status: "公开认定中",
    text: "已执行：举牌公开认错。今晚的核心知识点：你要的不是标准答案，是我在细节里给出的偏爱和确定。",
  },
  call: {
    className: "calling",
    sign: "老婆老婆老婆",
    status: "本能训练中",
    text: "已执行：称呼肌肉记忆训练。玲是名字，晓玲是名字，老婆才是我应该不用思考就说出口的认定。",
  },
  flower: {
    className: "flower",
    sign: "献花致歉",
    status: "玫瑰投递中",
    text: "已执行：献花致歉。花可以是虚拟的，但认错、偏爱和以后记得，都必须是真的。",
  },
  zipper: {
    className: "zippering",
    sign: "暂停失当回应",
    status: "旧回应暂停中",
    text: "已执行：暂停失当回应。先停住那句把你叫远的话，再重新给出更认真、更亲密的确认。",
  },
  confess: {
    className: "confess",
    sign: "我检讨：回应失当",
    status: "三秒检讨中",
    text: "已执行：当场自我检讨。错误不是你的名字不好听，而是我没有在你提醒我的那一秒，把确认递回给你。",
  },
  quiz: {
    className: "quizzing",
    sign: "正确答案：老婆",
    status: "选择题作答中",
    text: "已执行：老婆优先选择题。题目：她提醒“你叫我什么”时，第一反应选什么？答案只有一个：老婆。",
  },
  pin: {
    className: "pin",
    sign: "老婆置顶成功",
    status: "亲密称呼置顶",
    text: "已执行：亲密称呼置顶。从现在开始，“老婆”不放在备选项里，放在第一反应里。",
  },
};

const promises = [
  {
    tag: "称呼承诺",
    title: "下次先叫老婆",
    text: "不管是在游戏语音、朋友面前，还是只有我们两个人的时候，我都先把你放回最亲密的位置。",
    line: "第一颗星，放进“下次先叫老婆”：称呼不是顺口，是我给你的确定感。",
  },
  {
    tag: "情绪承诺",
    title: "先接住你的委屈",
    text: "你提醒我的时候，我不先辩解，也不装没听懂。我先停下来，看见你为什么不开心。",
    line: "第二颗星，放进“先接住委屈”：你递过来的情绪，我不能再错过。",
  },
  {
    tag: "公开承诺",
    title: "人前人后都认定你",
    text: "别人都在的时候，我也要自然、坚定地把你放在老婆的位置，不让你突然觉得自己被叫远。",
    line: "第三颗星，放进“人前也认定”：偏爱不应该只在没人看见的时候成立。",
  },
  {
    tag: "沟通承诺",
    title: "少讲道理，多靠近你",
    text: "当你不开心时，我先把语气放软，先给安全感，再一起把事情说清楚。",
    line: "第四颗星，放进“少讲道理，多靠近”：我先抱住情绪，再处理问题。",
  },
  {
    tag: "行动承诺",
    title: "把偏爱落到小事里",
    text: "以后我会在称呼、报备、语气、电话、游戏这些细节里让你知道，你不是普通选项，你是我的选择。",
    line: "第五颗星，放进“行动兑现偏爱”：不只会写网页，也要真的做到。",
  },
  {
    tag: "长期承诺",
    title: "把这件事记成习惯",
    text: "不是今晚哄好了就过去，而是把这次复盘留下来，变成以后更懂你的证据。",
    line: "星愿瓶继续发光：里面装的不是漂亮话，是陈致行以后要反复做到的小事。",
  },
];

let trainCount = 0;
let forgive = 0;
let wishCount = 0;
let repairStep = 0;
const repairTotalSteps = 4;

function addForgive(amount) {
  forgive = Math.min(100, forgive + amount);
  forgiveBar.style.width = `${forgive}%`;
  if (forgive < 35) {
    forgiveText.textContent = `当前进度 ${forgive}%：回应问题正在被认真复盘。`;
  } else if (forgive < 70) {
    forgiveText.textContent = `当前进度 ${forgive}%：已经明确，称呼背后是亲密确认。`;
  } else if (forgive < 100) {
    forgiveText.textContent = `当前进度 ${forgive}%：正在把这次复盘落实成以后要做到的细节。`;
  } else {
    forgiveText.textContent = "当前进度 100%：本次回应修正已完成，后续要用行动继续验证。";
  }
}

punishButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const config = punishCopy[button.dataset.action];
    littleMan.className = `little-man ${config.className}`;
    manSign.textContent = config.sign;
    statusBadge.textContent = config.status;
    punishText.textContent = config.text;
    littleMan.classList.remove("hit");
    window.setTimeout(() => littleMan.classList.add("hit"), 20);
    playPunishSound(button.dataset.action);
    addForgive(9);
  });
});

const agencyCopy = {
  wait: {
    title: "暂缓回应",
    text: "已记录：先暂停推进。陈致行会保持在线和在场，不催促、不追加解释，等你愿意再继续。",
    steps: ["不连续追问，不制造压力", "保留沟通位置，不擅自结束", "等你愿意开口时，再认真回应"],
  },
  talk: {
    title: "认真沟通",
    text: "已记录：进入认真沟通。重点不是争论对错，而是把你的感受、我的责任和之后的做法说清楚。",
    steps: ["先承认没有及时给出确认", "再复述我理解到的委屈", "最后明确以后如何避免"],
  },
  call: {
    title: "电话沟通",
    text: "已记录：如果你愿意通话，我会把语气放稳，先听你说完，再认真回应。",
    steps: ["先道歉，不抢话", "听完你的感受后再解释", "通话结束前确认下一步"],
  },
  punish: {
    title: "继续复盘",
    text: "已记录：继续复盘。目的不是表演认错，而是把同样的问题真正记住。",
    steps: ["复盘称呼为什么重要", "复盘我错过了哪一次提醒", "复盘以后当场如何回应"],
  },
};

agencyButtons.forEach((button) => {
  button.addEventListener("click", () => {
    agencyButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const record = agencyCopy[button.dataset.choice];
    agencyStatus.textContent = "已记录你的选择";
    agencyTitle.textContent = record.title;
    agencyText.textContent = record.text;
    agencyConfirmList.innerHTML = record.steps
      .map((step, index) => `<p><span>${String(index + 1).padStart(2, "0")}</span>${step}</p>`)
      .join("");
    agencyResult.classList.add("recorded");
    playTone({ frequency: 620, duration: 0.13, type: "triangle", gain: 0.035 });
  });
});

trainBtn?.addEventListener("click", () => {
  trainCount += 1;
  rightName.classList.remove("pulse");
  window.setTimeout(() => rightName.classList.add("pulse"), 20);

  const notes = [
    "第 1 次练习：老婆，不是晓玲。",
    "第 2 次练习：老婆，是我心里最亲的位置。",
    "第 3 次练习：老婆，人前人后都要自然认定。",
    "第 4 次练习：老婆，我下次一定先接住你的委屈。",
    "第 5 次练习：老婆，我记住了，称呼不是小事，是安全感。",
  ];

  trainerNote.textContent =
    notes[Math.min(trainCount, notes.length) - 1] ||
    `第 ${trainCount} 次练习：老婆，余生都要反复记得。`;
  littleMan.className = "little-man calling";
  manSign.textContent = "老婆才是本能";
  statusBadge.textContent = "称呼训练中";
  addForgive(6);
});

wishBtn?.addEventListener("click", () => {
  wishCount += 1;
  const cappedCount = Math.min(wishCount, promises.length);
  const promise = promises[cappedCount - 1];
  const star = document.createElement("span");
  star.className = "bottle-star";
  star.textContent = "✦";
  star.style.left = `${18 + Math.random() * 64}%`;
  star.style.top = `${18 + Math.random() * 62}%`;
  star.style.fontSize = `${1 + Math.random() * 1.2}rem`;
  wishStars.appendChild(star);
  wishLine.textContent = promise.line;
  promiseTag.textContent = promise.tag;
  promiseTitle.textContent = promise.title;
  promiseText.textContent = promise.text;
  bottleBase.textContent = `${Math.min(cappedCount, 5)} / 5`;
  wishBottle.classList.add("filling");
  wishBottle.classList.toggle("complete", cappedCount >= 5);
  promiseItems.forEach((item, index) => {
    item.classList.toggle("lit", index < Math.min(cappedCount, 5));
  });
  if (cappedCount >= 5) {
    hiddenPromise.classList.add("show");
    wishBtn.textContent = "继续放入一颗承诺星";
  }
  addForgive(7);
});

redoBtn?.addEventListener("click", () => {
  redoStage.classList.add("done");
  redoLine.textContent = "如果那一秒重新来过，我会先停下来认真叫你：老婆，刚刚是我回应慢了。你当然是老婆。";
  addForgive(8);
});

repairBtn?.addEventListener("click", () => {
  repairStep = Math.min(repairStep + 1, repairTotalSteps);
  const visualStage = repairStep - 1;
  repairScene.classList.add("running");
  repairScene.classList.toggle("complete", repairStep === repairTotalSteps);
  repairNodes.forEach((node, index) => {
    node.classList.toggle("active", index === visualStage);
    node.classList.toggle("done", index < visualStage || repairStep === repairTotalSteps);
  });
  repairOrb.style.left = `${12 + visualStage * 25.3}%`;
  const percent = Math.round((repairStep / repairTotalSteps) * 100);
  repairPercent.textContent = `${percent}%`;
  const stageTitles = [
    "接收偏航回应",
    "识别提醒信号",
    "校准亲密位置",
    "输出确认回应",
  ];
  const stageDetails = [
    "记录那一句把你叫远的回应，不回避，也不把它说成小事。",
    "识别你那句“你叫我什么”背后的提醒和委屈。",
    "把回应从普通称呼校准回亲密确认：人前人后，老婆优先。",
    "修正完成：应该第一时间说，老婆，刚刚是我回应慢了。",
  ];
  const messages = [
    "已接收：错误回应进入校准核心",
    "已识别：这不是普通提问，是亲密确认提醒",
    "校准中：把称呼从距离感拉回老婆的位置",
    "已完成：回应已修正为更坚定的确认",
  ];
  repairMessage.textContent = messages[repairStep - 1] || "已完成：回应已修正";
  repairCore.textContent =
    repairStep === repairTotalSteps ? "校准完成" : repairStep < 2 ? "接收中" : repairStep < 3 ? "识别中" : "校准中";
  repairStageTitle.textContent = stageTitles[repairStep - 1] || "修复完成";
  repairStageDetail.textContent = stageDetails[repairStep - 1] || "正确回应已经写进本能。";
  littleMan.className =
    repairStep < 2
      ? "little-man zippering"
      : repairStep < 3
        ? "little-man quizzing"
        : repairStep < 4
          ? "little-man pin"
          : "little-man signing";
  manSign.textContent =
    repairStep < 2
      ? "先停下再回应"
      : repairStep < 3
        ? "正确答案：老婆"
        : repairStep < 4
          ? "老婆置顶成功"
          : "老婆，刚刚是我回应慢了";
  statusBadge.textContent =
    repairStep < 2
      ? "暂停旧回应"
      : repairStep < 3
        ? "识别提醒中"
        : repairStep < 4
          ? "亲密置顶中"
          : "修正完成";
  if (repairStep >= 1) statMouth.textContent = "处理中";
  if (repairStep >= 2) statSignal.textContent = "已识别";
  if (repairStep >= 3) {
    statConfirm.textContent = "已修正";
    statPriority.textContent = "已置顶";
  }
  if (repairStep >= 4) {
    statMouth.textContent = "已处理";
    statConsistency.textContent = "已校验";
  }
  addForgive(6);
});

function setupStars() {
  if (!canvas || !ctx) return;
  const stars = [];
  const dust = [];

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars.length = 0;
    const count = Math.min(180, Math.floor((window.innerWidth * window.innerHeight) / 9000));
    for (let i = 0; i < count; i += 1) {
      stars.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 1.6 + 0.3,
        a: Math.random() * 0.7 + 0.2,
        vx: Math.random() * 0.08 + 0.02,
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    stars.forEach((star) => {
      star.x += star.vx;
      if (star.x > window.innerWidth + 5) star.x = -5;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(245, 213, 141, ${star.a})`;
      ctx.shadowColor = "rgba(201, 162, 83, 0.75)";
      ctx.shadowBlur = 8;
      ctx.fill();
    });
    ctx.shadowBlur = 0;
    for (let i = dust.length - 1; i >= 0; i -= 1) {
      const item = dust[i];
      item.life -= 1;
      item.y -= 0.35;
      item.x += item.vx;
      ctx.beginPath();
      ctx.arc(item.x, item.y, item.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(245, 213, 141, ${item.life / 28})`;
      ctx.fill();
      if (item.life <= 0) dust.splice(i, 1);
    }
    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", (event) => {
    if (Math.random() > 0.35) return;
    dust.push({
      x: event.clientX,
      y: event.clientY,
      r: Math.random() * 2 + 0.8,
      vx: Math.random() * 1 - 0.5,
      life: 28,
    });
  });
  resize();
  draw();
}

setupStars();

const revealItems = document.querySelectorAll(
  ".private-gate, .section-heading, .dossier-file, .understanding-card, .repair-console, .punish-layout, .forgive-card, .name-trainer, .agency-board, .wish-layout, .redo-card, .letter-shell p, .final-card",
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);

revealItems.forEach((item) => {
  item.classList.add("reveal");
  observer.observe(item);
});
