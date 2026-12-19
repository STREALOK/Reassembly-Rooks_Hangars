# Tidemark Drydock

A local prototype for the Lanes Guild. Fifteen parts, two drones and three optional trial builds. Static geometry and socket checks pass. In-game testing is pending.

## Try a Finch

1. Enable a **local** copy of [Rook’s Living Galaxy](https://github.com/STREALOK/Reassembly-Living_Galaxy). This supplies the neutral Lanes Guild, faction 89. Avoid mixing a Workshop copy with this local add-on. Workshop can renumber faction 89. The original Hangars mod is optional.
2. Copy just the [Tidemark Drydock](Tidemark%20Drydock/) folder into `%USERPROFILE%\Saved Games\Reassembly\mods\` and enable it in Mods. Its `blocks.lua` and `shapes.lua` should be directly inside `mods\Tidemark Drydock\`. This adds block data only. It leaves existing entries and ships alone.
3. The Guild has `playable=0`. In Sandbox, use `palette 89` and press **3** for construction. Try `block 19401` to isolate the teal slip. Point its chevrons into clear space.
4. For optional trial hulls, copy [trials/ships](trials/ships/) as the new `ships` folder inside that local Tidemark Drydock. These hulls may enter Guild fleets. Use a test save and keep the files installed while anything uses them.

The Windows path assumes the standard Saved Games location. See the [modding guide](https://www.anisopteragames.com/docs/) and [Sandbox tutorial](https://www.anisopteragames.com/sandbox-tutorial/).

## Development

Run `node drydock/build.mjs --check` from the repository root. Run it without `--check` to regenerate the Lua. No dependencies are needed beyond Node.js 18 or later. Code and art follow the [repository licence](../README.md#licence).
