const labels = {
  zh: {
    brand: "胡了麻将", backHome: "返回首页", backLobby: "返回大厅",
    china: "中国麻将", japan: "日本麻将", global: "全球麻将",
    tables: "张牌桌", players: "位玩家", waiting: "等待玩家", playing: "对局中", full: "已满座",
    points: "积分", fast: "快速桌", normal: "普通桌", relaxed: "休闲桌",
    stakeTitle: "选择最低下注", depositRule: "最低存款 100,000 AGC，无最高上限。", depositRuleText: "存款余额就是玩家用于对局下注的余额。",
    balanceLabel: "玩家存款余额", balanceHelp: "余额必须达到牌桌最低下注，才能入座。", modeStepTitle: "选择玩法",
    chooseStakeFirst: "可以先自由观看。入座前再选择最低下注。", selectedStake: "已选择最低下注", minimumBet: "最低下注",
    balanceTooLow: "存款余额低于最低存款 100,000 AGC。", insufficientBalance: "余额不足，不能入座这个最低下注的牌桌。",
    eligibleToSit: "余额足够，可以入座。", cannotSit: "可以继续观看。入座需要余额达到所选最低下注。",
    chooseStakeToSit: "正在观看。入座前请选择最低下注并存款。", infoStake: "最低下注", infoBalance: "存款余额",
    enterTable: "进入牌桌", watchTable: "观看牌桌",
    lobbyTables: "开放牌桌", lobbyTablesText: "选择一张桌子进入独立页面",
    lobbyPlayers: "大厅玩家", lobbyPlayersText: "原型示例人数",
    tableLead: "这张牌桌拥有自己的完整页面。座位、手牌、弃牌和操作都在同一屏内。",
    infoMode: "玩法", infoTable: "牌桌", infoPlayers: "玩家", infoPoints: "积分", infoPace: "节奏", infoStatus: "状态",
    changeMode: "更换玩法", agentNote: "Agent 只管理玩家的存款和取款。最低存款 100,000 AGC，无最高上限。Agent 不占座位，也不能看牌或出牌。", prototypeNote: "存款与下注规则已经确定。正式存款接口尚未开放，也没有承诺收益。",
    seatNorth: "北方玩家", seatWest: "西方玩家", seatEast: "东方玩家", seatSouth: "你",
    thinking: "思考中", yourTurn: "轮到你出牌", handLabel: "你的手牌",
    discard: "已打出", draw: "摸到新牌",
    sitPlay: "入座（开始）", stand: "站起", balance: "余额", history: "历史记录", depositWithdraw: "存款 / 取款",
    seated: "已入座", standing: "站立观看", seatStatus: "座位状态", nowSeated: "已入座，可以开始对局。", nowStanding: "已站起，正在观看牌桌。",
    historyEntered: "进入牌桌", historySat: "入座", historyStood: "站起", historyDeposit: "存款", historyWithdraw: "取款",
    cashierHelp: "Agent 只管理存款和取款。最低存款 100,000 AGC，无最高上限。", amount: "金额", deposit: "存款", withdraw: "取款",
    depositTooLow: "存款金额至少为 100,000 AGC。", withdrawInvalid: "取款金额必须大于 0 且不能超过余额。", withdrawWhileSeated: "请先站起，再取款。",
    depositDone: "存款已记录到余额。", withdrawDone: "取款已记录，余额已更新。",
    prestigeHost: "私人牌桌礼宾", prestigePriority: "余额、历史与出入款优先服务", prestigeConcierge: "专属存款 / 取款管家",
    minimumPlayers: "最低开局人数", twoPlayers: "2 位真人玩家", ready: "可以开局", waitingOneMore: "等待第 2 位玩家", seatFull: "座位已满，不能入座。请等待空位。", waitingNextRound: "已入座，等待下一局开始。", historySatNextRound: "入座并等待下一局", readyButton: "准备", cancelReady: "取消准备", seatedNotReady: "已入座，尚未准备", readyWaitingOpponent: "已准备，等待对手准备", betPlaced: "最低下注已锁定。按下准备后等待对手。", historyReady: "已准备", historyCancelReady: "取消准备", waitingReady: "等待玩家准备", countdownJoin: "已有 2 位玩家准备。第三、第四位玩家可在倒计时内准备加入", seconds: "秒", roundStarting: "倒计时结束，准备好的玩家开始本局。下一局需要重新准备。", autoStood: "倒计时结束时尚未准备，已自动站起并释放座位。", historyAutoStood: "未准备，自动站起"
  },
  en: {
    brand: "Hu Mahjong", backHome: "Back home", backLobby: "Back to lobby",
    china: "Chinese Mahjong", japan: "Japanese Mahjong", global: "Global Mahjong",
    tables: "tables", players: "players", waiting: "Waiting", playing: "Playing", full: "Full",
    points: "points", fast: "Fast table", normal: "Normal table", relaxed: "Relaxed table",
    stakeTitle: "Choose your minimum bet", depositRule: "Minimum deposit 100,000 AGC, with no maximum.", depositRuleText: "The deposited balance is the balance players wager with.",
    balanceLabel: "Player deposit balance", balanceHelp: "Your balance must cover the table minimum bet before you can sit.", modeStepTitle: "Choose a version",
    chooseStakeFirst: "Browse freely first. Choose a minimum bet before sitting.", selectedStake: "Minimum bet selected", minimumBet: "Minimum bet",
    balanceTooLow: "Deposit balance is below the 100,000 AGC minimum deposit.", insufficientBalance: "Insufficient balance to sit at this minimum bet.",
    eligibleToSit: "Your balance covers this table. You can sit.", cannotSit: "You can keep watching. Sitting requires a balance that covers the selected minimum bet.",
    chooseStakeToSit: "You are watching. Choose a minimum bet and deposit before sitting.", infoStake: "Minimum bet", infoBalance: "Deposit balance",
    enterTable: "Enter table", watchTable: "Watch table",
    lobbyTables: "Open tables", lobbyTablesText: "Choose a table to open its own page",
    lobbyPlayers: "Lobby players", lobbyPlayersText: "Prototype sample count",
    tableLead: "This table has its own full page. Seats, hand, discards, and actions stay on one screen.",
    infoMode: "Mode", infoTable: "Table", infoPlayers: "Players", infoPoints: "Points", infoPace: "Pace", infoStatus: "Status",
    changeMode: "Change mode", agentNote: "The agent only manages player deposits and withdrawals. Minimum deposit 100,000 AGC, with no maximum. It takes no seat and cannot see tiles or make moves.", prototypeNote: "Deposit and wagering rules are set. The live deposit interface is not open yet and no return is promised.",
    seatNorth: "North player", seatWest: "West player", seatEast: "East player", seatSouth: "You",
    thinking: "Thinking", yourTurn: "Your discard", handLabel: "Your hand",
    discard: "Discarded", draw: "Drew a new tile",
    sitPlay: "Sit (Play)", stand: "Stand", balance: "Balance", history: "History", depositWithdraw: "Deposit / Withdraw",
    seated: "Seated", standing: "Standing", seatStatus: "Seat status", nowSeated: "You are seated and ready to play.", nowStanding: "You are standing and watching the table.",
    historyEntered: "Entered table", historySat: "Sat down", historyStood: "Stood up", historyDeposit: "Deposit", historyWithdraw: "Withdraw",
    cashierHelp: "The agent only manages deposits and withdrawals. Minimum deposit 100,000 AGC, with no maximum.", amount: "Amount", deposit: "Deposit", withdraw: "Withdraw",
    depositTooLow: "Deposit amount must be at least 100,000 AGC.", withdrawInvalid: "Withdrawal must be above 0 and cannot exceed your balance.", withdrawWhileSeated: "Stand up before withdrawing.",
    depositDone: "Deposit recorded in your balance.", withdrawDone: "Withdrawal recorded and balance updated.",
    prestigeHost: "Private table host", prestigePriority: "Priority balance, history, and cashier service", prestigeConcierge: "Personal deposit / withdraw concierge",
    minimumPlayers: "Minimum to start", twoPlayers: "2 real players", ready: "Ready to start", waitingOneMore: "Waiting for a second player", seatFull: "All seats are full. You can sit only when a seat opens.", waitingNextRound: "Seated. You will play when the next round starts.", historySatNextRound: "Sat down for the next round", readyButton: "Ready", cancelReady: "Cancel Ready", seatedNotReady: "Seated, not ready", readyWaitingOpponent: "Ready, waiting for opponent", betPlaced: "Minimum bet placed. Press Ready and wait for an opponent.", historyReady: "Ready", historyCancelReady: "Cancelled Ready", waitingReady: "Waiting for players to ready", countdownJoin: "2 players are ready. Players 3 and 4 may ready during the countdown", seconds: "seconds", roundStarting: "Countdown finished. Ready players start this round. Everyone must ready again next round.", autoStood: "Not ready when the countdown ended. You stood automatically and released the seat.", historyAutoStood: "Auto-stood for not readying"
  },
  ja: {
    brand: "胡了麻将", backHome: "ホームへ戻る", backLobby: "ロビーへ戻る",
    china: "中国麻雀", japan: "日本麻雀", global: "世界麻雀",
    tables: "卓", players: "人", waiting: "対局待ち", playing: "対局中", full: "満席",
    points: "点", fast: "早卓", normal: "通常卓", relaxed: "ゆったり卓",
    stakeTitle: "最低ベットを選ぶ", depositRule: "最低入金額は100,000 AGC、上限はありません。", depositRuleText: "入金残高が対局で賭ける残高になります。",
    balanceLabel: "プレイヤーの入金残高", balanceHelp: "席に座るには、卓の最低ベット以上の残高が必要です。", modeStepTitle: "ルールを選ぶ",
    chooseStakeFirst: "まず自由に見学できます。着席前に最低ベットを選んでください。", selectedStake: "選択した最低ベット", minimumBet: "最低ベット",
    balanceTooLow: "入金残高が最低入金額100,000 AGC未満です。", insufficientBalance: "この最低ベットの卓には残高不足で座れません。",
    eligibleToSit: "残高は十分です。席に座れます。", cannotSit: "見学は続けられます。着席には選択した最低ベット以上の残高が必要です。",
    chooseStakeToSit: "見学中です。着席前に最低ベットを選び、入金してください。", infoStake: "最低ベット", infoBalance: "入金残高",
    enterTable: "卓へ入る", watchTable: "卓を見る",
    lobbyTables: "開放中の卓", lobbyTablesText: "卓を選ぶと専用ページが開きます",
    lobbyPlayers: "ロビーの人数", lobbyPlayersText: "試作の表示人数",
    tableLead: "この卓には専用の全画面ページがあります。座席、手牌、捨て牌、操作を一画面で確認できます。",
    infoMode: "ルール", infoTable: "卓", infoPlayers: "人数", infoPoints: "点数", infoPace: "速度", infoStatus: "状態",
    changeMode: "ルールを変更", agentNote: "Agentはプレイヤーの入金と出金を管理するだけです。最低入金額は100,000 AGCで上限はありません。席には座らず、牌を見たり打ったりできません。", prototypeNote: "入出金とベットのルールは決まっています。正式な入金インターフェースはまだ開いておらず、収益の約束もありません。",
    seatNorth: "北のプレイヤー", seatWest: "西のプレイヤー", seatEast: "東のプレイヤー", seatSouth: "あなた",
    thinking: "考え中", yourTurn: "あなたの打牌", handLabel: "あなたの手牌",
    discard: "打牌しました", draw: "新しい牌をツモりました",
    sitPlay: "座る（対局）", stand: "立つ", balance: "残高", history: "履歴", depositWithdraw: "入金 / 出金",
    seated: "着席中", standing: "立って観戦中", seatStatus: "席の状態", nowSeated: "着席しました。対局できます。", nowStanding: "立って卓を観戦しています。",
    historyEntered: "卓に入りました", historySat: "着席しました", historyStood: "立ちました", historyDeposit: "入金", historyWithdraw: "出金",
    cashierHelp: "Agentは入金と出金を管理するだけです。最低入金額は100,000 AGCで上限はありません。", amount: "金額", deposit: "入金", withdraw: "出金",
    depositTooLow: "入金額は100,000 AGC以上にしてください。", withdrawInvalid: "出金額は0より大きく、残高以下にしてください。", withdrawWhileSeated: "出金する前に立ってください。",
    depositDone: "入金を残高に記録しました。", withdrawDone: "出金を記録し、残高を更新しました。",
    prestigeHost: "専属テーブルホスト", prestigePriority: "残高、履歴、入出金の優先サービス", prestigeConcierge: "専属の入金 / 出金コンシェルジュ",
    minimumPlayers: "最低開始人数", twoPlayers: "真人プレイヤー2人", ready: "開始できます", waitingOneMore: "2人目を待っています", seatFull: "満席です。空席が出たときだけ座れます。", waitingNextRound: "着席しました。次の局から対局します。", historySatNextRound: "次の局のために着席しました", readyButton: "準備完了", cancelReady: "準備を取り消す", seatedNotReady: "着席中、未準備", readyWaitingOpponent: "準備完了、相手待ち", betPlaced: "最低ベットを置きました。準備完了を押して相手を待ってください。", historyReady: "準備完了", historyCancelReady: "準備を取り消しました", waitingReady: "プレイヤーの準備待ち", countdownJoin: "2人が準備完了。3人目と4人目はカウントダウン中に準備できます", seconds: "秒", roundStarting: "カウントダウン終了。準備完了のプレイヤーが開始します。次局は全員再び準備が必要です。", autoStood: "カウントダウン終了時に未準備のため、自動で立ち、席を空けました。", historyAutoStood: "未準備のため自動で立ちました"
  }
};

