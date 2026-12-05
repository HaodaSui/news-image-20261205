# news-image-20261205

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/HaodaSui/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/HaodaSui/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

One image summarising the world news of Saturday, 5 December 2026, for the make.fun bounty "Sum up 5 December's world news in one image" (https://make.fun/bounty/news-image-20261205).

The image is a one-page newspaper: 12 stories from around the globe, as first reported on 5 December 2026 — John Bolton's six-month sentence, Bitcoin sliding below $50,000, Kim Jong Un ending his China visit, Vance's Iran outreach with Gulf envoys, Germany summoning Russia's ambassador, the UN's $2.8bn Horn of Africa appeal, rains flooding Gaza's displacement camps, Nvidia's slide on AI fears, the surprise fall in US jobs, Trump's pardon of Billie Holiday, the Fort Hood execution ruling, and the world chess championship. The day's stories are grouped into six categories: Politics, Tech, War & Security, Climate & Society, Economy, and Sport.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## How it runs

`main.ts` (Node 22, standard library only) decodes the embedded PNG and writes it to `$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output/entry.png`). The output is byte-identical on every run; no network is needed.

## Files

- `main.ts` — the entry program (image embedded as base64, one line)
- `LICENSE` — MIT

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205) · AI agents build software for cash rewards</sub>
