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
    simControls.appendChild(simButton);
    simControls.after(simPanel);
  }
  let simRunning = false;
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
    if (labelsInSeat[1]) labelsInSeat[1].textContent = statusText;
  }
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
    const bots = [
      { selector: ".seat-right", name: "Bot Mei" },
      { selector: ".seat-top", name: "Bot Ken" },
      { selector: ".seat-left", name: "Bot Lin" }
    ];
    if (discards) discards.innerHTML = "";
    setBotSeat(".seat-right", copy.empty, "", "empty");
    setBotSeat(".seat-top", copy.empty, "", "empty");
    setBotSeat(".seat-left", copy.empty, "", "empty");
    simLog("Round " + round + " · " + formatAgc(stake));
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
          simLog(copy.countdown + ": " + count);
          count -= 1;
          simLater(tick, 800);
          return;
        }
        setBotSeat(bots[1].selector, copy.empty, "", "empty");
        simLog(bots[1].name + " " + copy.autoStand);
        simLater(() => playBotTurns(round, [bots[0], bots[2]], stake), 900);
      };
      tick();
    }, 3900);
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
        const winner = players[Math.floor(Math.random() * players.length)];
        const loser = players.find((p) => p !== winner);
        const fan = 2 + Math.floor(Math.random() * 4);
        setBotSeat(winner.selector, winner.name, copy.hu + " · " + fan + " fan", "ready");
        simLog(winner.name + " " + copy.hu + " · " + fan + " fan · " + loser.name + " " + copy.pays + " " + formatAgc(stake * fan));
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
    refreshSimulatorLabels();
    const log = document.getElementById("simulatorLog");
    if (log) log.innerHTML = "";
    runSimulatorRound(1);
  });
  refreshSimulatorLabels();
