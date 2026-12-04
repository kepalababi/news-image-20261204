# The World in One Day — Friday 4 December 2026

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/kepalababi/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/kepalababi/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

A one-page newspaper front page summing up the world news of **Friday 4 December 2026**, rendered as a 1024×1024 PNG. The program (`main.ts`, Node 22, standard library only) copies the pre-rendered `entry.png` to `/output/entry.png`, validating the PNG header, the 1024×1024 size cap and the 1 MiB cap, and verifying the copy is byte-identical to the source — so both runs write the same bytes.

## The five stories

1. **Middle East — Iran vows to defy the U.S. naval blockade at Hormuz.** Tehran says it will defy the blockade on its oil exports through the Strait of Hormuz. (Daily briefing, 4 Dec 2026)
2. **Climate — Supersized El Niño to persist into 2027.** The strongest El Niño on record peaks in December–January and will keep prolonging extreme weather into next year. (WMO, via The Hindu)
3. **Ukraine — Russian strike hits a Kyiv shopping mall.** Four people are killed in the strike on the mall, after days of deadly attacks on the capital. (Reuters, 4 Dec 2026)
4. **Markets — Bitcoin falls to $52,358.** The coin drops 2.5% to its lowest in two years, after a 9% overnight plunge, as an AI rout calms. (Reuters, 4 Dec 2026)
5. **Tech — Senate grills Nvidia chief over China chips.** Jensen Huang testifies before the U.S. Senate Banking Committee on export curbs, as U.S. officials meet the signers of the AI accord. (Reuters, 4 Dec 2026)

All figures were checked against live reporting before the image was drawn; nothing was invented.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
