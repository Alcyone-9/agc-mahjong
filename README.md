# 胡了麻将

Prototype website for real-player four-player Mahjong.

Modes:
- Chinese Mahjong: Sichuan Bloody Battle
- Japanese Mahjong: Riichi Mahjong
- Global Mahjong: Mahjong Competition Rules

Each mode opens a lobby with tables. Each table has its own full page.

Real humans play every hand. An agent only manages player deposits and withdrawals. The agent does not take a seat, see tiles, or make moves.

Deposit and wagering rules:
- Minimum deposit: 100,000 AGC.
- Maximum deposit: none.
- The deposited balance is the player's wagering balance.
- Before choosing a Mahjong version or table, the player chooses a minimum bet from 10,000 to 10,000,000 AGC.
- A player can sit only when the deposit balance is at least the table minimum bet. A player with 100,000 AGC cannot sit at a table whose minimum bet is above 100,000 AGC.

Table page options:
- Sit (Play)
- Stand
- Balance
- History
- Deposit / Withdraw

Every table carries a distinct table theme and background for each minimum bet styling and prestige by minimum bet: VIP Guest, Gold VIP, Royal VIP, Imperial VIP, Phoenix VIP, Dragon VIP, and Sultan VIP at the highest tier. Table service includes a private table host, priority balance/history/cashier service, and a personal deposit/withdraw concierge.

A table needs a minimum of 2 real players to start. With only 1 player seated, the table waits for a second player.

A newly arriving player can sit only when a seat is empty. If a round is already running, the newly seated player waits and plays from the next round.

Player counts are shown as a homepage total across all three Mahjong versions and every minimum bet, with a count for each version and each minimum bet tier.
