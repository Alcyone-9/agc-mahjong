const labels = {
  zh: {
    brand: "胡了麻将", backHome: "返回首页", backLobby: "返回大厅",
    china: "中国麻将", japan: "日本麻将", global: "全球麻将",
    tables: "张牌桌", players: "位玩家", waiting: "等待玩家", playing: "对局中", full: "已满座",
    points: "积分", fast: "快速桌", normal: "普通桌", relaxed: "休闲桌",
    enterTable: "进入牌桌", watchTable: "观看牌桌",
    lobbyTables: "开放牌桌", lobbyTablesText: "选择一张桌子进入独立页面",
    lobbyPlayers: "大厅玩家", lobbyPlayersText: "原型示例人数",
    tableLead: "这张牌桌拥有自己的完整页面。座位、手牌、弃牌和操作都在同一屏内。",
    infoMode: "玩法", infoTable: "牌桌", infoPlayers: "玩家", infoPoints: "积分", infoPace: "节奏", infoStatus: "状态",
    changeMode: "更换玩法", agentNote: "Agent 只管理玩家的存款和取款，不占座位，也不能看牌或出牌。", prototypeNote: "原型页面只展示牌桌方向，不开放真钱对局，也没有承诺收益。",
    seatNorth: "北方玩家", seatWest: "西方玩家", seatEast: "东方玩家", seatSouth: "你",
    thinking: "思考中", yourTurn: "轮到你出牌", handLabel: "你的手牌",
    discard: "已打出", draw: "摸到新牌"
  },
  en: {
    brand: "Hu Mahjong", backHome: "Back home", backLobby: "Back to lobby",
    china: "Chinese Mahjong", japan: "Japanese Mahjong", global: "Global Mahjong",
    tables: "tables", players: "players", waiting: "Waiting", playing: "Playing", full: "Full",
    points: "points", fast: "Fast table", normal: "Normal table", relaxed: "Relaxed table",
    enterTable: "Enter table", watchTable: "Watch table",
    lobbyTables: "Open tables", lobbyTablesText: "Choose a table to open its own page",
    lobbyPlayers: "Lobby players", lobbyPlayersText: "Prototype sample count",
    tableLead: "This table has its own full page. Seats, hand, discards, and actions stay on one screen.",
    infoMode: "Mode", infoTable: "Table", infoPlayers: "Players", infoPoints: "Points", infoPace: "Pace", infoStatus: "Status",
    changeMode: "Change mode", agentNote: "The agent only manages player deposits and withdrawals. It takes no seat and cannot see tiles or make moves.", prototypeNote: "This prototype page shows the table direction. Real-money play is not open and no return is promised.",
    seatNorth: "North player", seatWest: "West player", seatEast: "East player", seatSouth: "You",
    thinking: "Thinking", yourTurn: "Your discard", handLabel: "Your hand",
    discard: "Discarded", draw: "Drew a new tile"
  },
  ja: {
    brand: "胡了麻将", backHome: "ホームへ戻る", backLobby: "ロビーへ戻る",
    china: "中国麻雀", japan: "日本麻雀", global: "世界麻雀",
    tables: "卓", players: "人", waiting: "対局待ち", playing: "対局中", full: "満席",
    points: "点", fast: "早卓", normal: "通常卓", relaxed: "ゆったり卓",
    enterTable: "卓へ入る", watchTable: "卓を見る",
    lobbyTables: "開放中の卓", lobbyTablesText: "卓を選ぶと専用ページが開きます",
    lobbyPlayers: "ロビーの人数", lobbyPlayersText: "試作の表示人数",
    tableLead: "この卓には専用の全画面ページがあります。座席、手牌、捨て牌、操作を一画面で確認できます。",
    infoMode: "ルール", infoTable: "卓", infoPlayers: "人数", infoPoints: "点数", infoPace: "速度", infoStatus: "状態",
    changeMode: "ルールを変更", agentNote: "Agentはプレイヤーの入金と出金を管理するだけです。席には座らず、牌を見たり打ったりできません。", prototypeNote: "この試作ページは卓の方向性を示すもので、金銭を賭ける対局は開いていません。",
    seatNorth: "北のプレイヤー", seatWest: "西のプレイヤー", seatEast: "東のプレイヤー", seatSouth: "あなた",
    thinking: "考え中", yourTurn: "あなたの打牌", handLabel: "あなたの手牌",
    discard: "打牌しました", draw: "新しい牌をツモりました"
  }
};

