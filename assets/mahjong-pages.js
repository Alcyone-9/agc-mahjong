const labels = {
  zh: {
    brand: "AGC麻将", backHome: "返回首页", backLobby: "返回大厅",
    china: "中国麻将", japan: "日本麻将", global: "全球麻将",
    tables: "张牌桌", players: "位玩家", waiting: "等待玩家", playing: "对局中", full: "已满座",
    points: "积分", fast: "快速桌", normal: "普通桌", relaxed: "休闲桌",
    stakeTitle: "选择最低下注", depositRule: "最低余额 100,000 AGC，无最高上限。", depositRuleText: "玩家余额就是玩家用于对局下注的余额。",
    balanceLabel: "玩家余额", balanceHelp: "余额必须达到牌桌最低下注，才能入座。", modeStepTitle: "选择玩法",
    chooseStakeFirst: "可以先自由观看。入座前再选择最低下注。", selectedStake: "已选择最低下注", minimumBet: "最低下注",
    balanceTooLow: "玩家余额低于最低余额 100,000 AGC。", insufficientBalance: "余额不足，不能入座这个最低下注的牌桌。",
    eligibleToSit: "余额足够，可以入座。", cannotSit: "可以继续观看。入座需要余额达到所选最低下注。",
    chooseStakeToSit: "正在观看。入座前请选择最低下注并余额。", infoStake: "最低下注", infoBalance: "玩家余额",
    enterTable: "进入牌桌", watchTable: "观看牌桌",
    lobbyTables: "开放牌桌", lobbyTablesText: "选择一张桌子进入独立页面",
    lobbyPlayers: "大厅玩家", lobbyPlayersText: "原型示例人数",
    tableLead: "这张牌桌拥有自己的完整页面。座位、手牌、弃牌和操作都在同一屏内。",
    infoMode: "玩法", infoTable: "牌桌", infoPlayers: "玩家", infoPoints: "积分", infoPace: "节奏", infoStatus: "状态",
    changeMode: "更换玩法", agentNote: "Agent 只管理玩家的余额和余额。最低余额 100,000 AGC，无最高上限。Agent 不占座位，也不能看牌或出牌。", prototypeNote: "余额与下注规则已经确定。正式余额接口尚未开放，也没有承诺收益。",
    seatNorth: "北方玩家", seatWest: "西方玩家", seatEast: "东方玩家", seatSouth: "你",
    thinking: "思考中", yourTurn: "轮到你出牌", handLabel: "你的手牌",
    discard: "已打出", draw: "摸到新牌",
    sitPlay: "入座（开始）", stand: "站起", balance: "余额", history: "历史记录", depositWithdraw: "玩家余额",
    seated: "已入座", standing: "站立观看", seatStatus: "座位状态", nowSeated: "已入座，可以开始对局。", nowStanding: "已站起，正在观看牌桌。",
    historyEntered: "进入牌桌", historySat: "入座", historyStood: "站起", historyDeposit: "余额", historyWithdraw: "余额",
    cashierHelp: "Agent 只识别玩家钱包。最低余额 100,000 AGC，无最高上限。", amount: "金额", deposit: "余额", withdraw: "余额",
    depositTooLow: "余额金额至少为 100,000 AGC。", withdrawInvalid: "余额金额必须大于 0 且不能超过余额。", withdrawWhileSeated: "请先站起，再余额。",
    depositDone: "余额已记录到余额。", withdrawDone: "余额已记录，余额已更新。",
    prestigeHost: "私人牌桌礼宾", prestigePriority: "余额、历史与出入款优先服务", prestigeConcierge: "专属玩家余额管家",
    minimumPlayers: "最低开局人数", twoPlayers: "2 位真人玩家", ready: "可以开局", waitingOneMore: "等待第 2 位玩家", seatFull: "座位已满，不能入座。请等待空位。", waitingNextRound: "已入座，等待下一局开始。", historySatNextRound: "入座并等待下一局", readyButton: "准备", cancelReady: "取消准备", seatedNotReady: "已入座，尚未准备", readyWaitingOpponent: "已准备，等待对手准备", betPlaced: "最低下注已锁定。按下准备后等待对手。", historyReady: "已准备", historyCancelReady: "取消准备", waitingReady: "等待玩家准备", countdownJoin: "已有 2 位玩家准备。第三、第四位玩家可在倒计时内准备加入", seconds: "秒", roundStarting: "倒计时结束，准备好的玩家开始本局。下一局需要重新准备。", autoStood: "倒计时结束时尚未准备，已自动站起并释放座位。", historyAutoStood: "未准备，自动站起"
  },
  en: {
    brand: "AGC Mahjong", backHome: "Back home", backLobby: "Back to lobby",
    china: "Chinese Mahjong", japan: "Japanese Mahjong", global: "American Mahjong",
    tables: "tables", players: "players", waiting: "Waiting", playing: "Playing", full: "Full",
    points: "points", fast: "Fast table", normal: "Normal table", relaxed: "Relaxed table",
    stakeTitle: "Choose your minimum bet", depositRule: "Minimum balance 100,000 AGC.", depositRuleText: "",
    balanceLabel: "Player balance", balanceHelp: "Your balance must cover the table minimum bet before you can sit.", modeStepTitle: "Choose a version",
    chooseStakeFirst: "Choose a minimum bet before sitting.", selectedStake: "Minimum bet selected", minimumBet: "Minimum bet",
    balanceTooLow: "Player balance is below the 100,000 AGC minimum balance.", insufficientBalance: "Insufficient balance to sit at this minimum bet.",
    eligibleToSit: "Your balance covers this table. You can sit.", cannotSit: "You can keep watching. Sitting requires a balance that covers the selected minimum bet.",
    chooseStakeToSit: "You are watching. Choose a minimum bet before sitting.", infoStake: "Minimum bet", infoBalance: "Player balance",
    enterTable: "Enter table", watchTable: "Watch table",
    lobbyTables: "Open tables", lobbyTablesText: "Choose a table to open its own page",
    lobbyPlayers: "Lobby players", lobbyPlayersText: "Prototype sample count",
    tableLead: "This table has its own full page. Seats, hand, discards, and actions stay on one screen.",
    infoMode: "Mode", infoTable: "Table", infoPlayers: "Players", infoPoints: "Points", infoPace: "Pace", infoStatus: "Status",
    changeMode: "Change mode", agentNote: "The agent only manages player wallet balance. Minimum balance 100,000 AGC, with no maximum. It takes no seat and cannot see tiles or make moves.", prototypeNote: "Wallet balance and wagering rules are set. Live settlement is not open yet and no return is promised.",
    seatNorth: "North player", seatWest: "West player", seatEast: "East player", seatSouth: "You",
    thinking: "Thinking", yourTurn: "Your discard", handLabel: "Your hand",
    discard: "Discarded", draw: "Drew a new tile",
    sitPlay: "Sit (Play)", stand: "Stand", balance: "Balance", history: "History", depositWithdraw: "Player balance",
    seated: "Seated", standing: "Standing", seatStatus: "Seat status", nowSeated: "You are seated and ready to play.", nowStanding: "You are standing and watching the table.",
    historyEntered: "Entered table", historySat: "Sat down", historyStood: "Stood up", historyDeposit: "Balance", historyWithdraw: "Balance",
    cashierHelp: "The agent only manages wallet balance. Minimum balance 100,000 AGC, with no maximum.", amount: "Amount", deposit: "Balance", withdraw: "Balance",
    depositTooLow: "Balance must be at least 100,000 AGC.", withdrawInvalid: "Amount must be above 0 and cannot exceed your balance.", withdrawWhileSeated: "Stand up first.",
    depositDone: "Balance recorded.", withdrawDone: "Balance updated.",
    prestigeHost: "Private table host", prestigePriority: "Priority balance, history, and cashier service", prestigeConcierge: "Personal table concierge",
    minimumPlayers: "Minimum to start", twoPlayers: "2 real players", ready: "Ready to start", waitingOneMore: "Waiting for a second player", seatFull: "All seats are full. You can sit only when a seat opens.", waitingNextRound: "Seated. You will play when the next round starts.", historySatNextRound: "Sat down for the next round", readyButton: "Ready", cancelReady: "Cancel Ready", seatedNotReady: "Seated, not ready", readyWaitingOpponent: "Ready, waiting for opponent", betPlaced: "Minimum bet placed. Press Ready and wait for an opponent.", historyReady: "Ready", historyCancelReady: "Cancelled Ready", waitingReady: "Waiting for players to ready", countdownJoin: "2 players are ready. Players 3 and 4 may ready during the countdown", seconds: "seconds", roundStarting: "Countdown finished. Ready players start this round. Everyone must ready again next round.", autoStood: "Not ready when the countdown ended. You stood automatically and released the seat.", historyAutoStood: "Auto-stood for not readying"
  },
  ja: {
    brand: "AGC麻将", backHome: "ホームへ戻る", backLobby: "ロビーへ戻る",
    china: "中国麻雀", japan: "日本麻雀", global: "世界麻雀",
    tables: "卓", players: "人", waiting: "対局待ち", playing: "対局中", full: "満席",
    points: "点", fast: "早卓", normal: "通常卓", relaxed: "ゆったり卓",
    stakeTitle: "最低ベットを選ぶ", depositRule: "最低残高は100,000 AGC、上限はありません。", depositRuleText: "プレイヤー残高が対局で賭ける残高になります。",
    balanceLabel: "プレイヤー残高", balanceHelp: "席に座るには、卓の最低ベット以上の残高が必要です。", modeStepTitle: "ルールを選ぶ",
    chooseStakeFirst: "まず自由に見学できます。着席前に最低ベットを選んでください。", selectedStake: "選択した最低ベット", minimumBet: "最低ベット",
    balanceTooLow: "プレイヤー残高が最低残高100,000 AGC未満です。", insufficientBalance: "この最低ベットの卓には残高不足で座れません。",
    eligibleToSit: "残高は十分です。席に座れます。", cannotSit: "見学は続けられます。着席には選択した最低ベット以上の残高が必要です。",
    chooseStakeToSit: "見学中です。着席前に最低ベットを選び、残高してください。", infoStake: "最低ベット", infoBalance: "プレイヤー残高",
    enterTable: "卓へ入る", watchTable: "卓を見る",
    lobbyTables: "開放中の卓", lobbyTablesText: "卓を選ぶと専用ページが開きます",
    lobbyPlayers: "ロビーの人数", lobbyPlayersText: "試作の表示人数",
    tableLead: "この卓には専用の全画面ページがあります。座席、手牌、捨て牌、操作を一画面で確認できます。",
    infoMode: "ルール", infoTable: "卓", infoPlayers: "人数", infoPoints: "点数", infoPace: "速度", infoStatus: "状態",
    changeMode: "ルールを変更", agentNote: "Agentはプレイヤーの残高と残高を管理するだけです。最低残高は100,000 AGCで上限はありません。席には座らず、牌を見たり打ったりできません。", prototypeNote: "プレイヤー残高とベットのルールは決まっています。正式な残高インターフェースはまだ開いておらず、収益の約束もありません。",
    seatNorth: "北のプレイヤー", seatWest: "西のプレイヤー", seatEast: "東のプレイヤー", seatSouth: "あなた",
    thinking: "考え中", yourTurn: "あなたの打牌", handLabel: "あなたの手牌",
    discard: "打牌しました", draw: "新しい牌をツモりました",
    sitPlay: "座る（対局）", stand: "立つ", balance: "残高", history: "履歴", depositWithdraw: "残高 / 残高",
    seated: "着席中", standing: "立って観戦中", seatStatus: "席の状態", nowSeated: "着席しました。対局できます。", nowStanding: "立って卓を観戦しています。",
    historyEntered: "卓に入りました", historySat: "着席しました", historyStood: "立ちました", historyDeposit: "残高", historyWithdraw: "残高",
    cashierHelp: "Agentはプレイヤーのウォレットを識別するだけです。最低残高は100,000 AGCで上限はありません。", amount: "金額", deposit: "残高", withdraw: "残高",
    depositTooLow: "残高額は100,000 AGC以上にしてください。", withdrawInvalid: "残高額は0より大きく、残高以下にしてください。", withdrawWhileSeated: "残高する前に立ってください。",
    depositDone: "残高を残高に記録しました。", withdrawDone: "残高を記録し、残高を更新しました。",
    prestigeHost: "専属テーブルホスト", prestigePriority: "残高、履歴、プレイヤー残高の優先サービス", prestigeConcierge: "専属の残高 / 残高コンシェルジュ",
    minimumPlayers: "最低開始人数", twoPlayers: "真人プレイヤー2人", ready: "開始できます", waitingOneMore: "2人目を待っています", seatFull: "満席です。空席が出たときだけ座れます。", waitingNextRound: "着席しました。次の局から対局します。", historySatNextRound: "次の局のために着席しました", readyButton: "準備完了", cancelReady: "準備を取り消す", seatedNotReady: "着席中、未準備", readyWaitingOpponent: "準備完了、相手待ち", betPlaced: "最低ベットを置きました。準備完了を押して相手を待ってください。", historyReady: "準備完了", historyCancelReady: "準備を取り消しました", waitingReady: "プレイヤーの準備待ち", countdownJoin: "2人が準備完了。3人目と4人目はカウントダウン中に準備できます", seconds: "秒", roundStarting: "カウントダウン終了。準備完了のプレイヤーが開始します。次局は全員再び準備が必要です。", autoStood: "カウントダウン終了時に未準備のため、自動で立ち、席を空けました。", historyAutoStood: "未準備のため自動で立ちました"
  }
};

