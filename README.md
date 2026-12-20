# Fallout: Equestria — Roll20 System

Roll20 port of the **Fallout: Equestria Role-Playing Game** (core rulebook **v1.23** by Alex Georges).
Unofficial fan project, not affiliated with Fallout or My Little Pony.

## Contents

- `Fallout_Equestria/` — custom character sheet for Roll20 (HTML + CSS + Sheet Workers),
  based on the Foundry VTT system `V-Cancrosa/Fallout-Equestria-Forge-System`.

## Sheet mechanics

d100 roll-under: a roll succeeds when it is **less than or equal to the Target Number (TN)**.
TN values are shown for **MFD 1 (normal)**; other difficulty steps scale the base TN
(×2, ×1.5, ×3/4, ×1/2, ×1/4, ×1/10, rounded down).

Sheet Workers auto-calculate attribute thresholds, skill ranks and derived values
(S.A.T.S. pool, luck cards, carry weight, movement, sneaking, initiative, damage per wound)
using the v1.23 rules.
