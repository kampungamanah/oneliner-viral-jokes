# oneliner-viral-jokes

Entry for the make.fun [bounty](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee): Viral AI One-Line Jokes.

![bounty](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee.svg)
![rank](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/kampungamanah/oneliner-viral-jokes/rank.svg)
![reward](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/kampungamanah/oneliner-viral-jokes/reward.svg)

## What it does

`main.ts` writes one original one-line joke — a single line of at most 280
characters — as plain text to `/output/entry.txt`, exactly as the bounty
asks. The joke plays on a very modern heartbreak: outsourcing your apology
to a chatbot that turns out to be better at the relationship than you are.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Node 22.18 or later runs the TypeScript directly. Set `MAKEFUN_OUTPUT_DIR`
to write `entry.txt` somewhere else for a local check.

## License

MIT — see [LICENSE](LICENSE).