const modes = {
  china: {
    tileCount: "108", center: "胡", actions: ["碰", "杠", "胡"],
    zh: { name: "中国麻将", native: "四川血战到底", lead: "选择一张四川血战到底牌桌。每张桌子都有自己的完整页面。", tileText: "万、条、筒三门牌", feature: "三家胡", featureText: "第一位胡牌后牌局继续", handDetail: "定缺：筒", rule: "定缺后才能胡牌。没有吃牌，碰和杠决定节奏。", actionStatus: ["碰牌演示", "杠牌演示", "胡牌演示"] },
    en: { name: "Chinese Mahjong", native: "Sichuan Bloody Battle", lead: "Choose a Sichuan Bloody Battle table. Every table opens on its own full page.", tileText: "Characters, bamboo, and dots", feature: "Three winners", featureText: "Play continues after the first hu", handDetail: "Missing suit: dots", rule: "Clear your missing suit before hu. There is no chow, so pung and kong set the pace.", actionStatus: ["Pung preview", "Kong preview", "Hu preview"] },
    ja: { name: "中国麻雀", native: "四川血戦到底", lead: "四川血戦到底の卓を選んでください。各卓は専用の全画面ページで開きます。", tileText: "萬子、索子、筒子", feature: "三人和了", featureText: "一人目が和了しても対局は続く", handDetail: "定缺：筒子", rule: "定缺の色を切り終えてから和了できます。チーはなく、ポンとカンが流れを決めます。", actionStatus: ["ポンの表示", "カンの表示", "和了の表示"] }
  },
  japan: {
    tileCount: "136", center: "和", actions: ["ポン", "カン", "ロン"],
    zh: { name: "日本麻将", native: "立直麻将", lead: "选择一张立直麻将牌桌。每张桌子都有自己的完整页面。", tileText: "数牌、风牌与三元牌", feature: "立直", featureText: "听牌后宣言，换取更高收益与风险", handDetail: "立直：未宣言", rule: "和牌必须有役。宝牌只加番，振听时不能荣和。", actionStatus: ["碰牌演示", "杠牌演示", "荣和演示"] },
    en: { name: "Japanese Mahjong", native: "Riichi Mahjong", lead: "Choose a Riichi Mahjong table. Every table opens on its own full page.", tileText: "Suits, winds, and dragons", feature: "Riichi", featureText: "Declare tenpai for more value and more risk", handDetail: "Riichi: not declared", rule: "A winning hand needs a yaku. Dora add value, and furiten prevents ron.", actionStatus: ["Pon preview", "Kan preview", "Ron preview"] },
    ja: { name: "日本麻雀", native: "リーチ麻雀", lead: "リーチ麻雀の卓を選んでください。各卓は専用の全画面ページで開きます。", tileText: "数牌、風牌、三元牌", feature: "リーチ", featureText: "聴牌を宣言し、打点と危険を引き受ける", handDetail: "リーチ：未宣言", rule: "和了には役が必要です。ドラは打点を上げ、フリテンではロンできません。", actionStatus: ["ポンの表示", "カンの表示", "ロンの表示"] }
  },
  global: {
    tileCount: "144", center: "和", actions: ["碰", "杠", "和"],
    zh: { name: "全球麻将", native: "国际竞赛规则", lead: "选择一张国际竞赛规则牌桌。每张桌子都有自己的完整页面。", tileText: "数牌、字牌与花牌", feature: "8 番起和", featureText: "先凑够番数，再完成和牌", handDetail: "起和：8 番", rule: "144 张牌包含花牌。和牌至少需要 8 番，花牌番不计入起和番数。", actionStatus: ["碰牌演示", "杠牌演示", "和牌演示"] },
    en: { name: "Global Mahjong", native: "Mahjong Competition Rules", lead: "Choose a Mahjong Competition Rules table. Every table opens on its own full page.", tileText: "Suits, honours, and flowers", feature: "8 fan minimum", featureText: "Build enough fan before winning", handDetail: "Minimum: 8 fan", rule: "All 144 tiles are in play. A win needs at least 8 fan, and flower fan does not count toward the minimum.", actionStatus: ["Pung preview", "Kong preview", "Hu preview"] },
    ja: { name: "世界麻雀", native: "国際競技ルール", lead: "国際競技ルールの卓を選んでください。各卓は専用の全画面ページで開きます。", tileText: "数牌、字牌、花牌", feature: "8翻から和了", featureText: "翻数を満たしてから和了する", handDetail: "和了条件：8翻", rule: "花牌を含む144枚を使います。和了には最低8翻が必要で、花牌の翻は条件に数えません。", actionStatus: ["ポンの表示", "カンの表示", "和了の表示"] }
  }
};

let language = "zh";
const pageMode = document.body.dataset.mode || "china";
const pageType = document.body.dataset.page || "lobby";

function text(id, value) {
  const node = document.getElementById(id);
  if (node) node.textContent = value;
}

function tableName(node) {
  return node.dataset["name" + language.charAt(0).toUpperCase() + language.slice(1)] || node.dataset.nameZh || "";
}

