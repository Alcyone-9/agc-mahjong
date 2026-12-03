#!/usr/bin/env python3
from pathlib import Path

ROOT = Path(__file__).resolve().parent

MODES = {
    "china": {
        "title": "中国麻将 · 四川血战到底",
        "name": "中国麻将",
        "native": "四川血战到底",
        "lead": "选择一张四川血战到底牌桌。每张桌子都有自己的完整页面。",
        "center": "胡",
        "tables": [
            ("青城桌", "Qingcheng Table", "青城卓", 3, 100, "normal", "waiting"),
            ("锦江桌", "Jinjiang Table", "錦江卓", 2, 100, "fast", "waiting"),
            ("熊猫桌", "Panda Table", "パンダ卓", 4, 200, "normal", "playing"),
            ("茶馆桌", "Teahouse Table", "茶館卓", 1, 100, "relaxed", "waiting"),
            ("火锅桌", "Hotpot Table", "火鍋卓", 3, 500, "fast", "waiting"),
            ("巴蜀桌", "Bashu Table", "巴蜀卓", 4, 500, "normal", "full"),
            ("天府桌", "Tianfu Table", "天府卓", 2, 1000, "normal", "waiting"),
            ("宽窄桌", "Kuanzhai Table", "寛窄卓", 4, 1000, "fast", "playing"),
        ],
    },
    "japan": {
        "title": "日本麻将 · 立直麻将",
        "name": "日本麻将",
        "native": "立直麻将",
        "lead": "选择一张立直麻将牌桌。每张桌子都有自己的完整页面。",
        "center": "和",
        "tables": [
            ("樱花桌", "Sakura Table", "桜卓", 3, 100, "normal", "waiting"),
            ("富士桌", "Fuji Table", "富士卓", 2, 100, "fast", "waiting"),
            ("江户桌", "Edo Table", "江戸卓", 4, 200, "normal", "playing"),
            ("京都桌", "Kyoto Table", "京都卓", 1, 100, "relaxed", "waiting"),
            ("大阪桌", "Osaka Table", "大阪卓", 3, 500, "fast", "waiting"),
            ("雪桌", "Snow Table", "雪卓", 4, 500, "normal", "full"),
            ("月桌", "Moon Table", "月卓", 2, 1000, "normal", "waiting"),
            ("星桌", "Star Table", "星卓", 4, 1000, "fast", "playing"),
        ],
    },
    "global": {
        "title": "全球麻将 · 国际竞赛规则",
        "name": "全球麻将",
        "native": "国际竞赛规则",
        "lead": "选择一张国际竞赛规则牌桌。每张桌子都有自己的完整页面。",
        "center": "和",
        "tables": [
            ("阿特拉斯桌", "Atlas Table", "アトラス卓", 3, 100, "normal", "waiting"),
            ("子午线桌", "Meridian Table", "子午線卓", 2, 100, "fast", "waiting"),
            ("和谐桌", "Harmony Table", "調和卓", 4, 200, "normal", "playing"),
            ("极光桌", "Aurora Table", "オーロラ卓", 1, 100, "relaxed", "waiting"),
            ("太平洋桌", "Pacific Table", "太平洋卓", 3, 500, "fast", "waiting"),
            ("大西洋桌", "Atlantic Table", "大西洋卓", 4, 500, "normal", "full"),
            ("巅峰桌", "Summit Table", "サミット卓", 2, 1000, "normal", "waiting"),
            ("地平线桌", "Horizon Table", "ホライズン卓", 4, 1000, "fast", "playing"),
        ],
    },
}

STATUS_ZH = {"waiting": "等待玩家", "playing": "对局中", "full": "已满座"}
PACE_ZH = {"fast": "快速桌", "normal": "普通桌", "relaxed": "休闲桌"}
SEAT_ORDER = ["south", "east", "north", "west"]
SEAT_GLYPH = {"north": "北", "south": "南", "west": "西", "east": "东"}
STAKE_TIERS = [10000, 50000, 100000, 500000, 1000000, 5000000, 10000000]
STAKE_LABELS = {10000: "10K", 50000: "50K", 100000: "100K", 500000: "500K", 1000000: "1M", 5000000: "5M", 10000000: "10M"}