const modes = {
  china: {
    tileCount: "108", center: "胡", actions: ["碰", "杠", "胡"],
    zh: { name: "中国麻将", native: "四川血战到底", lead: "先选择最低下注，再选择四川血战到底牌桌。每张桌子都有自己的完整页面。", tileText: "万、条、筒三门牌", feature: "三家胡", featureText: "第一位胡牌后牌局继续", handDetail: "定缺：筒", rule: "定缺后才能胡牌。没有吃牌，碰和杠决定节奏。", actionStatus: ["碰牌演示", "杠牌演示", "胡牌演示"] },
    en: { name: "Chinese Mahjong", native: "Xue Zhan Dao Di", lead: "Choose a minimum bet first, then a Xue Zhan Dao Di table. Every table opens on its own full page.", tileText: "Characters, bamboo, and dots", feature: "Three winners", featureText: "Play continues after the first hu", handDetail: "Missing suit: dots", rule: "Clear your missing suit before hu. There is no chow, so pung and kong set the pace.", actionStatus: ["Pung preview", "Kong preview", "Hu preview"] },
    ja: { name: "中国麻雀", native: "四川血戦到底", lead: "まず最低ベットを選び、次に四川血戦到底の卓を選んでください。各卓は専用の全画面ページで開きます。", tileText: "萬子、索子、筒子", feature: "三人和了", featureText: "一人目が和了しても対局は続く", handDetail: "定缺：筒子", rule: "定缺の色を切り終えてから和了できます。チーはなく、ポンとカンが流れを決めます。", actionStatus: ["ポンの表示", "カンの表示", "和了の表示"] }
  },
  japan: {
    tileCount: "136", center: "和", actions: ["ポン", "カン", "ロン"],
    zh: { name: "日本麻将", native: "立直麻将", lead: "先选择最低下注，再选择立直麻将牌桌。每张桌子都有自己的完整页面。", tileText: "数牌、风牌与三元牌", feature: "立直", featureText: "听牌后宣言，换取更高收益与风险", handDetail: "立直：未宣言", rule: "和牌必须有役。宝牌只加番，振听时不能荣和。", actionStatus: ["碰牌演示", "杠牌演示", "荣和演示"] },
    en: { name: "Japanese Mahjong", native: "Riichi Mahjong", lead: "Choose a minimum bet first, then a Riichi Mahjong table. Every table opens on its own full page.", tileText: "Suits, winds, and dragons", feature: "Riichi", featureText: "Declare tenpai for more value and more risk", handDetail: "Riichi: not declared", rule: "A winning hand needs a yaku. Dora add value, and furiten prevents ron.", actionStatus: ["Pon preview", "Kan preview", "Ron preview"] },
    ja: { name: "日本麻雀", native: "リーチ麻雀", lead: "まず最低ベットを選び、次にリーチ麻雀の卓を選んでください。各卓は専用の全画面ページで開きます。", tileText: "数牌、風牌、三元牌", feature: "リーチ", featureText: "聴牌を宣言し、打点と危険を引き受ける", handDetail: "リーチ：未宣言", rule: "和了には役が必要です。ドラは打点を上げ、フリテンではロンできません。", actionStatus: ["ポンの表示", "カンの表示", "ロンの表示"] }
  },
  global: {
    tileCount: "144", center: "和", actions: ["碰", "杠", "和"],
    zh: { name: "全球麻将", native: "国际竞赛规则", lead: "先选择最低下注，再选择国际竞赛规则牌桌。每张桌子都有自己的完整页面。", tileText: "数牌、字牌与花牌", feature: "8 番起和", featureText: "先凑够番数，再完成和牌", handDetail: "起和：8 番", rule: "144 张牌包含花牌。和牌至少需要 8 番，花牌番不计入起和番数。", actionStatus: ["碰牌演示", "杠牌演示", "和牌演示"] },
    en: { name: "American Mahjong", native: "Charleston and Jokers", lead: "Choose a minimum bet first, then an American Mahjong table. Every table opens on its own full page.", tileText: "Suits, honours, and flowers", feature: "Charleston", featureText: "Pass tiles before the first discard", handDetail: "Jokers are wild", rule: "American Mahjong uses Charleston passing, jokers, exposures, and card hands.", actionStatus: ["Pung preview", "Kong preview", "Hu preview"] },
    ja: { name: "世界麻雀", native: "国際競技ルール", lead: "まず最低ベットを選び、次に国際競技ルールの卓を選んでください。各卓は専用の全画面ページで開きます。", tileText: "数牌、字牌、花牌", feature: "8翻から和了", featureText: "翻数を満たしてから和了する", handDetail: "和了条件：8翻", rule: "花牌を含む144枚を使います。和了には最低8翻が必要で、花牌の翻は条件に数えません。", actionStatus: ["ポンの表示", "カンの表示", "和了の表示"] }
  }
};