const modes = {
  china: {
    tileCount: "108", center: "胡", actions: ["碰", "杠", "胡"],
    zh: { name: "中国麻将", native: "四川血战到底", lead: "先选择最低下注，再选择四川血战到底牌桌。每张桌子都有自己的完整页面。", tileText: "万、条、筒三门牌", feature: "三家胡", featureText: "第一位胡牌后牌局继续", handDetail: "定缺：筒", rule: "定缺后才能胡牌。没有吃牌，碰和杠决定节奏。", actionStatus: ["碰牌演示", "杠牌演示", "胡牌演示"] },
    en: { name: "Chinese Mahjong", native: "Sichuan Bloody Battle", lead: "Choose a minimum bet first, then a Sichuan Bloody Battle table. Every table opens on its own full page.", tileText: "Characters, bamboo, and dots", feature: "Three winners", featureText: "Play continues after the first hu", handDetail: "Missing suit: dots", rule: "Clear your missing suit before hu. There is no chow, so pung and kong set the pace.", actionStatus: ["Pung preview", "Kong preview", "Hu preview"] },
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
    en: { name: "Global Mahjong", native: "Mahjong Competition Rules", lead: "Choose a minimum bet first, then a Mahjong Competition Rules table. Every table opens on its own full page.", tileText: "Suits, honours, and flowers", feature: "8 fan minimum", featureText: "Build enough fan before winning", handDetail: "Minimum: 8 fan", rule: "All 144 tiles are in play. A win needs at least 8 fan, and flower fan does not count toward the minimum.", actionStatus: ["Pung preview", "Kong preview", "Hu preview"] },
    ja: { name: "世界麻雀", native: "国際競技ルール", lead: "まず最低ベットを選び、次に国際競技ルールの卓を選んでください。各卓は専用の全画面ページで開きます。", tileText: "数牌、字牌、花牌", feature: "8翻から和了", featureText: "翻数を満たしてから和了する", handDetail: "和了条件：8翻", rule: "花牌を含む144枚を使います。和了には最低8翻が必要で、花牌の翻は条件に数えません。", actionStatus: ["ポンの表示", "カンの表示", "和了の表示"] }
  }
};

