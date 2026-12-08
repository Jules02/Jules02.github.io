---
layout: page
title: PushQuantum Hackathon
subtitle: Team Divide & ConQuer · Qoro Quantum challenge
award:
  label: 1st place · 7 teams
  tier: winner
description: Scaling multi-period portfolio optimisation to 36,165 binary variables
importance: 1
category: competitions
github: https://github.com/Jules02/pushquantum-hackathon-2026
---

**November 2026 · [PushQuantum Hackathon](https://www.pushquantum.tech/hackathon), Munich · [Qoro Quantum](https://qoroquantum.net) challenge**

[Pitch slides (PDF)]({{ '/assets/pdf/pqh26_slides.pdf' | relative_url }})

The Qoro challenge asked teams to pick a problem from the [QOBLIB](https://github.com/ZIB-AOPT/QOBLIB) benchmark library,
push it to the largest instance they could, and get as close as possible to the best published results, or beat them,
by partitioning the problem with Qoro's [Divi](https://github.com/QoroQuantum/divi) framework on their quantum cloud.
We chose multi-period portfolio optimisation, whose instances range from 710 to 36,165 binary variables.

The problem is too large to solve in one piece, so the first question was how to cut it. Within a trading day, risk couples
every pair of assets; between days, only the trading cost on each asset does. Cutting by day therefore loses at most 1% of
the QUBO's coupling weight, against 76–98% when cutting by asset group, so every block is one whole trading day:
150, 600 or 1,200 qubits for 50, 200 or 400 assets.

We handed in a feasible solution for each of the 128 instances that have a best-known value: 19 beat it, 108 match it and
one is 0.045% above it. An exact dynamic program over days proves all 64 of the smallest instances optimal, certifying
50 values QOBLIB had only listed as best known. We also solved the largest instances, up to 400 assets over 15 days, where
no best-known value exists.

The final scores come from classical search on whole days: pair-move descent, iterated local search, and exact
recombination of the best days across runs. On the quantum side, we ran warm-started QAOA on whole days, up to 1,200 qubits
on Qoro's Maestro tensor-network simulator and 150 qubits on their cloud. Compared with the same circuit at γ = 0, which is
the classical sampler it starts from, QAOA's samples were 1.2 to 3 times as often feasible and 20–82% lower in cost.
