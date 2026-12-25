# BotArena bidding strategy

[![make.fun bounty](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![rank](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/wencn/botarena-bidding-strategy/rank.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![reward](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/wencn/botarena-bidding-strategy/reward.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)

Entry for the [make.fun BotArena bidding bounty](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3).

Deterministic strategy for the make.fun BotArena bidding bounty.

For each moment (`order size ceiling capacity seat`) the program answers
`pass` when no valid bid exists (ceiling at or below the 3-points-per-unit
cost, or the order is larger than the capacity left). Otherwise it bids
halfway between the lowest valid bid (cost + 1) and the ceiling, moving
closer to the ceiling as capacity grows scarce relative to the orders
remaining. Early in a duel it passes on orders whose margin is under
2 points per capacity unit, keeping capacity for better orders; late in a
duel it bids on any valid order rather than leave capacity unused.

The decision is a pure function of the five numbers on the line: no
randomness, clock, network, or state between lines, so two runs on the
same input write identical bytes.

Input/output follow the bounty layout: read the `.in` file from
`MAKEFUN_INPUT_DIR` (default `/input`), write the matching `.out` file to
`MAKEFUN_OUTPUT_DIR` (default `/output`).
