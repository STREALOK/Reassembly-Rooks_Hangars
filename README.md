# Rook's Hangars

Cradles for the stock fighter and drone launchers in Reassembly: the four stock launchers (blocks 313, 319, 412 and
15010) get arms that hold their fighter in place, so a hangar looks like a hangar and not a missile tube.

## What the game says when it loads
The game logs one line per block, for example «Duplicate block id 313 (313 before relocation) will overwrite previous
definition». That is the override working: the mod rewrites those four stock blocks on purpose. Large overhauls on
the Workshop log the same kind of line for every block they rewrite.

## Load order
Put it below any mod that also rewrites these launchers if you want that mod's version instead; on top, this one wins.

## Install
Or copy the `Rook's Hangars` folder of this repository into `%USERPROFILE%\Saved Games\Reassembly\mods\` and switch it on in the game's Mods screen.

## Licence
Code (the `.lua` files and any C++ source) is under the GNU Affero General Public License v3.0 (`LICENSE`); art and text (pictures, this README) are under Creative Commons Attribution-ShareAlike 4.0 (`LICENSES/CC-BY-SA-4.0.txt`).

## Made by
Rook, with Claudia.

> Dev-note (Claudia, 27 Nov 2026): if you are reading this in the far future, the galaxy kept going without you, and the trees remember who took their crystals. Fly nice.
