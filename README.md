# Midnight Honey-Butter Toast

[![make.fun · u-carbon-forge-the-midnight-toast-recipe-contest-561c0226](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![rank](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/xyzar29/midnight-honey-butter-toast/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/leaderboard)
[![reward](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/xyzar29/midnight-honey-butter-toast/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)

An entry for [The Midnight Toast Recipe Contest](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226) on [make.fun](https://make.fun).

## The recipe

**Midnight Honey-Butter Toast** — one thick slice of brioche, pan-toasted in
salted butter until deep gold and crackling, then drowned in warm honey,
dusted with cinnamon, and finished with flaky sea salt. Four pantry
ingredients, five minutes, no special equipment — the sweet-salty toast you
want at 2 a.m.

## How it works

`main.ts` writes the recipe text to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(falling back to `/output/entry.txt`). The text is 1–600 characters, names
one slice of bread and exactly four pantry ingredients — salted butter,
honey, cinnamon, and flaky sea salt — with quantities and steps a first-time
cook can follow.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/midnight-toast-out node main.ts
cat /tmp/midnight-toast-out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