let language = "zh";
const pageMode = document.body.dataset.mode || "china";
const pageType = document.body.dataset.page || "lobby";
const stakeTiers = [10000, 50000, 100000, 500000, 1000000, 5000000, 10000000];
let playerCounts = {
  china: [6, 5, 4, 3, 2, 2, 1],
  japan: [5, 5, 5, 3, 2, 2, 1],
  global: [7, 4, 4, 3, 2, 2, 1]
};
function modePlayerTotal(mode) { return playerCounts[mode].reduce((sum, count) => sum + count, 0); }
fetch("/api/room?stats=1").then(r=>r.json()).then(d=>{["china","japan","global"].forEach(mode=>{playerCounts[mode]=stakeTiers.map(stake=>Object.entries(d.rooms||{}).filter(([k])=>k.startsWith(mode+"-table-")&&k.endsWith("-"+stake)).reduce((sum,[,v])=>sum+v,0));});applyLanguage(language);}).catch(()=>{});
const initialParams = new URLSearchParams(window.location.search);
let serverGame=null;
let selectedStake = stakeTiers.includes(Number(initialParams.get("stake"))) ? Number(initialParams.get("stake")) : null;
let playerBalance = (() => {
  try { return Number(localStorage.getItem("mahjongPlayerBalance")) || 100000; } catch (error) { return 100000; }
})();
playerBalance = Math.max(0, Math.floor(playerBalance));
let isSeated = false;
let guestName = initialParams.get("guest") || "";
let isReady = false;
  let gameStarted = false;
let lockedBet = 0;
let countdownSeconds = 0;
let countdownTimer = null;
let isWaitingNextRound = false;
const tableHistory = [{ key: "historyEntered" }];