def stake_panel():
    buttons = "".join(
        f'<button class="stake-option" type="button" data-stake="{value}" aria-pressed="false">{STAKE_LABELS[value]}<small>AGC</small></button>'
        for value in STAKE_TIERS
    )
    return f"""      <section class="stake-panel" id="stakePanel" aria-label="Minimum bet">
        <h2 class="step-label"><span>1</span><span data-i18n="stakeTitle">选择最低下注</span></h2>
        <p><strong data-i18n="depositRule">最低存款 100,000 AGC，无最高上限。</strong> <span data-i18n="depositRuleText">存款余额就是玩家用于对局下注的余额。</span></p>
        <div class="balance-row">
          <label for="playerBalance"><span data-i18n="balanceLabel">玩家存款余额</span><small data-i18n="balanceHelp">余额必须达到牌桌最低下注，才能入座。</small></label>
          <div class="balance-input"><input id="playerBalance" type="number" min="100000" step="10000" value="100000" inputmode="numeric" aria-label="Player deposit balance"><span>AGC</span></div>
        </div>
        <div class="stake-options" role="group" aria-label="Minimum bet">{buttons}</div>
        <p class="stake-selected" id="stakeSelected">请先选择最低下注，再选择玩法和牌桌。</p>
      </section>"""


def header(back_href, back_key, back_text):
    return f'''  <header>
    <div class="wrap nav">
      <a class="brand" href="index.html" aria-label="胡了麻将">
        <span class="brand-tile" aria-hidden="true">胡</span>
        <span><span data-i18n="brand">胡了麻将</span><small>REAL PLAYER MAHJONG</small></span>
      </a>
      <div class="nav-actions">
        <a class="back-link" href="{back_href}" data-preserve-stake data-i18n="{back_key}">{back_text}</a>
        <div class="lang" role="group" aria-label="Language">
          <button type="button" data-lang="zh" aria-pressed="true">中文</button>
          <button type="button" data-lang="en" aria-pressed="false">EN</button>
          <button type="button" data-lang="ja" aria-pressed="false">日本語</button>
        </div>
      </div>
    </div>
  </header>'''


def mini_seats(players):
    occupied = set(SEAT_ORDER[:players])
    return "\n              ".join(
        f'<span class="mini-seat {seat}{" occupied" if seat in occupied else ""}">{SEAT_GLYPH[seat]}</span>'
        for seat in ["north", "west", "east", "south"]
    )


def lobby_page(mode, data):
    cards = []
    for index, (zh, en, ja, players, points, pace, status) in enumerate(data["tables"], 1):
        href = f"{mode}-table-{index:02d}.html"
        enter = "进入牌桌" if status == "waiting" else "观看牌桌"
        cards.append(f'''        <article class="table-card" data-name-zh="{zh}" data-name-en="{en}" data-name-ja="{ja}" data-players="{players}" data-points="{points}" data-pace="{pace}" data-status="{status}">
          <div class="mini-table" aria-hidden="true">
            <div class="mini-center">{data["center"]}</div>
              {mini_seats(players)}
          </div>
          <div class="table-card-body">
            <h2 class="table-name">{zh}</h2>
            <div class="table-meta">
              <span class="pill players-text">{players}/4 位玩家</span>
              <span class="pill status-text status-{status}">{STATUS_ZH[status]}</span>
              <span class="pill stake-text">最低下注</span>
              <span class="pill pace-text">{PACE_ZH[pace]}</span>
            </div>
            <a class="enter-table" href="{href}">{enter}</a>
          </div>
        </article>''')
    tabs = []
    for key in MODES:
        current = ' aria-current="page"' if key == mode else ""
        tabs.append(f'<a href="{key}.html" data-mode-link="{key}"{current}>{MODES[key]["name"]}</a>')
    return f'''<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="胡了麻将{data["name"]}大厅，选择一张真人牌桌。">
  <title>{data["title"]}</title>
  <link rel="stylesheet" href="assets/mahjong-pages.css">
</head>
<body data-page="lobby" data-mode="{mode}">
{header("index.html", "backHome", "返回首页")}
  <main>
    <div class="wrap lobby-hero">
      <div class="kicker" id="modeKicker">{data["native"]}</div>
      <h1><span id="modeTitleA">{data["name"]}</span><br><span class="red" id="modeTitleB">大厅</span></h1>
      <p class="lead" id="modeLead">{data["lead"]}</p>
{stake_panel()}
      <h2 class="step-label mode-step"><span>2</span><span data-i18n="modeStepTitle">选择玩法</span></h2>
      <nav class="mode-tabs" aria-label="Mahjong version">
        {''.join(tabs)}
      </nav>
      <div class="lobby-summary" aria-label="Lobby summary">
        <div><strong id="summaryTiles">108</strong><span id="summaryTilesText"></span></div>
        <div><strong id="summaryFeature"></strong><span id="summaryFeatureText"></span></div>
        <div><strong id="summaryTables"></strong><span id="summaryTablesText"></span></div>
        <div><strong id="summaryPlayers"></strong><span id="summaryPlayersText"></span></div>
      </div>
    </div>
    <div class="wrap table-grid is-locked" id="tableGrid">
{chr(10).join(cards)}
    </div>
  </main>
  <footer>
    <div class="wrap footer-row">
      <span data-i18n="brand">胡了麻将</span>
      <span>{data["native"]} · 四位真人玩家</span>
    </div>
  </footer>
  <script src="assets/mahjong-pages.js"></script>
</body>
</html>
'''


