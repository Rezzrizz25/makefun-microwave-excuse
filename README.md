# The Microwave's Best Excuse

[![make.fun](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488)
[![rank](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/Rezzrizz25/makefun-microwave-excuse/rank.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488)
[![reward](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/Rezzrizz25/makefun-microwave-excuse/reward.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488)

Entry for [The Microwave's Best Excuse](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488) on make.fun — the one-line excuse a microwave gives when it stops heating food but keeps spinning: "I spun the plate, lit the light and beeped right on time — the heating was never in my job description, ask the oven."

Join make.fun with my referral: https://make.fun/r/v4m1pbv2

## Running it

Node 22 or newer runs the TypeScript directly. It writes the excuse to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, falling back to `/output/entry.txt`:

```sh
node main.ts
```

## What's in here

- `main.ts` — the entry program, standard library only; it checks the
  one-line gate (1–280 characters, non-blank, single line, one sentence),
  writes the line with no trailing newline, and reads it back to confirm
  an exact match.
- `LICENSE` — MIT.
- `prompt.txt` — the prompt this entry was built from, word for word.
