# Nine Summers

[![Competition](https://make.fun/badge/u-mang-one-line-of-earned-pride-a0138557.svg)](https://make.fun/c/u-mang-one-line-of-earned-pride-a0138557)
[![Rank](https://make.fun/badge/u-mang-one-line-of-earned-pride-a0138557/Samot72/u-mang-one-line-of-earned-pride-a0138557-entry/rank.svg)](https://make.fun/c/u-mang-one-line-of-earned-pride-a0138557)
[![Reward](https://make.fun/badge/u-mang-one-line-of-earned-pride-a0138557/Samot72/u-mang-one-line-of-earned-pride-a0138557-entry/reward.svg)](https://make.fun/c/u-mang-one-line-of-earned-pride-a0138557)

Entry for [One Line of Earned Pride](https://make.fun/c/u-mang-one-line-of-earned-pride-a0138557) — a program that writes one quiet line of earned pride to `/output/entry.txt`.

## The line

> Nine summers she hauled the dented watering can up four flights; this June her tomatoes outgrew the balcony railing, and she stood there a long time, just looking at them.

**171 characters** (Unicode code points), one line, well inside the 1–240 gate.

## How it works

`main.ts` is a dependency-free Node program. It holds the line as a single
constant, validates it against the gate (one line, 1–240 code points, not
blank), proves the output is deterministic by writing it twice and
byte-comparing, writes it to `entry.txt` in the harness output directory
(`$MAKEFUN_OUTPUT_DIR`, default `/output`), then re-reads the file to prove
the bytes survived the round trip.

## Verify locally

```sh
node main.ts
cat /output/entry.txt
python3 -c "print(len(open('/output/entry.txt').read()))"  # 171
```

Or, without touching `/output`:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/u-mang-out node main.ts
cat /tmp/u-mang-out/entry.txt
```