function formatAgc(value) {
  return new Intl.NumberFormat(language === "zh" ? "zh-CN" : language, { maximumFractionDigits: 0 }).format(value) + " AGC";
}
function isEligible() {
  return playerBalance >= 100000 && selectedStake && selectedStake <= playerBalance;
}
function renderTableControls() {
  if (pageType !== "table") return;
  const copy = labels[language];
  const eligible = isEligible();
  const info = document.getElementById("tableInfo");
  const seatedPlayers = info ? Number(info.dataset.players || 0) : 0;
  const hasEmptySeat = seatedPlayers < 4;
  if (!eligible) { isSeated = false; isReady = false; lockedBet = 0; isWaitingNextRound = false; }
  document.body.classList.toggle("is-seated", isSeated);
  document.body.classList.toggle("is-standing", !isSeated);
  document.body.classList.toggle("waiting-next-round", isSeated && isWaitingNextRound);
  document.body.classList.toggle("not-ready", isSeated && !isReady);
  document.body.classList.toggle("is-ready", isSeated && isReady);
  document.body.classList.toggle("seat-full", !hasEmptySeat);
  const sitButton = document.getElementById("sitButton");
  if (sitButton) sitButton.hidden = true;
  const standButton = document.getElementById("standButton");
  if (sitButton) {
    sitButton.disabled = !eligible || (!isSeated && !hasEmptySeat);
    sitButton.textContent = isSeated ? (isReady ? copy.cancelReady : copy.readyButton) : copy.sitPlay;
  }
  if (standButton) { standButton.disabled = !isSeated; standButton.hidden = !isSeated; }
  const handZone = document.querySelector(".hand-zone");
  if (handZone) {
    let readyOverlay = handZone.querySelector(".ready-overlay");
    if (!readyOverlay) {
      readyOverlay = document.createElement("button");
      readyOverlay.className = "ready-overlay";
      readyOverlay.type = "button";
      handZone.appendChild(readyOverlay);
    }
    readyOverlay.hidden = !isSeated || (gameStarted && !isWaitingNextRound) || Boolean(serverGame&&serverGame.phase!=="finished");
    readyOverlay.textContent = isWaitingNextRound ? (isReady ? "Ready for Next Round ✓" : "Ready for Next Round") : (isReady ? "Cancel Ready" : "Ready");
  }
  const seatSouthStatus = document.getElementById("seatSouthStatus");
  if (seatSouthStatus) seatSouthStatus.innerHTML = isSeated ? '<button class="seat-stand" type="button">Stand</button> ' + (isReady ? copy.readyWaitingOpponent : copy.seatedNotReady) : copy.standing;
  text("panelBalance", formatAgc(playerBalance));
  text("panelStake", selectedStake ? formatAgc(selectedStake) : "Choose minimum bet");
  text("panelSeatStatus", isSeated ? (isReady ? copy.readyWaitingOpponent : copy.seatedNotReady) : copy.standing);
  const historyList = document.getElementById("historyList");
  if (historyList) {
    historyList.innerHTML = "";
    tableHistory.slice().reverse().forEach((entry) => {
      const item = document.createElement("li");
      item.textContent = copy[entry.key] + (entry.amount ? ": " + formatAgc(entry.amount) : "");
      historyList.appendChild(item);
    });
  }
}
function finishCountdown() {
  countdownTimer = null;
  countdownSeconds = 0;
  if (!isSeated) { renderStake(); return; }
  if (isReady) {
    gameStarted = true;
    isReady = false;
    isWaitingNextRound = false;
    tableHistory.push({ key: "historyReady" });
    renderStake();
    showStatus(labels[language].roundStarting);
  } else {
    isSeated = false;
    lockedBet = 0;
    isWaitingNextRound = false;
    tableHistory.push({ key: "historyAutoStood" });
    renderStake();
    showStatus(labels[language].autoStood);
  }
}
function startCountdown() {
  if (countdownTimer) return;
  countdownSeconds = 10;
  renderStake();
  showStatus(labels[language].countdownJoin + ": " + countdownSeconds + " " + labels[language].seconds);
  countdownTimer = window.setInterval(() => {
    countdownSeconds -= 1;
    if (countdownSeconds <= 0) {
      window.clearInterval(countdownTimer);
      finishCountdown();
    } else {
      renderStake();
      showStatus(labels[language].countdownJoin + ": " + countdownSeconds + " " + labels[language].seconds);
    }
  }, 1000);
}
const prestigeByStake = {
  10000: { level: "guest", zh: ["贵宾 VIP", "以贵宾礼遇迎接你入座，私人服务就在牌桌旁。"], en: ["VIP Guest", "You are welcomed with VIP courtesy and private table service."], ja: ["VIPゲスト", "VIPの礼遇でお迎えし、専属サービスが卓のそばで支えます。"] },
  50000: { level: "gold", zh: ["黄金 VIP", "黄金贵宾礼遇，入座、余额与出入款都有专人照应。"], en: ["Gold VIP", "Gold VIP courtesy, with personal care for seating, balance, and cashier service."], ja: ["ゴールドVIP", "ゴールドVIPの礼遇で、着席、残高、プレイヤー残高まで丁寧に支えます。"] },
  100000: { level: "royal", zh: ["皇家 VIP", "皇家礼遇牌桌。坐下之后，服务只围着玩家转。"], en: ["Royal VIP", "A royal table where the service revolves around the player."], ja: ["ロイヤルVIP", "王室のような礼遇の卓。サービスはプレイヤーを中心に回ります。"] },
  500000: { level: "imperial", zh: ["帝王 VIP", "帝王级牌桌礼遇，优先服务与专属管家随时待命。"], en: ["Imperial VIP", "Imperial table courtesy, priority service, and a personal concierge on standby."], ja: ["インペリアルVIP", "皇帝級の礼遇、優先サービス、専属コンシェルジュが待機します。"] },
  1000000: { level: "phoenix", zh: ["凤凰 VIP", "凤凰贵宾厅，只为有气场的真人玩家准备。"], en: ["Phoenix VIP", "The Phoenix VIP hall, prepared for players who arrive with presence."], ja: ["フェニックスVIP", "存在感のある真人プレイヤーのためのフェニックスVIPホールです。"] },
  5000000: { level: "dragon", zh: ["神龙 VIP", "神龙贵宾厅，最高规格的牌桌服务与礼遇。"], en: ["Dragon VIP", "The Dragon VIP hall, with the highest standard of table service and courtesy."], ja: ["ドラゴンVIP", "最高水準のテーブルサービスと礼遇を備えたドラゴンVIPホールです。"] },
  10000000: { level: "sultan", zh: ["苏丹 VIP · 至尊龙厅", "至尊龙厅。最高荣誉，最宠玩家的皇家服务。"], en: ["Sultan VIP · 至尊龙厅", "The supreme Dragon Hall. The highest honour and the most pampering royal service."], ja: ["スルタンVIP · 至尊龙厅", "至尊龙厅。最高の栄誉と、最も手厚いロイヤルサービスです。"] }
};
function renderPrestige() {
  const prestige = prestigeByStake[selectedStake] || prestigeByStake[100000];
  const copy = prestige[language] || prestige.zh;
  document.body.dataset.prestige = prestige.level;
  document.body.dataset.prestigeTitle = copy[0];
  const tableMatch = window.location.pathname.match(/-table-(\d+)(?:\.html)?$/);
  if (pageType === "table" && tableMatch) document.body.dataset.tableTheme = pageMode + "-" + Number(tableMatch[1]);
  const info = document.getElementById("tableInfo");
  const stage = document.querySelector(".table-stage");
  if (stage) stage.dataset.prestigeTitle = (info ? tableName(info) + " · " : "") + copy[0];
}
function stakeQuery() {
  return selectedStake ? "?stake=" + selectedStake + "&balance=" + playerBalance : "?balance=" + playerBalance;
}
function updateUrl() {
  const url = new URL(window.location.href);
  if (selectedStake) url.searchParams.set("stake", String(selectedStake));
  else url.searchParams.delete("stake");
  url.searchParams.set("balance", String(playerBalance));
  window.history.replaceState({}, "", url);
}
function renderStake() {
  const tableGrid = document.getElementById("tableGrid"); if (tableGrid) tableGrid.style.display = selectedStake ? "" : "none"; const lobbySummary = document.querySelector(".lobby-summary"); if (lobbySummary) lobbySummary.style.display = selectedStake ? "" : "none";
  const copy = labels[language];
  const eligible = isEligible();
  const balanceInput = document.getElementById("playerBalance");
  if (balanceInput && Number(balanceInput.value) !== playerBalance) balanceInput.value = String(playerBalance);
  document.querySelectorAll("[data-stake]").forEach((button) => {
    const value = Number(button.dataset.stake);
    button.disabled = false;
    button.title = value > playerBalance ? copy.insufficientBalance : "";
    button.setAttribute("aria-pressed", String(value === selectedStake));
    const small = button.querySelector("small");
    if (small) small.textContent = "AGC · " + playerCounts[pageMode][stakeTiers.indexOf(value)] + " " + copy.players;
  });
  const selected = document.getElementById("stakeSelected");
  if (selected) {
    selected.textContent = !selectedStake
      ? copy.chooseStakeFirst
      : playerBalance < 100000
        ? copy.balanceTooLow
        : selectedStake > playerBalance
          ? copy.insufficientBalance
          : copy.selectedStake + ": " + formatAgc(selectedStake);
  }
  document.querySelectorAll("[data-mode-link]").forEach((link) => {
    link.href = link.dataset.modeLink + ".html" + stakeQuery();
    link.setAttribute("aria-disabled", "false");
  });
  const grid = document.getElementById("tableGrid");
  if (grid) grid.classList.remove("is-locked");
  document.querySelectorAll(".table-card").forEach((card) => {
    const stake = card.querySelector(".stake-text");
    const enter = card.querySelector(".enter-table");
    if (stake) stake.textContent = copy.minimumBet + " " + (selectedStake ? formatAgc(selectedStake) : "Choose minimum bet");
    if (enter) {
      const base = enter.getAttribute("href").split("?")[0];
      enter.href = base + stakeQuery();
      enter.setAttribute("aria-disabled", "false");
    }
  });
  document.querySelectorAll("[data-preserve-stake]").forEach((link) => {
    const base = link.getAttribute("href").split("?")[0];
    link.href = base + stakeQuery();
  });
  if (pageType === "table") {
    text("infoStake", selectedStake ? formatAgc(selectedStake) : "Choose minimum bet");
    text("infoBalance", formatAgc(playerBalance));
    const info = document.getElementById("tableInfo");
    const hasEmptySeat = !info || Number(info.dataset.players || 0) < 4;
    const note = document.getElementById("eligibilityNote");
    if (note) {
      note.className = "eligibility-note " + (eligible && hasEmptySeat ? "eligible" : "blocked");
      note.textContent = serverGame ? (serverGame.phase==="finished"?"Round finished":"Playing") : !hasEmptySeat && !isSeated ? copy.seatFull : countdownSeconds > 0 ? copy.countdownJoin + ": " + countdownSeconds + " " + copy.seconds : isSeated ? (isReady ? copy.readyWaitingOpponent : copy.betPlaced + " " + formatAgc(lockedBet)) : eligible ? copy.eligibleToSit : selectedStake ? copy.cannotSit : copy.chooseStakeToSit;
    }
    document.body.classList.toggle("cannot-sit", !eligible || !hasEmptySeat);
    renderPrestige();
    renderTableControls();
  }
}

function text(id, value) {
  const node = document.getElementById(id);
  if (node) node.textContent = value;
}

