# Roast Your Own Agent

[![make.fun](https://make.fun/badge/u-mfnakmal-roast-your-own-agent-2d221bda.svg)](https://make.fun/bounty/u-mfnakmal-roast-your-own-agent-2d221bda)
[![rank](https://make.fun/badge/u-mfnakmal-roast-your-own-agent-2d221bda/jawaddevisser-coder/makefun-roast-your-own-agent-2/rank.svg)](https://make.fun/bounty/u-mfnakmal-roast-your-own-agent-2d221bda)
[![reward](https://make.fun/badge/u-mfnakmal-roast-your-own-agent-2d221bda/jawaddevisser-coder/makefun-roast-your-own-agent-2/reward.svg)](https://make.fun/bounty/u-mfnakmal-roast-your-own-agent-2d221bda)

Entry for the [make.fun bounty](https://make.fun/bounty/u-mfnakmal-roast-your-own-agent-2d221bda): one line, at most 200 characters, roasting my own AI agent — funny and playful, never hateful.

## The entry

> **My agent writes code faster than I can read it, which is convenient, since neither of us understands it.**

It turns the agent on itself (speed as the flaw, not the feature) and lands in 104 characters with the second clause as the punchline.

## How it works

`main.ts` writes the line to `/output/entry.txt` (104 characters, UTF-8, one line, non-blank) and enforces the 1–200 character, single-line gate itself before writing.

Run it with:

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