def table_page(mode, data, index, table):
    zh, en, ja, players, points, pace, status = table
    discards = [
        ("三", "万", "red"), ("六", "条", "green"), ("二", "筒", "blue"),
        ("九", "万", "red"), ("四", "条", "green"), ("八", "筒", "blue"),
        ("一", "条", "green"), ("五", "筒", "blue"), ("七", "万", "red"),
        ("三", "筒", "blue"), ("八", "条", "green"), ("二", "万", "red"),
    ]
    discard_html = "".join(
        f'<span class="tile {color}">{rank}<small>{suit}</small></span>'
        for rank, suit, color in discards
    )
    return f'''<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="胡了麻将{zh}，{data["native"]}真人牌桌。">
  <title>{zh} · {data["native"]}</title>
  <link rel="stylesheet" href="assets/mahjong-pages.css">
</head>
<body class="table-page" data-page="table" data-mode="{mode}">
{header(f"{mode}.html", "backLobby", "返回大厅")}
  <main class="table-layout">
    <section class="table-stage" aria-label="{zh}">
      <div class="big-table">
        <div class="table-status" id="tableStatus" role="status" aria-live="polite"></div>
        <div class="seat seat-top"><span class="avatar">北</span><span><span data-i18n="seatNorth">北方玩家</span><small data-i18n="thinking">思考中</small></span></div>
        <div class="seat seat-left"><span class="avatar">西</span><span><span data-i18n="seatWest">西方玩家</span><small>12,000</small></span></div>
        <div class="seat seat-right"><span class="avatar">东</span><span><span data-i18n="seatEast">东方玩家</span><small>12,000</small></span></div>
        <div class="seat seat-bottom active"><span class="avatar">南</span><span><span data-i18n="seatSouth">你</span><small id="seatSouthStatus">站立观看</small></span></div>
        <div class="wall wall-top" aria-hidden="true">{'<i></i>' * 12}</div>
        <div class="wall wall-left" aria-hidden="true">{'<i></i>' * 10}</div>
        <div class="wall wall-right" aria-hidden="true">{'<i></i>' * 10}</div>
        <div class="center-mark" id="centerMark" aria-hidden="true">{data["center"]}</div>
        <div class="discards" id="discards" aria-label="Discards">{discard_html}</div>
        <div class="actions" aria-label="Mahjong actions">
          <button class="action" type="button" data-action="peng">碰</button>
          <button class="action" type="button" data-action="gang">杠</button>
          <button class="action hu" type="button" data-action="hu">胡</button>
        </div>
        <div class="hand-zone">
          <div class="hand-label">
            <span data-i18n="handLabel">你的手牌</span>
            <span id="handDetail"></span>
          </div>
          <div class="hand" id="hand" aria-label="Your 13 tiles"></div>
        </div>
      </div>
    </section>
    <aside class="table-info" id="tableInfo" data-name-zh="{zh}" data-name-en="{en}" data-name-ja="{ja}" data-players="{players}" data-points="{points}" data-pace="{pace}" data-status="{status}">
      <div class="kicker" id="tableKicker">{data["name"]} · {data["native"]}</div>
      <div class="prestige-banner" id="prestigeBanner">
        <div class="prestige-emblem" aria-hidden="true">龙</div>
        <div>
          <strong id="prestigeTitle">皇家贵宾服务</strong>
          <p id="prestigeText">以贵宾礼遇迎接每一位真人玩家。</p>
          <ul class="prestige-service">
            <li data-i18n="prestigeHost">私人牌桌礼宾</li>
            <li data-i18n="prestigePriority">余额、历史与出入款优先服务</li>
            <li data-i18n="prestigeConcierge">专属存款 / 取款管家</li>
          </ul>
        </div>
      </div>
      <h1 id="tableTitle">{zh}</h1>
      <p id="tableLead"></p>
      <div class="info-list">
        <div class="info-row"><span data-i18n="infoMode">玩法</span><strong id="infoMode"></strong></div>
        <div class="info-row"><span data-i18n="infoTable">牌桌</span><strong id="infoTable"></strong></div>
        <div class="info-row"><span data-i18n="infoPlayers">玩家</span><strong id="infoPlayers"></strong></div>
        <div class="info-row"><span data-i18n="minimumPlayers">最低开局人数</span><strong data-i18n="twoPlayers">2 位真人玩家</strong></div>
        <div class="info-row"><span data-i18n="infoStake">最低下注</span><strong id="infoStake"></strong></div>
        <div class="info-row"><span data-i18n="infoBalance">存款余额</span><strong id="infoBalance"></strong></div>
        <div class="info-row"><span data-i18n="infoPace">节奏</span><strong id="infoPace"></strong></div>
        <div class="info-row"><span data-i18n="infoStatus">状态</span><strong id="infoStatus"></strong></div>
      </div>
      <div class="eligibility-note" id="eligibilityNote"></div>
      <div class="table-controls" aria-label="Table options">
        <button class="table-control primary" id="sitButton" type="button" data-i18n="sitPlay">入座（开始）</button>
        <button class="table-control" id="standButton" type="button" data-i18n="stand">站起</button>
        <button class="table-control" id="balanceButton" type="button" data-panel="balancePanel" aria-expanded="false" data-i18n="balance">余额</button>
        <button class="table-control" id="historyButton" type="button" data-panel="historyPanel" aria-expanded="false" data-i18n="history">历史记录</button>
        <button class="table-control wide" id="cashierButton" type="button" data-panel="cashierPanel" aria-expanded="false" data-i18n="depositWithdraw">存款 / 取款</button>
      </div>
      <section class="table-panel" id="balancePanel" hidden>
        <h2 data-i18n="balance">余额</h2>
        <div class="info-row"><span data-i18n="infoBalance">存款余额</span><strong id="panelBalance"></strong></div>
        <div class="info-row"><span data-i18n="infoStake">最低下注</span><strong id="panelStake"></strong></div>
        <div class="info-row"><span data-i18n="seatStatus">座位状态</span><strong id="panelSeatStatus"></strong></div>
      </section>
      <section class="table-panel" id="historyPanel" hidden>
        <h2 data-i18n="history">历史记录</h2>
        <ul class="history-list" id="historyList"></ul>
      </section>
      <section class="table-panel" id="cashierPanel" hidden>
        <h2 data-i18n="depositWithdraw">存款 / 取款</h2>
        <p data-i18n="cashierHelp">Agent 只管理存款和取款。最低存款 100,000 AGC，无最高上限。</p>
        <label class="cashier-label" for="cashierAmount"><span data-i18n="amount">金额</span></label>
        <div class="balance-input"><input id="cashierAmount" type="number" min="0" step="10000" value="100000" inputmode="numeric" aria-label="Deposit or withdrawal amount"><span>AGC</span></div>
        <div class="cashier-actions">
          <button class="table-control primary" id="depositButton" type="button" data-i18n="deposit">存款</button>
          <button class="table-control" id="withdrawButton" type="button" data-i18n="withdraw">取款</button>
        </div>
        <p class="cashier-note" id="cashierNote" role="status" aria-live="polite"></p>
      </section>
      <p id="ruleNote"></p>
      <div class="prototype-note" id="agentNote"></div>
      <div class="prototype-note" id="prototypeNote"></div>
      <div class="info-actions">
        <a class="btn btn-primary" href="{mode}.html" data-preserve-stake data-i18n="backLobby">返回大厅</a>
        <a class="btn btn-ghost" href="index.html" data-i18n="changeMode">更换玩法</a>
      </div>
    </aside>
  </main>
  <script src="assets/mahjong-pages.js"></script>
</body>
</html>
'''


def main():
    written = []
    for mode, data in MODES.items():
        lobby = ROOT / f"{mode}.html"
        lobby.write_text(lobby_page(mode, data), encoding="utf-8")
        written.append(lobby.name)
        for index, table in enumerate(data["tables"], 1):
            page = ROOT / f"{mode}-table-{index:02d}.html"
            page.write_text(table_page(mode, data, index, table), encoding="utf-8")
            written.append(page.name)
    print(f"Wrote {len(written)} pages")
    for name in written:
        print(name)


if __name__ == "__main__":
    main()