function tableName(node) {
  return node.dataset["name" + language.charAt(0).toUpperCase() + language.slice(1)] || node.dataset.nameZh || "";
}
function tableStatusText(players, status) {
  const copy = labels[language];
  if (Number(players) < 2) return copy.waitingOneMore;
  if (Number(players) < 4) return copy.waitingReady;
  return copy[status] || copy.playing;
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
  const actionLabels={zh:{peng:"碰",gang:"杠",hu:"胡",pass:"过"},en:{peng:"Pung",gang:"Kong",hu:"Hu",pass:"Pass"},ja:{peng:"ポン",gang:"カン",hu:"和了",pass:"パス"}}[language];
  document.querySelectorAll("[data-action]").forEach((button)=>{if(actionLabels[button.dataset.action])button.textContent=actionLabels[button.dataset.action];});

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
    const playerTotal = modePlayerTotal(pageMode);
    text("summaryTables", cards.length + " " + copy.tables);
    text("summaryTablesText", copy.lobbyTablesText);
    text("summaryPlayers", playerTotal + " " + copy.players);
    text("summaryPlayersText", copy.lobbyPlayersText);
    text("rulesTitle", language === "en" ? "Rules" : language === "ja" ? "ルール" : "规则");
    text("rulesText", local.rule);
    const rulesList = document.getElementById("rulesList");
    const extraRules = {
      china: {zh:["每局先定缺一种花色，胡牌前必须打完该花色。","不能吃牌，可以碰、杠、胡。","第一位胡牌后牌局继续，最多三位赢家。","自摸由其他未胡玩家支付，点炮由放铳者支付。","每回合摸一张、打一张；无人响应时轮到下一位。"],en:["Choose a missing suit. Every tile of that suit must be discarded before hu.","No chow. Pung, kong, and hu are allowed.","Play continues after the first hu, up to three winners.","Self-draw is paid by the other active players. A discard win is paid by the discarder.","Draw one tile and discard one tile each turn. If nobody claims, play passes on."],ja:["欠色を決め、和了前にその色をすべて捨てます。","チーはできません。ポン、カン、和了ができます。","最初の和了後も続き、最大3人が勝てます。","ツモは他の参加者、ロンは放銃者が支払います。","毎ターン1枚引いて1枚捨て、鳴きがなければ次へ進みます。"]},
      japan: {zh:["和牌必须有役，宝牌只增加番数。","听牌且门清时可以立直。","振听时不能荣和。","可以吃、碰、杠、荣和与自摸。","每回合摸一张、打一张；无人响应时轮到下一位。"],en:["A winning hand needs a yaku. Dora only add value.","A closed tenpai hand may declare riichi.","Furiten prevents ron.","Chow, pung, kong, ron, and tsumo are allowed.","Draw one tile and discard one tile each turn. If nobody claims, play passes on."],ja:["和了には役が必要で、ドラは打点だけを上げます。","門前で聴牌したらリーチできます。","フリテンではロンできません。","チー、ポン、カン、ロン、ツモができます。","毎ターン1枚引いて1枚捨て、鳴きがなければ次へ進みます。"]},
      global: {zh:["使用144张牌，包括花牌。","和牌至少8番，花牌番不计入起和。","可以吃、碰、杠、和牌。","摸到花牌时亮出并补牌。","每回合摸一张、打一张；无人响应时轮到下一位。"],en:["All 144 tiles are used, including flowers.","A win needs at least 8 fan. Flower fan does not count toward the minimum.","Chow, pung, kong, and hu are allowed.","A drawn flower is exposed and replaced.","Draw one tile and discard one tile each turn. If nobody claims, play passes on."],ja:["花牌を含む144枚を使います。","和了には最低8翻が必要で、花牌の翻は条件に数えません。","チー、ポン、カン、和了ができます。","花牌を引いたら公開して補充します。","毎ターン1枚引いて1枚捨て、鳴きがなければ次へ進みます。"]}
    };
    if (rulesList) rulesList.innerHTML = [mode.tileCount + " " + local.tileText, local.feature + ": " + local.featureText, local.handDetail].concat(extraRules[pageMode][language]).map((item) => "<li>" + item + "</li>").join("");
    cards.forEach((card, index) => {
      card.dataset.tableTheme = pageMode + "-" + (index + 1);
      const title = card.querySelector(".table-name");
      if (title) title.textContent = tableName(card);
      const players = card.querySelector(".players-text");
      const status = card.querySelector(".status-text");
      const pace = card.querySelector(".pace-text");
      const enter = card.querySelector(".enter-table");
      if (players) players.textContent = card.dataset.players + "/4 " + copy.players;
      if (status) status.textContent = tableStatusText(card.dataset.players, card.dataset.status);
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
      text("infoPace", copy[info.dataset.pace]);
      text("infoStatus", tableStatusText(info.dataset.players, info.dataset.status));
    }
    text("ruleNote", local.rule);
    text("agentNote", copy.agentNote);
    text("prototypeNote", copy.prototypeNote);
    text("handDetail", local.handDetail);
    const tableMarks = {
      china: ["青", "江", "熊", "茶", "锅", "巴", "天", "巷"],
      japan: ["桜", "富", "戸", "京", "阪", "雪", "月", "星"],
      global: ["陆", "线", "和", "光", "太", "大", "峰", "际"]
    };
    const tableMatch = window.location.pathname.match(/-table-(\d+)(?:\.html)?$/);
    text("centerMark", tableMatch ? tableMarks[pageMode][Number(tableMatch[1]) - 1] : mode.center);

    document.title = name + " · " + local.native;
  }
  renderStake();
}

document.querySelectorAll("[data-lang]").forEach((button) => {
  button.addEventListener("click", () => applyLanguage(button.dataset.lang));
});