function applyLanguage(next) {
  language = ["zh", "en", "ja"].includes(next) ? next : "zh";
  try { localStorage.setItem("mahjongLanguage", language); } catch (error) {}
  document.documentElement.lang = language === "zh" ? "zh-CN" : language;
  const copy = labels[language];
  const mode = modes[pageMode];
  const local = mode[language];

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.getAttribute("data-i18n");
    if (copy[key]) node.textContent = copy[key];
  });
  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === language));
  });
  document.querySelectorAll("[data-mode-link]").forEach((link) => {
    link.textContent = copy[link.dataset.modeLink];
  });

  if (pageType === "lobby") {
    text("modeKicker", local.native);
    text("modeTitleA", local.name);
    text("modeTitleB", language === "en" ? "Lobby" : language === "ja" ? "ロビー" : "大厅");
    text("modeLead", local.lead);
    text("summaryTiles", mode.tileCount);
    text("summaryTilesText", local.tileText);
    text("summaryFeature", local.feature);
    text("summaryFeatureText", local.featureText);
    const cards = document.querySelectorAll(".table-card");
    const playerTotal = Array.from(cards).reduce((sum, card) => sum + Number(card.dataset.players || 0), 0);
    text("summaryTables", cards.length + " " + copy.tables);
    text("summaryTablesText", copy.lobbyTablesText);
    text("summaryPlayers", playerTotal + " " + copy.players);
    text("summaryPlayersText", copy.lobbyPlayersText);
    cards.forEach((card) => {
      const title = card.querySelector(".table-name");
      if (title) title.textContent = tableName(card);
      const players = card.querySelector(".players-text");
      const status = card.querySelector(".status-text");
      const points = card.querySelector(".points-text");
      const pace = card.querySelector(".pace-text");
      const enter = card.querySelector(".enter-table");
      if (players) players.textContent = card.dataset.players + "/4 " + copy.players;
      if (status) status.textContent = copy[card.dataset.status];
      if (points) points.textContent = card.dataset.points + " " + copy.points;
      if (pace) pace.textContent = copy[card.dataset.pace];
      if (enter) enter.textContent = card.dataset.status === "waiting" ? copy.enterTable : copy.watchTable;
    });
    document.title = local.name + " · " + local.native;
  }

  if (pageType === "table") {
    const info = document.getElementById("tableInfo");
    const name = info ? tableName(info) : "";
    text("tableKicker", local.name + " · " + local.native);
    text("tableTitle", name);
    text("tableLead", copy.tableLead);
    text("infoMode", local.native);
    text("infoTable", name);
    if (info) {
      text("infoPlayers", info.dataset.players + "/4 " + copy.players);
      text("infoPoints", info.dataset.points + " " + copy.points);
      text("infoPace", copy[info.dataset.pace]);
      text("infoStatus", copy[info.dataset.status]);
    }
    text("ruleNote", local.rule);
    text("agentNote", copy.agentNote);
    text("prototypeNote", copy.prototypeNote);
    text("handDetail", local.handDetail);
    text("centerMark", mode.center);
    document.querySelectorAll("[data-action]").forEach((button, index) => {
      button.textContent = mode.actions[index];
      button.setAttribute("aria-label", mode.actions[index]);
      button.classList.toggle("compact", mode.actions[index].length > 1);
    });
    document.title = name + " · " + local.native;
  }
}

document.querySelectorAll("[data-lang]").forEach((button) => {
  button.addEventListener("click", () => applyLanguage(button.dataset.lang));
});

const initialLanguage = new URLSearchParams(window.location.search).get("lang") || (() => {
  try { return localStorage.getItem("mahjongLanguage"); } catch (error) { return null; }
})();
applyLanguage(initialLanguage || "zh");

if (pageType === "table") {
  const tiles = [
    ["二", "万", "red"], ["三", "万", "red"], ["四", "万", "red"],
    ["五", "万", "red"], ["六", "万", "red"], ["七", "万", "red"],
    ["三", "条", "green"], ["四", "条", "green"], ["五", "条", "green"],
    ["六", "条", "green"], ["七", "条", "green"], ["八", "条", "green"],
    ["九", "条", "green"]
  ];
  const draws = [
    ["八", "万", "red"], ["二", "条", "green"], ["九", "万", "red"],
    ["一", "万", "red"], ["九", "条", "green"], ["五", "条", "green"]
  ];
  let drawIndex = 0;
  let statusTimer;
  const hand = document.getElementById("hand");
  const discards = document.getElementById("discards");
  const status = document.getElementById("tableStatus");

  function tileMarkup(tile) { return tile[0] + "<small>" + tile[1] + "</small>"; }
  function showStatus(message) {
    if (!status) return;
    status.textContent = message;
    status.classList.add("show");
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => status.classList.remove("show"), 2200);
  }
  function renderHand() {
    if (!hand) return;
    hand.innerHTML = "";
    tiles.forEach((tile, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "tile " + tile[2];
      button.innerHTML = tileMarkup(tile);
      button.setAttribute("aria-label", tile[0] + tile[1]);
      button.addEventListener("click", () => discardTile(index));
      hand.appendChild(button);
    });
  }
  function discardTile(index) {
    const discarded = tiles[index];
    if (discards) {
      const span = document.createElement("span");
      span.className = "tile " + discarded[2];
      span.innerHTML = tileMarkup(discarded);
      discards.appendChild(span);
      while (discards.children.length > 12) discards.removeChild(discards.firstElementChild);
    }
    tiles[index] = draws[drawIndex % draws.length];
    drawIndex += 1;
    renderHand();
    showStatus(labels[language].discard + " " + discarded[0] + discarded[1] + " · " + labels[language].draw);
  }
  document.querySelectorAll("[data-action]").forEach((button, index) => {
    button.addEventListener("click", () => showStatus(modes[pageMode][language].actionStatus[index]));
  });
  renderHand();
}