let language = "zh";
const pageMode = document.body.dataset.mode || "china";
const pageType = document.body.dataset.page || "lobby";
const stakeTiers = [10000, 50000, 100000, 500000, 1000000, 5000000, 10000000];
const playerCounts = {
  china: [6, 5, 4, 3, 2, 2, 1],
  japan: [5, 5, 5, 3, 2, 2, 1],
  global: [7, 4, 4, 3, 2, 2, 1]
};
function modePlayerTotal(mode) { return playerCounts[mode].reduce((sum, count) => sum + count, 0); }
const initialParams = new URLSearchParams(window.location.search);
let selectedStake = stakeTiers.includes(Number(initialParams.get("stake"))) ? Number(initialParams.get("stake")) : null;
let playerBalance = Number(initialParams.get("balance")) || (() => {
  try { return Number(localStorage.getItem("mahjongPlayerBalance")) || 100000; } catch (error) { return 100000; }
})();
if (initialParams.get("balance")) { try { localStorage.setItem("mahjongPlayerBalance", String(playerBalance)); } catch (error) {} }
playerBalance = Math.max(0, Math.floor(playerBalance));
let isSeated = false;
let guestName = initialParams.get("guest") || "";
let isReady = false;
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
  if (!eligible || !hasEmptySeat) { isSeated = false; isReady = false; lockedBet = 0; isWaitingNextRound = false; }
  document.body.classList.toggle("is-seated", isSeated);
  document.body.classList.toggle("is-standing", !isSeated);
  document.body.classList.toggle("waiting-next-round", isSeated && isWaitingNextRound);
  document.body.classList.toggle("not-ready", isSeated && !isReady);
  document.body.classList.toggle("is-ready", isSeated && isReady);
  document.body.classList.toggle("seat-full", !hasEmptySeat);
  const sitButton = document.getElementById("sitButton");
  const standButton = document.getElementById("standButton");
  if (sitButton) {
    sitButton.disabled = !eligible || !hasEmptySeat;
    sitButton.textContent = isSeated ? (isReady ? copy.cancelReady : copy.readyButton) : copy.sitPlay;
  }
  if (standButton) standButton.disabled = !isSeated;
  text("seatSouthStatus", isSeated ? (isReady ? copy.readyWaitingOpponent : copy.seatedNotReady) : copy.standing);
  text("panelBalance", formatAgc(playerBalance));
  text("panelStake", selectedStake ? formatAgc(selectedStake) : "10K-10M AGC");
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
  50000: { level: "gold", zh: ["黄金 VIP", "黄金贵宾礼遇，入座、余额与出入款都有专人照应。"], en: ["Gold VIP", "Gold VIP courtesy, with personal care for seating, balance, and cashier service."], ja: ["ゴールドVIP", "ゴールドVIPの礼遇で、着席、残高、入出金まで丁寧に支えます。"] },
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
    if (stake) stake.textContent = copy.minimumBet + " " + (selectedStake ? formatAgc(selectedStake) : "10K-10M AGC");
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
    text("infoStake", selectedStake ? formatAgc(selectedStake) : "10K-10M AGC");
    text("infoBalance", formatAgc(playerBalance));
    const info = document.getElementById("tableInfo");
    if (info) info.dataset.players = isSeated ? "1" : "0";
    text("infoPlayers", (isSeated ? 1 : 0) + "/4 " + copy.players);
    text("infoStatus", tableStatusText(isSeated ? 1 : 0, "waiting"));
    [".seat-top", ".seat-left", ".seat-right"].forEach((selector) => {
      const seat = document.querySelector(selector);
      if (!seat) return;
      seat.classList.add("bot-empty");
      const labelsInSeat = seat.querySelectorAll("span span, small");
      if (labelsInSeat[0]) labelsInSeat[0].textContent = language === "ja" ? "空席" : language === "zh" ? "空座" : "Empty seat";
      if (labelsInSeat[1]) labelsInSeat[1].textContent = "";
    });
    const discardsNode = document.getElementById("discards");
    if (discardsNode) discardsNode.innerHTML = "";
    document.querySelectorAll(".wall, .actions, .hand-zone").forEach((node) => { node.style.display = "none"; });
    const hasEmptySeat = true;
    const note = document.getElementById("eligibilityNote");
    if (note) {
      note.className = "eligibility-note " + (eligible && hasEmptySeat ? "eligible" : "blocked");
      note.textContent = !hasEmptySeat ? copy.seatFull : countdownSeconds > 0 ? copy.countdownJoin + ": " + countdownSeconds + " " + copy.seconds : isSeated ? (isReady ? copy.readyWaitingOpponent : copy.betPlaced + " " + formatAgc(lockedBet)) : eligible ? copy.eligibleToSit : selectedStake ? copy.cannotSit : copy.chooseStakeToSit;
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
    document.querySelectorAll("[data-action]").forEach((button, index) => {
      button.textContent = mode.actions[index];
      button.setAttribute("aria-label", mode.actions[index]);
      button.classList.toggle("compact", mode.actions[index].length > 1);
    });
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
  const guestPanel = document.createElement("section");
  guestPanel.className = "table-panel guest-panel";
  guestPanel.innerHTML = '<h2>Play as Guest</h2><label class="cashier-label" for="guestName">Name</label><div class="balance-input"><input id="guestName" type="text" maxlength="24" placeholder="Your name" autocomplete="nickname"></div><label class="cashier-label" for="guestAgc">AGC amount</label><div class="balance-input"><input id="guestAgc" type="number" min="100000" step="10000" value="500000000" inputmode="numeric"><span>AGC</span></div><div class="cashier-actions"><button class="table-control primary" id="guestEnter" type="button">Enter Table</button></div><p class="cashier-note" id="guestNote" role="status" aria-live="polite"></p>';
  const controlsNode = document.querySelector(".table-controls");
  if (controlsNode) controlsNode.before(guestPanel);
  const guestNameInput = document.getElementById("guestName");
  const guestAgcInput = document.getElementById("guestAgc");
  if (guestNameInput && guestName) guestNameInput.value = guestName;
  if (guestAgcInput) guestAgcInput.value = String(playerBalance);
  function applyGuest() {
    const name = guestNameInput ? guestNameInput.value.trim() : "";
    const amount = Math.floor(Number(guestAgcInput && guestAgcInput.value) || 0);
    const note = document.getElementById("guestNote");
    if (!name) { if (note) note.textContent = "Enter your name first."; return false; }
    if (amount < 100000) { if (note) note.textContent = "Minimum AGC amount is 100,000."; return false; }
    guestName = name;
    playerBalance = amount;
    try { localStorage.setItem("mahjongPlayerBalance", String(playerBalance)); localStorage.setItem("mahjongGuestName", guestName); } catch (error) {}
    const seatName = document.querySelector(".seat-bottom span span");
    if (seatName) seatName.textContent = guestName;
    if (note) note.textContent = guestName + " entered with " + formatAgc(playerBalance) + ".";
    renderStake();
    return true;
  }
  const guestEnter = document.getElementById("guestEnter");
  if (guestEnter) guestEnter.addEventListener("click", applyGuest);
  const sitButton = document.getElementById("sitButton");
  const standButton = document.getElementById("standButton");
  if (sitButton) sitButton.addEventListener("click", () => {
    const info = document.getElementById("tableInfo");
    const seatedPlayers = info ? Number(info.dataset.players || 0) : 0;
    if (!guestName && !applyGuest()) return;
    if (!isEligible() || seatedPlayers >= 4) return;
    if (isSeated) {
      isReady = !isReady;
      tableHistory.push({ key: isReady ? "historyReady" : "historyCancelReady" });
      renderStake();
      roomRequest("ready");
      if (isReady) startCountdown();
      else showStatus(labels[language].seatedNotReady);
      return;
    }
    isSeated = true;
    isReady = false;
    lockedBet = selectedStake;
    isWaitingNextRound = Boolean(info && ["playing", "full"].includes(info.dataset.status));
    tableHistory.push({ key: isWaitingNextRound ? "historySatNextRound" : "historySat", amount: lockedBet });
    renderStake();
    roomRequest("sit");
    showStatus(labels[language].betPlaced + " " + formatAgc(lockedBet));
  });
  if (standButton) standButton.addEventListener("click", () => {
    if (!isSeated) return;
    isSeated = false;
    isReady = false;
    lockedBet = 0;
    countdownSeconds = 0;
    if (countdownTimer) { window.clearInterval(countdownTimer); countdownTimer = null; }
    isWaitingNextRound = false;
    tableHistory.push({ key: "historyStood" });
    renderStake();
    roomRequest("stand");
    showStatus(labels[language].nowStanding);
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
  function cashierAmount() {
    const input = document.getElementById("cashierAmount");
    return Math.max(0, Math.floor(Number(input && input.value) || 0));
  }
  function setCashierNote(message) {
    text("cashierNote", message);
    showStatus(message);
  }
  function saveBalance() {
    try { localStorage.setItem("mahjongPlayerBalance", String(playerBalance)); } catch (error) {}
    updateUrl();
    renderStake();
  }
  const depositButton = document.getElementById("depositButton");
  const withdrawButton = document.getElementById("withdrawButton");
  if (depositButton) depositButton.addEventListener("click", () => {
    const amount = cashierAmount();
    if (amount < 100000) { setCashierNote(labels[language].depositTooLow); return; }
    playerBalance += amount;
    tableHistory.push({ key: "historyDeposit", amount });
    saveBalance();
    setCashierNote(labels[language].depositDone);
  });
  if (withdrawButton) withdrawButton.addEventListener("click", () => {
    const amount = cashierAmount();
    if (isSeated) { setCashierNote(labels[language].withdrawWhileSeated); return; }
    if (amount <= 0 || amount > playerBalance) { setCashierNote(labels[language].withdrawInvalid); return; }
    playerBalance -= amount;
    tableHistory.push({ key: "historyWithdraw", amount });
    saveBalance();
    setCashierNote(labels[language].withdrawDone);
  });

  const roomId = window.location.pathname.replace(/^\//, "").replace(/\.html$/, "") + "-" + (selectedStake || 0);
  let playerId = "";
  try {
    playerId = localStorage.getItem("mahjongPlayerId") || "";
    if (!playerId) { playerId = "p-" + Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem("mahjongPlayerId", playerId); }
  } catch (error) { playerId = "p-" + Math.random().toString(36).slice(2); }
  let roomPlayers = [];
  function renderRoom() {
    const others = roomPlayers.filter((player) => player.id !== playerId);
    const selectors = [".seat-right", ".seat-top", ".seat-left"];
    selectors.forEach((selector, index) => {
      const seat = document.querySelector(selector);
      if (!seat) return;
      const player = others[index];
      seat.classList.toggle("bot-empty", !player);
      seat.classList.toggle("bot-ready", Boolean(player && player.ready));
      const labelsInSeat = seat.querySelectorAll("span span, small");
      if (labelsInSeat[0]) labelsInSeat[0].textContent = player ? player.name : "Empty seat";
      if (labelsInSeat[1]) labelsInSeat[1].textContent = player ? (player.ready ? "Ready" : "Seated, not ready") + " · " + formatAgc(player.balance) : "";
    });
    const count = roomPlayers.length;
    const info = document.getElementById("tableInfo");
    if (info) info.dataset.players = String(count);
    text("infoPlayers", count + "/4 " + labels[language].players);
    text("infoStatus", tableStatusText(count, "waiting"));
  }
  async function roomRequest(action) {
    try {
      const response = await fetch("/api/room", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ room: roomId, id: playerId, action, name: guestName, balance: playerBalance, ready: isReady }) });
      const data = await response.json();
      if (Array.isArray(data.players)) { roomPlayers = data.players; renderRoom(); }
      return data;
    } catch (error) { return null; }
  }
  async function pollRoom() {
    try {
      const response = await fetch("/api/room?room=" + encodeURIComponent(roomId), { cache: "no-store" });
      const data = await response.json();
      if (Array.isArray(data.players)) { roomPlayers = data.players; renderRoom(); }
    } catch (error) {}
  }
  window.setInterval(() => { if (isSeated) roomRequest("heartbeat"); else pollRoom(); }, 2000);
  pollRoom();
  const simulatorCopy = {
    zh: { start: "启动机器人模拟", stop: "停止模拟", title: "机器人模拟记录", empty: "空座", seated: "已入座", bet: "已下注", ready: "已准备", notReady: "未准备", countdown: "2 位机器人已准备，倒计时", joined: "在倒计时中入座并准备", autoStand: "未准备，自动站起", startRound: "本局开始", discard: "打出", pung: "碰", kong: "杠", hu: "胡了", wins: "获胜", pays: "支付", next: "下一局所有机器人重新准备" },
    en: { start: "Start Bot Simulator", stop: "Stop Simulator", title: "Bot simulator log", empty: "Empty seat", seated: "Seated", bet: "bet placed", ready: "Ready", notReady: "Not ready", countdown: "2 bots ready. Countdown", joined: "sat and readied during countdown", autoStand: "not ready, auto-stood", startRound: "Round started", discard: "discards", pung: "Pung", kong: "Kong", hu: "Hu", wins: "wins", pays: "pays", next: "Next round: every bot must ready again" },
    ja: { start: "ボットシミュレーター開始", stop: "シミュレーター停止", title: "ボットシミュレーター記録", empty: "空席", seated: "着席", bet: "ベット済み", ready: "準備完了", notReady: "未準備", countdown: "ボット2人が準備完了。カウントダウン", joined: "カウントダウン中に着席して準備完了", autoStand: "未準備のため自動で立ちました", startRound: "局開始", discard: "捨て牌", pung: "ポン", kong: "カン", hu: "和了", wins: "勝利", pays: "支払い", next: "次局は全ボットが再び準備します" }
  };
  const simControls = document.querySelector(".table-controls");
  const simButton = document.createElement("button");
  simButton.type = "button";
  simButton.className = "table-control primary wide simulator-button";
  simButton.id = "simulatorButton";
  const simPanel = document.createElement("section");
  simPanel.className = "table-panel simulator-panel";
  simPanel.innerHTML = '<h2 id="simulatorTitle"></h2><ol class="simulator-log" id="simulatorLog"></ol>';
  if (simControls) {
    // Simulator UI removed: tables start empty for real players.
  }
  const winnerPopup = document.createElement("div");
  winnerPopup.className = "winner-popup";
  winnerPopup.hidden = true;
  const bigTable = document.querySelector(".big-table");
  if (bigTable) bigTable.appendChild(winnerPopup);
  let simRunning = false;
  let simBalances = {};
  let simSeated = [];
  let simTimers = [];
  function simText() { return simulatorCopy[language] || simulatorCopy.en; }
  function simLater(fn, delay) { const id = window.setTimeout(fn, delay); simTimers.push(id); return id; }
  function simLog(message) {
    const log = document.getElementById("simulatorLog");
    if (!log) return;
    const item = document.createElement("li");
    item.textContent = message;
    log.prepend(item);
    while (log.children.length > 14) log.lastChild.remove();
    showStatus(message);
  }
  function setBotSeat(selector, name, statusText, state) {
    const seat = document.querySelector(selector);
    if (!seat) return;
    seat.classList.toggle("active", state === "turn");
    seat.classList.toggle("bot-ready", state === "ready");
    seat.classList.toggle("bot-empty", state === "empty");
    const labelsInSeat = seat.querySelectorAll("span span, small");
    if (labelsInSeat[0]) labelsInSeat[0].textContent = name;
    if (labelsInSeat[1]) labelsInSeat[1].textContent = statusText + (simBalances[name] !== undefined ? " · " + formatAgc(simBalances[name]) : "");
  }
  function showDelta(selector, delta) {
    const seat = document.querySelector(selector);
    if (!seat) return;
    seat.querySelectorAll(".delta-badge").forEach((node) => node.remove());
    const badge = document.createElement("span");
    badge.className = "delta-badge " + (delta > 0 ? "positive" : delta < 0 ? "negative" : "zero");
    badge.textContent = (delta > 0 ? "+" : delta < 0 ? "-" : "") + formatAgc(Math.abs(delta));
    seat.appendChild(badge);
  }
  function clearDeltas() { document.querySelectorAll(".delta-badge").forEach((node) => node.remove()); }
  function randomTile() {
    const ranks = ["一","二","三","四","五","六","七","八","九"];
    const suits = [["万","red"],["条","green"],["筒","blue"]];
    const suit = suits[Math.floor(Math.random() * suits.length)];
    return [ranks[Math.floor(Math.random() * ranks.length)], suit[0], suit[1]];
  }
  function stopSimulator() {
    simRunning = false;
    simTimers.forEach((id) => window.clearTimeout(id));
    simTimers = [];
    simButton.textContent = simText().start;
  }
  function runSimulatorRound(round) {
    if (!simRunning) return;
    const copy = simText();
    const stake = selectedStake || 10000;
    if (discards) discards.innerHTML = "";
    winnerPopup.hidden = true;
    clearDeltas();
    simLog("Round " + round + " · " + formatAgc(stake));
    if (simSeated.length) {
      readyPhase(round, stake);
      return;
    }
    const bots = [
      { selector: ".seat-right", name: "Bot Mei" },
      { selector: ".seat-top", name: "Bot Ken" },
      { selector: ".seat-left", name: "Bot Lin" },
      { selector: ".seat-bottom", name: "Bot Tao" }
    ];
    setBotSeat(".seat-right", copy.empty, "", "empty");
    setBotSeat(".seat-top", copy.empty, "", "empty");
    setBotSeat(".seat-left", copy.empty, "", "empty");
    setBotSeat(".seat-bottom", copy.empty, "", "empty");
    simLater(() => {
      setBotSeat(bots[0].selector, bots[0].name, copy.seated + " · " + copy.bet + " " + formatAgc(stake), "seated");
      simLog(bots[0].name + " " + copy.seated + " · " + formatAgc(stake));
    }, 700);
    simLater(() => {
      setBotSeat(bots[0].selector, bots[0].name, copy.ready, "ready");
      simLog(bots[0].name + " " + copy.ready);
    }, 1500);
    simLater(() => {
      setBotSeat(bots[1].selector, bots[1].name, copy.seated + " · " + copy.notReady, "seated");
      simLog(bots[1].name + " " + copy.seated + " · " + copy.notReady);
    }, 2300);
    simLater(() => {
      setBotSeat(bots[2].selector, bots[2].name, copy.seated + " · " + copy.bet + " " + formatAgc(stake), "seated");
      simLog(bots[2].name + " " + copy.seated + " · " + formatAgc(stake));
    }, 3100);
    simLater(() => {
      setBotSeat(bots[2].selector, bots[2].name, copy.ready, "ready");
      simLog(bots[2].name + " " + copy.ready);
      let count = 5;
      const tick = () => {
        if (!simRunning) return;
        if (count > 0) {
          if (count === 3) {
            setBotSeat(bots[3].selector, bots[3].name, copy.ready, "ready");
            simLog(bots[3].name + " " + copy.joined);
          }
          simLog(copy.countdown + ": " + count);
          count -= 1;
          simLater(tick, 800);
          return;
        }
        setBotSeat(bots[1].selector, copy.empty, "", "empty");
        simLog(bots[1].name + " " + copy.autoStand);
        simSeated = [bots[0], bots[2], bots[3]];
        simLater(() => playBotTurns(round, simSeated.slice(), stake), 900);
      };
      tick();
    }, 3900);
  }
  function readyPhase(round, stake) {
    const copy = simText();
    const seated = simSeated.slice();
    seated.forEach((bot) => setBotSeat(bot.selector, bot.name, copy.seated + " · " + copy.notReady, "seated"));
    const chosenNotReady = seated[round % seated.length];
    const notReadyBots = seated.filter((bot) => bot === chosenNotReady || simBalances[bot.name] < stake);
    const readyBots = seated.filter((bot) => !notReadyBots.includes(bot));
    readyBots.forEach((bot, index) => {
      simLater(() => {
        setBotSeat(bot.selector, bot.name, copy.ready, "ready");
        simLog(bot.name + " " + copy.ready);
      }, 700 + index * 700);
    });
    simLater(() => {
      const selectors = [".seat-right", ".seat-top", ".seat-left", ".seat-bottom"];
      const emptySelectors = selectors.filter((selector) => !readyBots.some((bot) => bot.selector === selector));
      const pool = ["Bot Ken", "Bot Ryu", "Bot Ana", "Bot Mei", "Bot Lin", "Bot Tao"];
      const usedNames = new Set(readyBots.map((bot) => bot.name));
      const replacements = emptySelectors.map((selector) => {
        const name = pool.find((candidate) => simBalances[candidate] >= stake && !usedNames.has(candidate));
        if (name) usedNames.add(name);
        return { selector, name };
      }).filter((bot) => bot.name);
      let count = 5;
      const tick = () => {
        if (!simRunning) return;
        if (count > 0) {
          if (count === 3) replacements.forEach((replacement) => {
            setBotSeat(replacement.selector, replacement.name, copy.seated + " · " + copy.bet + " " + formatAgc(stake), "seated");
            simLog(replacement.name + " " + copy.seated + " · " + formatAgc(stake));
          });
          if (count === 2) replacements.forEach((replacement) => {
            setBotSeat(replacement.selector, replacement.name, copy.ready, "ready");
            simLog(replacement.name + " " + copy.ready);
          });
          simLog(copy.countdown + ": " + count);
          count -= 1;
          simLater(tick, 800);
          return;
        }
        notReadyBots.forEach((bot) => {
          if (!replacements.some((replacement) => replacement.selector === bot.selector)) setBotSeat(bot.selector, copy.empty, "", "empty");
          simLog(bot.name + " " + copy.autoStand);
        });
        simSeated = readyBots.concat(replacements);
        simLater(() => playBotTurns(round, simSeated.slice(), stake), 900);
      };
      tick();
    }, 700 + readyBots.length * 700);
  }
  function playBotTurns(round, players, stake) {
    if (!simRunning) return;
    const copy = simText();
    simLog(copy.startRound + " · " + players.map((p) => p.name).join(" vs "));
    let turn = 0;
    const totalTurns = 16;
    const step = () => {
      if (!simRunning) return;
      const player = players[turn % players.length];
      players.forEach((p) => setBotSeat(p.selector, p.name, copy.ready, p === player ? "turn" : "ready"));
      const tile = randomTile();
      if (discards) {
        const node = document.createElement("span");
        node.className = "tile " + tile[2] + " discard-pop";
        node.innerHTML = tileMarkup(tile);
        discards.appendChild(node);
        while (discards.children.length > 18) discards.firstChild.remove();
      }
      let action = copy.discard + " " + tile[0] + tile[1];
      if (turn === 5) action += " · " + copy.pung;
      if (turn === 10) action += " · " + copy.kong;
      simLog(player.name + " " + action);
      turn += 1;
      if (turn < totalTurns) {
        simLater(step, 850);
      } else {
        const shuffled = players.slice().sort(() => Math.random() - 0.5);
        const winners = shuffled.slice(0, 2);
        const loser = shuffled[2];
        const deltas = {}; players.forEach((p) => { deltas[p.name] = 0; });
        const rawLines = winners.map((winner) => {
          const fan = 1 + Math.floor(Math.random() * 3);
          return { winner, fan, rawAmount: stake * fan };
        });
        const rawTotal = rawLines.reduce((sum, item) => sum + item.rawAmount, 0);
        const payable = Math.min(rawTotal, Math.max(0, simBalances[loser.name]));
        const winnerLines = rawLines.map((item) => {
          const amount = rawTotal ? Math.floor(payable * item.rawAmount / rawTotal) : 0;
          deltas[item.winner.name] += amount;
          return { winner: item.winner, fan: item.fan, amount };
        });
        deltas[loser.name] -= winnerLines.reduce((sum, item) => sum + item.amount, 0);
        Object.keys(deltas).forEach((name) => { simBalances[name] += deltas[name]; });
const allBots = players.slice();
        allBots.forEach((bot) => {
          const line = winnerLines.find((item) => item.winner.name === bot.name);
          setBotSeat(bot.selector, bot.name, line ? copy.hu + " · " + line.fan + " fan" : bot.name === loser.name ? copy.pays : copy.seated, line ? "ready" : "seated");
          showDelta(bot.selector, deltas[bot.name]);
        });
        winnerPopup.innerHTML = "<strong>胡 " + winnerLines.map((item) => item.winner.name).join(" · ") + "</strong>" +
          winnerLines.map((item) => "<span>" + item.winner.name + " +" + formatAgc(item.amount) + " · " + item.fan + " fan</span>").join("") +
          allBots.map((bot) => "<small>" + bot.name + ": " + (deltas[bot.name] > 0 ? "+" : deltas[bot.name] < 0 ? "-" : "") + formatAgc(Math.abs(deltas[bot.name])) + " · " + formatAgc(simBalances[bot.name]) + "</small>").join("");
        winnerPopup.hidden = false;
        simLog(winnerLines.map((item) => item.winner.name + " +" + formatAgc(item.amount)).join(" · ") + " · " + loser.name + " -" + formatAgc(Math.abs(deltas[loser.name])));
        simLater(() => {
          simLog(copy.next);
          runSimulatorRound(round + 1);
        }, 2600);
      }
    };
    simLater(step, 700);
  }
  function refreshSimulatorLabels() {
    simButton.textContent = simRunning ? simText().stop : simText().start;
    text("simulatorTitle", simText().title);
  }
  simButton.addEventListener("click", () => {
    if (simRunning) { stopSimulator(); return; }
    simRunning = true;
    simSeated = [];
    const baseStake = selectedStake || 10000;
    simBalances = { "Bot Mei": baseStake * 50, "Bot Ken": baseStake * 30, "Bot Lin": baseStake * 75, "Bot Tao": baseStake * 100, "Bot Ryu": baseStake * 60, "Bot Ana": baseStake * 85 };
    refreshSimulatorLabels();
    const log = document.getElementById("simulatorLog");
    if (log) log.innerHTML = "";
    runSimulatorRound(1);
  });
  refreshSimulatorLabels();
  renderHand();
  renderTableControls();
}