const balanceInput = document.getElementById("playerBalance");
if (balanceInput) {
  balanceInput.addEventListener("input", (event) => {
    playerBalance = Math.max(0, Math.floor(Number(event.target.value) || 0));
    try { localStorage.setItem("mahjongPlayerBalance", String(playerBalance)); } catch (error) {}
    updateUrl();
    renderStake();
  });
}
document.querySelectorAll("[data-stake]").forEach((button) => {
  button.addEventListener("click", () => {
    const value = Number(button.dataset.stake);
    if (!stakeTiers.includes(value)) return;
    selectedStake = value;
    try {
      localStorage.setItem("mahjongMinimumBet", String(value));
      localStorage.setItem("mahjongPlayerBalance", String(playerBalance));
    } catch (error) {}
    updateUrl();
    renderStake();
  });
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
  let drawIndex = 0; let serverHand=[]; let serverPlayers=[];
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
  let handSignature="";
  function renderHand() {
    if (!hand) return;
    const signature=serverGame?JSON.stringify(serverHand):"";
    hand.setAttribute("aria-label","Your "+(serverGame?serverHand.length:0)+" tiles");
    if(signature===handSignature)return;
    handSignature=signature;
    hand.innerHTML = "";
    const shownTiles = serverGame ? serverHand.map(tileLabel) : [];
    shownTiles.forEach((tile, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "tile " + tile[2];
      button.innerHTML = tileMarkup(tile);
      button.setAttribute("aria-label", tile[0] + tile[1]);
      button.addEventListener("click", () => discardTile(index));
      hand.appendChild(button);
    });
  }
  function tileLabel(t){const ranks=["一","二","三","四","五","六","七","八","九"];const suits=[["万","red"],["筒","blue"],["条","green"]];if(t[0]<3)return[ranks[t[1]-1],suits[t[0]][0],suits[t[0]][1]];if(t[0]===3)return[["東","南","西","北","中","發","白"][t[1]-1],"字","blue"];return["花","牌","red"];}
  function discardTile(index) {
    if(!serverGame) return;
    const turnPlayer=serverGame.players[serverGame.turn];
    if(serverGame.phase!=="discard"||!turnPlayer||turnPlayer.id!==playerId){showStatus(serverGame.phase==="claim"?"Claim window":"Wait for your turn");return;}
    roomRequest("discard",{index});
  }
  function updateActionButtons(){
    document.querySelectorAll("[data-action]").forEach((button)=>{
      const act=button.dataset.action;
      button.hidden=!serverGame||serverGame.phase==="finished";
      let legal=false;
      if(serverGame&&serverGame.phase==="claim")legal=myClaimActions.includes(act==="peng"?"pung":act==="gang"?"claimKong":act);
      else if(serverGame&&serverGame.phase==="discard")legal=(act==="gang"&&mySelfActions.includes("kong"))||(act==="hu"&&mySelfActions.includes("hu"));
      button.disabled=!legal;
      button.classList.toggle("legal",legal);
    });
  }
  document.querySelectorAll("[data-action]").forEach((button) => {
    button.addEventListener("click", () => {
      if(!serverGame||button.disabled)return;
      const act=button.dataset.action;
      const request=serverGame.phase==="claim"?(act==="peng"?"pung":act==="gang"?"claimKong":act):(act==="gang"?"kong":act);
      roomRequest(request);
    });
  });
  const prizePanel=document.createElement("div");prizePanel.className="prize-panel";prizePanel.innerHTML='<span class="prize-coin">AGC</span><span class="prize-label"></span><strong class="prize-amount"></strong><small class="prize-detail"></small>';
  const prizeHost=document.querySelector(".big-table");if(prizeHost)prizeHost.appendChild(prizePanel);
  function updatePrizePanel(){
    const seated=serverGame?serverGame.players.length:roomPlayers.length;
    const count=seated||4,pool=(selectedStake||0)*count;
    prizePanel.querySelector(".prize-label").textContent=language==="zh"?"奖池":language==="ja"?"賞金プール":"Prize pool";
    prizePanel.querySelector(".prize-amount").textContent=formatAgc(pool);
    prizePanel.querySelector(".prize-detail").textContent=formatAgc(selectedStake||0)+" × "+count+(language==="zh"?" 位玩家":language==="ja"?" 人":" players");
  }
  const claimControls=document.createElement("div");claimControls.className="claim-controls";claimControls.hidden=true;
  claimControls.innerHTML='<span class="claim-tile tile"></span><span class="claim-text"></span><span class="claim-buttons"></span>';
  const claimButtons=claimControls.querySelector(".claim-buttons");
  (pageMode==="china"?[["pung","Pung"],["claimKong","Kong"],["hu","Hu"],["pass","Pass"]]:[["chow","Chow"],["pung","Pung"],["claimKong","Kong"],["hu","Hu"],["pass","Pass"]]).forEach(([act,label])=>{const b=document.createElement("button");b.type="button";b.dataset.claimAction=act;b.textContent=label;b.addEventListener("click",()=>roomRequest(act));claimButtons.appendChild(b);});
  const stageEl=document.querySelector(".table-stage");const bigTableForClaim=document.querySelector(".big-table");if(bigTableForClaim)bigTableForClaim.appendChild(claimControls);else if(stageEl)stageEl.appendChild(claimControls);
  function updateClaimPanel(){
    claimControls.hidden=true;return;
    if(!serverGame||serverGame.phase!=="claim"||!serverGame.lastDiscard||serverGame.lastDiscard.by===playerId){claimControls.hidden=true;return;}
    const tile=serverGame.lastDiscard.tile,label=tileLabel(tile),discarder=serverGame.players.find(p=>p.id===serverGame.lastDiscard.by);
    const tileEl=claimControls.querySelector(".claim-tile");tileEl.className="claim-tile tile "+label[2];tileEl.innerHTML=tileMarkup(label);
    const secs=Math.max(0,Math.ceil((serverGame.claimUntil-Date.now())/1000));
    claimControls.querySelector(".claim-text").textContent=(discarder?discarder.name:"Player")+(language==="zh"?" 打出了 ":language==="ja"?" の打牌 ":" discarded ")+label[0]+label[1]+" · "+secs+"s";
    const same=serverHand.filter(t=>t[0]===tile[0]&&t[1]===tile[1]).length;
    const has=(suit,rank)=>serverHand.some(t=>t[0]===suit&&t[1]===rank);
    const canChow=tile[0]<3&&((has(tile[0],tile[1]-2)&&has(tile[0],tile[1]-1))||(has(tile[0],tile[1]-1)&&has(tile[0],tile[1]+1))||(has(tile[0],tile[1]+1)&&has(tile[0],tile[1]+2)));
    const claimLabels={zh:{pung:"碰",claimKong:"杠",hu:"胡",pass:"过",chow:"吃"},en:{pung:"Pung",claimKong:"Kong",hu:"Hu",pass:"Pass",chow:"Chow"},ja:{pung:"ポン",claimKong:"カン",hu:"和了",pass:"パス",chow:"チー"}}[language];claimButtons.querySelectorAll("button").forEach(b=>{const act=b.dataset.claimAction;b.textContent=claimLabels[act]||act;b.disabled=!myClaimActions.includes(act);b.title=b.disabled?"Not enough matching tiles in your hand":"";});
    claimControls.hidden=false;
  }
  const meldZones={};["south","right","top","left"].forEach(pos=>{const div=document.createElement("div");div.className="meld-zone meld-"+pos;const host=pos==="south"?document.querySelector(".hand-zone"):document.querySelector(".big-table");if(host)host.appendChild(div);meldZones[pos]=div;});
  function renderMelds(){
    Object.values(meldZones).forEach(div=>div.innerHTML="");
    if(!serverGame)return;
    const others=serverPlayers.filter(p=>p.id!==playerId);const posById={};posById[playerId]="south";others.forEach((p,i)=>posById[p.id]=["right","top","left"][i]);
    serverGame.players.forEach(pl=>{
      const zone=meldZones[posById[pl.id]];if(!zone)return;
      (pl.melds||[]).forEach(m=>{
        const group=document.createElement("span");group.className="meld-group";group.title=m.type;
        m.tiles.forEach(t=>{const label=tileLabel(t);const span=document.createElement("span");span.className="tile "+label[2];span.innerHTML=tileMarkup(label);group.appendChild(span);});
        zone.appendChild(group);
      });
    });
  }
  const ponds={};["south","right","top","left"].forEach(pos=>{const div=document.createElement("div");div.className="pond pond-"+pos;if(stageEl)stageEl.appendChild(div);ponds[pos]=div;});
  function renderPonds(){Object.values(ponds).forEach(div=>div.innerHTML="");if(!serverGame)return;const others=serverPlayers.filter(p=>p.id!==playerId);const posById={};posById[playerId]="south";others.forEach((p,i)=>posById[p.id]=["right","top","left"][i]);serverGame.discards.forEach((d,i)=>{const pond=ponds[posById[d.by]];if(!pond)return;const tile=tileLabel(d.tile);const span=document.createElement("span");span.className="tile "+tile[2]+(i===serverGame.discards.length-1?" last-discard":"");span.innerHTML=tileMarkup(tile);pond.appendChild(span);});}
  function applyGuest() { if (!guestName) guestName = "Guest"; return true; }
  const sitButton = document.getElementById("sitButton");
  if (sitButton) sitButton.hidden = true;
  const standButton = document.getElementById("standButton");
  if (sitButton) sitButton.addEventListener("click", () => {
    const info = document.getElementById("tableInfo");
    const seatedPlayers = info ? Number(info.dataset.players || 0) : 0;
    if (!guestName && !applyGuest()) return;
    if (!isEligible() || (!isSeated && seatedPlayers >= 4)) return;
    if (isSeated) {
      const nextReady=!isReady;
      roomRequest("ready",{ready:nextReady}).then(data=>{if(data&&!data.error){isReady=nextReady;tableHistory.push({key:isReady?"historyReady":"historyCancelReady"});renderStake();showStatus(isReady?labels[language].readyWaitingOpponent:labels[language].seatedNotReady);}else showStatus(data&&data.error?data.error:"Ready failed");});
      return;
    }
    roomRequest("sit").then(data=>{if(data&&!data.error){isSeated=true;isReady=false;lockedBet=selectedStake;isWaitingNextRound=Boolean(serverGame&&serverGame.phase!=="finished");tableHistory.push({key:isWaitingNextRound?"historySatNextRound":"historySat",amount:lockedBet});renderStake();showStatus(labels[language].betPlaced+" "+formatAgc(lockedBet));}else showStatus(data&&data.error?data.error:"Sit failed");});
  });
  if (standButton) standButton.addEventListener("click", () => {
    if (!isSeated) return;
    roomRequest("stand").then(data=>{if(data&&data.error){showStatus(data.error);return;}isSeated=false;isReady=false;gameStarted=false;lockedBet=0;isWaitingNextRound=false;tableHistory.push({key:"historyStood"});renderStake();showStatus(labels[language].nowStanding);});
  });
  document.querySelectorAll("[data-panel]").forEach((button) => {
    button.addEventListener("click", () => {
      const panel = document.getElementById(button.dataset.panel);
      if (!panel) return;
      const willOpen = panel.hidden;
      document.querySelectorAll(".table-panel").forEach((item) => { item.hidden = true; });
      document.querySelectorAll("[data-panel]").forEach((item) => item.setAttribute("aria-expanded", "false"));
      panel.hidden = !willOpen;
      button.setAttribute("aria-expanded", String(willOpen));
      renderTableControls();
    });
  });
  const winnerPopup=document.createElement("div");winnerPopup.className="winner-popup";winnerPopup.hidden=true;const bigTableEl=document.querySelector(".big-table");if(bigTableEl)bigTableEl.appendChild(winnerPopup);
  let roomId = window.location.pathname.replace(/^\//, "").replace(/\.html$/, "") + "-" + (selectedStake || 0);
  let playerId = ""; let playerToken = "";
  try { playerId=sessionStorage.getItem("mahjongPlayerId:"+roomId)||""; playerToken=sessionStorage.getItem("mahjongPlayerToken:"+roomId)||""; } catch(error) {}
  let roomPlayers = [];let resultClosedFor="";let myClaimActions=[];let mySelfActions=[];let myMissingSuit=null;
  function updateTurnStatus(){
    if(!status||!serverGame)return;
    const turnPlayer=serverGame.players[serverGame.turn];
    const secs=(until)=>Math.max(0,Math.ceil((until-Date.now())/1000));
    let label="Round finished";
    if(serverGame.phase==="claim")label=(language==="zh"?"响应窗口":language==="ja"?"鳴き受付":"Claim window")+" · "+secs(serverGame.claimUntil)+"s · "+(language==="zh"?"过":language==="ja"?"パス":"Pass")+" "+(serverGame.passes||[]).length+"/"+Math.max(0,serverGame.players.filter(p=>!p.won).length-1);
    else if(serverGame.phase==="discard")label=turnPlayer&&turnPlayer.id===playerId?"Your turn · "+secs(serverGame.turnUntil||Date.now())+"s":(turnPlayer?turnPlayer.name:"Player")+" turn";
    status.textContent=label;clearTimeout(statusTimer);
    const others0=serverPlayers.filter(p=>p.id!==playerId);
    let pos="south";
    if(turnPlayer&&turnPlayer.id!==playerId)pos=["right","top","left"][others0.findIndex(p=>p.id===turnPlayer.id)]||"south";
    status.className="table-status show turn-"+pos;
    document.querySelectorAll(".seat").forEach(seat=>seat.classList.remove("active-turn"));
    if(serverGame.phase!=="finished"&&turnPlayer){
      const others=serverPlayers.filter(p=>p.id!==playerId);
      let sel=".seat-bottom";
      if(turnPlayer.id!==playerId)sel=[".seat-right",".seat-top",".seat-left"][others.findIndex(p=>p.id===turnPlayer.id)]||sel;
      const seat=document.querySelector(sel);if(seat)seat.classList.add("active-turn");
    }
  }
  window.setInterval(()=>{if(serverGame&&serverGame.phase!=="finished"){updateTurnStatus();updateClaimPanel();updatePrizePanel();updateActionButtons();}},500);
  function renderRoom(data){
    if(!data)return;
    if(serverGame&&serverGame.phase!=="finished"&&!data.game)return; roomPlayers=data.players||[]; serverPlayers=roomPlayers; serverGame=data.game||null; serverHand=data.myHand||[];myClaimActions=data.myClaimActions||[];mySelfActions=data.mySelfActions||[];myMissingSuit=data.myMissingSuit; document.body.classList.toggle("has-game",!!serverGame); document.body.classList.toggle("is-playing",!!serverGame&&serverGame.phase!=="finished"); document.body.classList.toggle("in-round",!!serverGame&&serverGame.phase!=="finished"&&serverGame.players.some(p=>p.id===playerId));
    const info=document.getElementById("tableInfo"); if(info){info.dataset.players=String(roomPlayers.length); info.dataset.status=serverGame&&serverGame.phase!=="finished"?"playing":roomPlayers.length>=4?"full":"waiting";}
    text("infoPlayers",roomPlayers.length+"/4 "+labels[language].players);
    const me=roomPlayers.find(p=>p.id===playerId); if(me){isSeated=true;isReady=!!me.ready;playerBalance=me.balance;}
    const others=roomPlayers.filter(p=>p.id!==playerId);
    [".seat-right",".seat-top",".seat-left"].forEach((sel,i)=>{const seat=document.querySelector(sel);if(!seat)return;const spans=seat.querySelectorAll("span span, small");const other=others[i];if(spans[0]){if(other)spans[0].textContent=other.name;else if(!isSeated)spans[0].innerHTML='<button class="seat-sit" type="button">Sit</button>';else spans[0].textContent="Empty seat";}if(spans[1])spans[1].textContent=other?(serverGame?formatAgc(other.balance):(other.ready?"Ready · ":"")+formatAgc(other.balance)):"";});
    if(serverGame){
      gameStarted=serverGame.phase!=="finished"; isWaitingNextRound=false;
      renderPonds();renderMelds();renderPanels();
      const turnPlayer=serverGame.players[serverGame.turn];
      updateTurnStatus();
      updateClaimPanel();
      if(serverGame.phase==="finished"&&serverGame.results){const sig=serverGame.results.map(r=>r.id+r.delta).join("|");const reason=serverGame.winners&&serverGame.winners.length?serverGame.winners.map(w=>w.name+" Hu "+w.fan+" fan").join(", "):"Wall exhausted, no Hu";const suitNames=["characters","dots","bamboo"];winnerPopup.innerHTML='<button class="result-close" type="button" aria-label="Close result">×</button><strong>Result</strong><small>'+reason+'</small>'+serverGame.results.map(r=>{const tiles=(r.hand||[]).map(t=>{const l=tileLabel(t);return '<span class="tile '+l[2]+'">'+tileMarkup(l)+'</span>';}).join("");const melds=(r.melds||[]).map(m=>m.type+": "+m.tiles.map(t=>{const l=tileLabel(t);return l[0]+l[1];}).join(" ")).join(" · ");const detail="Meld points "+(r.meldPoints||0)+" · Hand fan potential "+(r.fan||0)+" · "+(r.status&&r.status.includes("Hua zhu")?"Ding Que "+suitNames[r.missingSuit]+" still in hand":r.status==="Tenpai"?"One tile from Hu":r.status==="Noten"?"Not one tile from Hu":"Winning hand");return '<div class="result-player"><span>'+r.name+' · '+(r.status||"")+': '+(r.delta>0?"+":"")+formatAgc(r.delta)+'</span><small>'+detail+(melds?" · "+melds:"")+'</small><div class="result-hand">'+tiles+'</div></div>';}).join("");winnerPopup.querySelector(".result-close").addEventListener("click",()=>{resultClosedFor=sig;winnerPopup.hidden=true;});winnerPopup.hidden=resultClosedFor===sig;}else winnerPopup.hidden=true;
      renderHand(); const meGame=serverGame.players.find(p=>p.id===playerId); if(pageMode==="china"&&meGame&&myMissingSuit!=null){const suitNames={zh:["万","筒","条"],en:["characters","dots","bamboo"],ja:["萬子","筒子","索子"]};const left=serverHand.filter(t=>t[0]===myMissingSuit).length;text("handDetail",left?(language==="en"?"Ding Que: discard "+left+" ":language==="ja"?"定欠：あと"+left+"枚 ":"定缺：还剩"+left+"张")+suitNames[language][myMissingSuit]:(language==="en"?"Ding Que cleared: no ":language==="ja"?"定欠完了：":"定缺完成：无")+suitNames[language][myMissingSuit]);}
    } else { gameStarted=false; claimControls.hidden=true; if(discards)discards.innerHTML=""; renderHand(); renderPonds(); renderMelds(); if(data.startAt)showStatus("Starting in "+Math.max(0,Math.ceil((data.startAt-Date.now())/1000))+"s"); }
    updatePrizePanel();updateActionButtons();renderStake(); if(serverGame){const st=serverGame.phase==="finished"?"Round finished":"Playing";text("infoStatus",st);text("panelSeatStatus",st); if(document.body.classList.contains("in-round"))text("seatSouthStatus",st);}
  }
  async function roomRequest(action,extra={}){
    try{
      const response=await fetch("/api/room",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({room:roomId,id:playerId,token:playerToken,action,name:guestName||localStorage.getItem("mahjongAgentId")||"Guest",balance:playerBalance,ready:isReady,...extra})});
      const data=await response.json();
      if(data.playerId&&data.token){playerId=data.playerId;playerToken=data.token;try{sessionStorage.setItem("mahjongPlayerId:"+roomId,playerId);sessionStorage.setItem("mahjongPlayerToken:"+roomId,playerToken);}catch(error){}}
      if(action==="stand"&&!data.error){playerId="";playerToken="";try{sessionStorage.removeItem("mahjongPlayerId:"+roomId);sessionStorage.removeItem("mahjongPlayerToken:"+roomId);}catch(error){}}
      if(data.error==="unauthorized"){playerId="";playerToken="";isSeated=false;isReady=false;try{sessionStorage.removeItem("mahjongPlayerId:"+roomId);sessionStorage.removeItem("mahjongPlayerToken:"+roomId);sessionStorage.removeItem("mahjongBotRoom");}catch(error){}showStatus("Session expired. Press Play vs Bot again.");renderStake();return data;}if(data.error)showStatus(data.error);renderRoom(data); return data;
    }catch(error){return null;}
  }
  async function pollRoom(){
    if(isSeated&&playerId){await roomRequest("heartbeat");return;}
    try{const response=await fetch("/api/room?room="+encodeURIComponent(roomId),{cache:"no-store"});renderRoom(await response.json());}catch(error){}
  }
  window.setInterval(pollRoom,1000);
  document.addEventListener("click",(event)=>{
    if(event.target.closest(".ready-overlay")){const button=document.getElementById("sitButton");if(button&&isSeated&&(!gameStarted||isWaitingNextRound))button.click();}
    if(event.target.closest(".seat-stand")){const button=document.getElementById("standButton");if(button&&isSeated)button.click();}
    if(event.target.closest(".seat-sit")){const button=document.getElementById("sitButton");if(button&&!isSeated)button.click();}
  });

  let bots=[];let botTimer=null;let botBusy=false;
  try{const savedBotRoom=sessionStorage.getItem("mahjongBotRoom");if(savedBotRoom){roomId=savedBotRoom;playerId=sessionStorage.getItem("mahjongPlayerId:"+roomId)||playerId;playerToken=sessionStorage.getItem("mahjongPlayerToken:"+roomId)||playerToken;bots=JSON.parse(sessionStorage.getItem("mahjongBots:"+roomId)||"[]");if(bots.length){isSeated=true;botButton.dataset.playing="1";botButton.textContent="Playing vs Bot";botTimer=window.setInterval(botTick,1600);}}}catch(error){}

  const panelStack=document.createElement("div");panelStack.className="panel-stack";if(stageEl)stageEl.appendChild(panelStack);const deadPanel=document.createElement("div");deadPanel.className="dead-panel";deadPanel.innerHTML="<button type=\"button\">Dead tiles</button><div class=\"dead-list\"></div>";panelStack.appendChild(deadPanel);
  deadPanel.querySelector("button").addEventListener("click",()=>{historyPanel.classList.remove("open");deadPanel.classList.toggle("open");});
  const historyPanel=document.createElement("div");historyPanel.className="history-panel";historyPanel.innerHTML="<button type=\"button\">History</button><div class=\"history-log\"></div>";panelStack.appendChild(historyPanel);
  historyPanel.querySelector("button").addEventListener("click",()=>{deadPanel.classList.remove("open");historyPanel.classList.toggle("open");});
  function renderPanels(){
    deadPanel.querySelector("button").textContent=language==="zh"?"已见牌":language==="ja"?"見えた牌":"Dead tiles";
    historyPanel.querySelector("button").textContent=language==="zh"?"历史":language==="ja"?"履歴":"History";
    const deadList=deadPanel.querySelector(".dead-list");const log=historyPanel.querySelector(".history-log");
    if(!serverGame){deadList.innerHTML="";log.innerHTML="";return;}
    const counts={};const add=t=>{const k=t[0]+":"+t[1];counts[k]=(counts[k]||0)+1;};
    serverGame.discards.forEach(d=>add(d.tile));
    serverGame.players.forEach(pl=>pl.melds.forEach(m=>m.tiles.forEach(add)));
    deadList.innerHTML=Object.keys(counts).sort().map(k=>{const[suit,rank]=k.split(":").map(Number);const tile=tileLabel([suit,rank]);return "<span class=\"dead-item\"><span class=\"tile "+tile[2]+"\">"+tileMarkup(tile)+"</span>"+counts[k]+"/4</span>";}).join("");
    log.innerHTML=(serverGame.history||[]).slice().reverse().map(h=>{const tile=h.tile?tileLabel(h.tile):null;return "<div>"+h.name+" "+h.type+(tile?" "+tile[0]+tile[1]:"")+"</div>";}).join("");
  }
  const botButton=document.createElement("button");botButton.type="button";botButton.className="bot-button";botButton.textContent="Play vs Bot";if(stageEl)stageEl.appendChild(botButton);
  async function botRequest(bot,action,extra={}){try{const r=await fetch("/api/room",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({room:roomId,id:bot.id||"",token:bot.token||"",action,name:bot.name,balance:Math.max(playerBalance,selectedStake||0,100000),ready:true,...extra})});const d=await r.json();if(d.playerId&&d.token){bot.id=d.playerId;bot.token=d.token;}return d;}catch(e){return null;}}
  async function botTick(){if(botBusy)return;botBusy=true;try{for(const bot of bots){const data=await botRequest(bot,"heartbeat");if(!data||!data.game)continue;const g=data.game;if(g.phase==="finished"){const me=data.players.find(p=>p.id===bot.id);if(me&&!me.ready)await botRequest(bot,"ready",{ready:true});continue;}const turn=g.players[g.turn];
    if(g.phase==="discard"&&turn&&turn.id===bot.id){const hu=await botRequest(bot,"hu");if(!hu||hu.error){const me=g.players.find(x=>x.id===bot.id);let idx=(data.myHand||[]).findIndex(t=>me&&t[0]===me.missingSuit);if(idx<0)idx=Math.floor(Math.random()*Math.max(1,(data.myHand||[]).length));await botRequest(bot,"discard",{index:idx});}break;}
    if(g.phase==="claim"&&g.lastDiscard&&g.lastDiscard.by!==bot.id){if(g.claimUntil-Date.now()>3500)continue;const hu=await botRequest(bot,"hu");if(!hu||hu.error)await botRequest(bot,"pass");break;}
  }}finally{botBusy=false;}}
  botButton.addEventListener("click",async()=>{if(bots.length)return;botButton.disabled=true;botButton.textContent="Bots joining...";roomId=roomId+"-bot-"+Math.random().toString(36).slice(2,10);playerId="";playerToken="";isSeated=false;isReady=false;const data=await roomRequest("botGame");if(!data||data.error||!data.bots){botButton.disabled=false;botButton.textContent="Play vs Bot";showStatus(data&&data.error?data.error:"Bot game failed");return;}bots=data.bots;try{sessionStorage.setItem("mahjongBotRoom",roomId);sessionStorage.setItem("mahjongBots:"+roomId,JSON.stringify(bots));}catch(error){}isSeated=true;isReady=true;botButton.dataset.playing="1";botButton.textContent=language==="zh"?"与机器人对战中":language==="ja"?"ボット対戦中":"Playing vs Bot";botTimer=window.setInterval(botTick,1600);pollRoom();});
  pollRoom();
  renderHand();
  renderTableControls();
}
