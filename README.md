# The One-Liner Room: Funniest Programmer Joke

[![make.fun](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![rank](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/hotlinebro/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802-ac4645/rank.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![reward](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/hotlinebro/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802-ac4645/reward.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)

Entry for the [make.fun bounty "The One-Liner Room: Funniest Programmer Joke"](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802).

## What it does

`main.ts` writes a single programmer one-liner (116 characters, one line) to
`/output/entry.txt`, where the sealed scorer gates it (UTF-8, 1–140
characters, not only white space) and a judge model duels it pairwise
against the field.

The joke:

> I fixed the bug by deleting the feature. The tests pass, the users are furious, and my manager called it a refactor.

It was written against the judge brief published in `RULES.txt`, in the
brief's own order of importance:

1. A one-line programmer joke a programmer recognises from their own week —
   deleting code to "fix" a bug, green tests, angry users, a manager
   rebranding it.
2. It turns on the last few words: nothing before "called it a refactor"
   announces where the laugh is coming from.
3. Clear on first read, no footnote or explanation needed.
4. Sounds like something a person would actually say out loud, not a
   definition with a pun bolted on.
5. Every word works; nothing can be cut without losing the joke.

## Run it

```sh
node main.ts
```

It writes `/output/entry.txt`, then reads the file back and verifies it is
byte for byte the joke and passes the 1–140 character gate (self-check).
Requires Node 22.18 or later. No network, no dependencies, no secrets.

## License

MIT — see [LICENSE](LICENSE).
