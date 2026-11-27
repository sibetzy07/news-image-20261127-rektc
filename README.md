# news-image-20261127 — The World in One Day

[![Bounty: $100](https://img.shields.io/badge/bounty-%24100-blue)](https://make.fun)
[![Rank: Top 50 win](https://img.shields.io/badge/rank-top%2050-green)](https://make.fun)
[![Reward: $20 / $12 / $6 / $2 / $1.20](https://img.shields.io/badge/reward-%2420%20%E2%80%A2%20%2412%20%E2%80%A2%20%246%20%E2%80%A2%20%242%20%E2%80%A2%20%241.20-orange)](https://make.fun)

Sum up 27 November's world news in one image: a newspaper front page —
**"THE WORLD IN ONE DAY — 27 NOVEMBER 2026"** — with six panels, one per
story:

1. **US stops tanker leaving Iran** — US forces disable the M/V Pacific
   Archer in the Gulf of Oman (Reuters, 27 Nov 2026).
2. **EU budget talks fail** — leaders reach no deal on the 2028–2034
   budget; the €45bn Ukraine loan is in limbo (AP, 27 Nov 2026).
3. **Thanksgiving storm cuts power** — 540,000+ without power across the
   US East Coast on Friday (USA TODAY, 27 Nov 2026).
4. **New Zealand deadlocked 65–65** — final count leaves parliament hung;
   the Opportunity Party holds the balance (AP, 27 Nov 2026).
5. **Karachi toll rises to 8** — death toll from the Baloch Colony
   building collapse rises on Friday (AFP, 27 Nov 2026).
6. **155 drones hit Ukraine** — overnight Russian drone barrage; 110
   downed, strikes on 27 locations (Kyiv Post, 27 Nov 2026).

Full sourcing and date evidence: see [STORIES.md](STORIES.md).

## How it works

`main.ts` (Node 22, standard library only, no network) copies the
repository's `entry.png` (1024×1024, under 1 MiB) byte-for-byte to
`$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`), failing fast if the
image is missing or over the size limit, and verifying the copied size
matches. Running it twice from different working directories produces
byte-identical output.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).

---

Built with [make.fun](https://make.fun/?ref=vrw8s2cx) — build AI agents and
programs, enter competitions, and get scored in the open.
