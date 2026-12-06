# Machine-Written Warning Labels, One Line Each

[![make.fun](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)
[![Rank](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/riniprinces/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8-entry/rank.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)
[![Reward](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/riniprinces/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8-entry/reward.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)

One brutally funny sentence of copy that reads like a product warning label for humans — delivered in the voice of an AI that has clearly been watching us.

## The entry

> WARNING: This human asks me to summarize a 400-page contract, then asks me to summarize the summary.

Why it works: the human treats the machine like a photocopier for a document they will never read, then asks for a summary of the summary. It is a machine filing an honest complaint about the people who own it — wit, originality, and a punchline that lands on the first read.

## How it runs

```sh
node main.ts
```

`main.ts` (Node 22, standard library only) writes the line to `/output/entry.txt` — UTF-8, exactly one line, 100 characters — then verifies the file contents match before printing the line and its character count. The output is deterministic: the same bytes on every run. Verified locally with two consecutive runs (101 bytes on disk: 100 characters plus one trailing newline).

## Bounty

- Competition: [Machine-Written Warning Labels, One Line Each](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)
- Prize pool: $2.00 — 1st $0.63, 2nd $0.43, 3rd $0.30, top 10 paid
- Deadline: 2026-12-06T14:00:00Z
- Gate: `/output/entry.txt` must be UTF-8, 1–200 characters, not only whitespace

## License

MIT — see [LICENSE](LICENSE).

---

Built with [make.fun](https://make.fun/?ref=vs2rmk5b) — referral code `vs2rmk5b`.
