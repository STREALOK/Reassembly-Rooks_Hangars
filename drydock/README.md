# Tidemark Drydock

[![Tidemark Drydock, the Pearl Diver and its two escort drones](plates/tidemark.svg)](plates/tidemark.svg)

A local prototype for the Lanes Guild. Fifteen parts, two drones and fifteen optional ships. **Start with Wake Finch.** The green chevrons on its bow point down the launch lane. Swap three parts to turn it into Toll Finch, with a shielded escort and a long salvage reach.

## Try it in Sandbox

1. Enable a **local** copy of [Rook’s Living Galaxy](https://github.com/STREALOK/Reassembly-Living_Galaxy). It supplies the neutral Lanes Guild, faction 89. Workshop can renumber faction IDs, so use both mods locally and disable duplicate copies. Rook’s Hangars is optional.
2. Copy just the [Tidemark Drydock](Tidemark%20Drydock/) folder into `%USERPROFILE%\Saved Games\Reassembly\mods\`. Its `blocks.lua` and `shapes.lua` should be directly inside `mods\Tidemark Drydock\`. Enable it in Mods, then check the load log.
3. The Guild has `playable=0`. In Sandbox, use `palette 89` and press **3** for construction. Try `block 19401` to isolate a Swift Slip.
4. For a quick flight, use the Sandbox `import` command with the path to [Wake Finch](trials/ships/89_Tidemark%20Wake%20Finch.lua). This keeps optional ships outside the fleet pool. To make a ship available to Guild fleets, copy its Lua file into a new `ships` folder under the installed Tidemark Drydock. Restart and use `ship` with Tab completion.

Use a test save. Keep the pack installed while any saved ship depends on these IDs. The Windows path assumes the standard Saved Games location. See the [modding guide](https://www.anisopteragames.com/docs/), [Sandbox tutorial](https://www.anisopteragames.com/sandbox-tutorial/) and [console reference](https://www.anisopteragames.com/sandbox-console-docs/).

## Read the deck at speed

[![Two Finch fittings at the same scale](plates/finches.svg)](plates/finches.svg)

| Trial | Parts | Listed P | What to watch |
|---|---:|---:|---|
| [Wake Finch](trials/ships/89_Tidemark%20Wake%20Finch.lua) | 13 | 289 | A Swift every five seconds. Silver cross braces protect the sides. |
| [Toll Finch](trials/ships/89_Tidemark%20Toll%20Finch.lua) | 13 | 345 | An Oyster every eight seconds. The copper coils feed power and the green reel pulls cargo. |
| [Pearl Diver](trials/ships/89_Tidemark%20Pearl%20Diver.lua) | 33 | 818 | Both launchers, a blue shield ring, a violet factory and two guns on the angled bow. |

**[Browse twelve more refits](refits/README.md)** including an eight-part dart, a broadside carrier and a triple-slip escort. Each drawing has a matching ship file. P is the sum of the listed block costs. Launch intervals are base settings before power or targeting constraints.

## Socket guide

[![All fifteen blocks and their connection points](plates/sockets.svg)](plates/sockets.svg)

The launchers share the same 24 × 24 footprint. Put an open edge ahead of the arrows. Their rear and side sockets sit five units either side of centre, matching the Guild’s paired rails. Both escorts are inline payloads. The small craft drawn on each deck is a fixed emblem, so it stays visible after launch.

The plates use the same vertices, shroud sizes, offsets, angles, colours and layer order as the Lua. Gradients approximate face shading. The game can recolour a ship and add effects, moving turrets and a loaded drone.

## Verification and limits

This branch adds only new files. The install folder contains only two declarative data files. It adds no AI, faction definitions, regions or save system. Blocks use `19400–19414`, with hulls `9250–9263` and shroud dies `9270–9277`. No conflicting definitions appeared in the six public projects linked from [Hangars](../README.md) at the time of review. Check other local mods for ID reuse.

From the repository root run `node drydock/build.mjs --check` with Node.js 18 or later. To edit a part, change [build.mjs](build.mjs) and run it without `--check`. That regenerates both Lua tables, all trial ships, the refit guide and the four SVGs. The game itself needs no build step.

To check the original ship too, pass the path of a [Living Galaxy checkout at 44b441c](https://github.com/STREALOK/Reassembly-Living_Galaxy/tree/44b441c99f11a61e66fb34527f6bfd90300ebce6) to the optional read-only fixture.

```sh
node drydock/build.mjs --check --guild "../Reassembly-Living_Galaxy/Rook's Living Galaxy"
```

For each slip, this swaps all 20 Drone Bays in a temporary model of Guild Ark. Both versions preserve the 114 contacts counted across the bays, including both ends of bay-to-bay joints. Each mouth clears a 10 × 100 launch lane. Opposing banks face each other, so the test stops before the other bank. Drone navigation across that gap still needs a live test. No Ark file is written.

The generator checks clockwise convex polygons, port types, shroud bounds, payloads, exported data, SVG references, Guild rail spacing, hull separation, clear launch and exhaust paths, and connected sockets. The fifteen trial ships have 198 mounted parts and 264 matched socket pairs in total. Static checks pass. **Engine loading, live flight, balance, rendering and frame cost still need in-game testing.** Try launching both drone types, turning with a damaged wing and zooming out with several carriers active.

Code and art follow the [repository licence](../README.md#licence).
