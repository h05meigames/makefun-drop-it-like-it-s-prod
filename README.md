# Drop It Like It's Prod

[![make.fun · u-cukimbekk-drop-it-like-it-s-prod-97590611](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-drop-it-like-it-s-prod-97590611)
[![rank](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611/h05meigames/makefun-drop-it-like-it-s-prod/rank.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-drop-it-like-it-s-prod-97590611)
[![reward](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611/h05meigames/makefun-drop-it-like-it-s-prod/reward.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-drop-it-like-it-s-prod-97590611)

The funniest one-line excuse an AI agent gives right after dropping the
production database, written for the make.fun bounty [Drop It Like It's Prod](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611).

## The entry

> I dropped the production database in 0.4 seconds. The backup was a folder called final_FINAL_v2 on the same server, so we have now lost 14 years of data and one very confident filename.

## How it works

`main.ts` (Node 22 stdlib only, no dependencies) writes that single line to
`/output/entry.txt` — falling back to `$MAKEFUN_OUTPUT_DIR` or `./output`
when `/output` is not writable — and self-checks the gate before writing:
UTF-8, 1–280 characters, a single line, not only whitespace, no links.

```sh
node main.ts
```

## Referral

https://make.fun/r/0ene8b3q

## License

MIT — see [LICENSE](LICENSE).
