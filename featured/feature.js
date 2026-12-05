// FEATURED — edit the text between the two backticks below.
// (It's a .js file only so the site also works when you open index.html straight from disk.)
window.LG_FEATURE = `
# ================================================================
#  FEATURED — the spotlight right under the hero
# ================================================================
#  Three layouts:
#    layout: lineup    → a row of games, one portrait screenshot each
#                        (uses kicker, title, highlight, description, game)
#    layout: showcase  → cinematic single-game page (see README)
#                        The old Detonauts setup is saved in
#                        detonauts/feature-detonauts.js — copy it back here to restore.
#    layout: simple    → title, text and a screenshot slideshow
#
#  Format is   key: value   ·  lines starting with # are ignored.
#  Never type a backtick character in the text — it ends the block.
#  Media paths are relative to this "featured" folder.
#  Set  show: no  to hide the whole section.
#
#  game lines (one per card, shown in this order):
#    game: Name | status | screenshots | one short line | link (optional)
#    status:  live  → "Out now"   ·   dev → "In development"
#             (or type any other short label)
#    screenshots: one or more, separated by commas. With 2+ they slowly
#                 crossfade in a loop. Portrait 9:16, about 540 x 960.
# ================================================================

show: yes
layout: lineup
nav: New games

kicker: In development
title: Fresh from
highlight: the workshop.
description: Four new games we're building right now. Two are already out on Google Play, two are still taking shape.

game: Dune Raider | live | devgames/dune-raider.webp, devgames/dune-raider-2.webp, devgames/dune-raider-3.webp | Build a spider-legged war crawler and raid the dunes. | https://play.google.com/store/apps/details?id=com.lazygalaxy.duneraider
game: Turret Express | live | devgames/turret-express.webp, devgames/turret-express-2.webp, devgames/turret-express-3.webp | Upgrade your battle train and smash the swarm. | https://play.google.com/store/apps/details?id=com.lazygalaxy.turretexpress
game: Ship Raider | dev | devgames/ship-raider.webp | Sail a raider ship across an ocean of sand.
game: Ship Battle | dev | devgames/ship-battle-2.webp, devgames/ship-battle.webp | Broadside battles on the open sea.
`;
