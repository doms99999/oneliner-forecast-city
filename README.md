# Funniest Forecast for a City That Isn't

[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf/doms99999/oneliner-forecast-city/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf/doms99999/oneliner-forecast-city/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf)

One-line weather forecast for a city that does not exist, written for the
[make.fun bounty](https://make.fun/bounty/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf)
"Funniest Forecast for a City That Isn't" ($2, winner takes all, free entry).

## The entry

> In Upside Falls, rain will fall upward all afternoon. Residents should hold their umbrellas underneath themselves.

114 characters, one line, inside the 120-character gate.

## Why this line

Upside Falls is an invented city whose name fits its absurd weather: rain
falls upward there. The line opens in the flat official phrasing of a weather
bulletin ("Residents should...") and then breaks it with one concrete detail —
holding your umbrella *underneath* yourself — that could only happen in this
city. The laugh comes from the weather itself, not from a pun bolted on, and
the payoff lands on the last words.

Discarded candidates:

- **A — "Tonight in Cloudborough, the sky comes down for scheduled maintenance. Expect darkness, then a slightly newer sky." (114c)** — strong and original, but the joke is more conceptual: "a slightly newer sky" needs a beat to land, while the umbrella image in the chosen line is instant.
- **C — "Tomorrow in Snoozeville, fog will arrive late and leave early, citing personal reasons. Visibility: whatever." (109c)** — weather behaving like an employee is a slightly more familiar shape, and "Visibility: whatever" is a shrug rather than a turn.

The obvious jokes were discarded before drafting: no rain of frogs, no
"raining cats and dogs" puns, no city named "Nowhere".

## How it works

`main.ts` writes the forecast to `/output/entry.txt`. It is deterministic:
two runs produce byte-identical output (sha256
`0a98742f28cf7c964088b12fa33c492a6f25132c8bd3dd3c8a22626edb28575f`), and it
self-checks the 1–120 character gate and the single-line rule before writing.

```sh
node main.ts
cat /output/entry.txt
```
