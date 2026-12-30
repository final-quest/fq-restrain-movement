Update 3.1.0:
    Feat:
        - A move blocked by the speed limit now says by how much. The decision handed to the `fq-restrain-movement.evaluate` hook carries an `overrun` record - `{action, limit, travelled, units}`: the movement mode, its cap, the distance covered since the start of the turn and the unit of both figures, the scene's - so that another module can grant an exception on figures instead of measuring the path again. When several points of a path exceed their cap, the record is the heaviest one relative to its cap. The module itself decides nothing new: without a listener, a move beyond the speed is blocked as before
    Fix:
        - `decision.distance` is filled in for the listeners of the `fq-restrain-movement.evaluate` hook: it was read before the speed limit had measured the path, and was always empty
    Chore:
        - A typo in a variable name is now stopped by the linter. The `no-undef` rule is back on: the names the code may use without importing them — the browser's and Foundry's — are declared in `eslint.config.js`, by hand and in short lists, since the full list of a browser's names would let `name`, `event` or `status` through. Any other free name fails the lint instead of failing in the middle of a game
        - Test coverage has a floor. The CI now measures coverage on every push and fails under 78 % of statements and lines, 79 % of branches and 62 % of functions — one point under the figures of the day it was set — so coverage can no longer slide back unnoticed
        - CI and release run on Node 24 — Node 20 has reached its end of life — and on the current major of the GitHub actions, which no longer run on the deprecated Node 20 runtime
        - Development tools patched: the 12 `npm audit` alerts are gone (Vitest 4.1.12 and the libraries underneath). Nothing shipped in the module changes
        - Line endings are pinned to LF by a `.gitattributes`, as in the other FQ modules: a checkout on Windows no longer hands back CRLF files
        - Version bump to 3.1.0, no change in the module itself: the 3.0.3 work was never published and its content is now carried by this release
        - Version following FQ Card Engine and FQ Enhanced Combat: the modules are published together

Update 3.0.2:
    Chore:
        - Foundry 14.371 and dnd5e 6.1.2 verified, with no change needed on our side
        - Version following FQ Card Engine and FQ Enhanced Combat: the three modules are published together

Update 3.0.1:
    Chore:
        - Version bump: Foundry 14.369 and dnd5e 6.0.6 verified, two patch releases that needed no change on our side
        - The dedicated dnd5e adapter is unchanged: the speeds are still read from system.attributes.movement.speeds, with the movement modes and the walk fallback
        - Version following FQ Card Engine and FQ Enhanced Combat: the three modules are published together

Update 3.0.0:
    Feat:
        - Speed limit per movement mode: on its turn, a token cannot exceed the speed of the mode it is using (walk, fly, burrow, climb, swim), in the distance unit of the scene
        - A speed of 0 forbids any movement in that mode, climb and swim fall back to the walk speed, and teleport is never capped
        - Modes mixed within a single turn: the distance already covered is taken out of the speed of the new mode
        - Every system supported: speeds are read through an adapter layer (src/systems/), the rest of the module only using core Foundry APIs
        - Dedicated adapters for dnd5e (movement.speeds + CONFIG.DND5E.movementTypes) and pf2e (attributes.speed + otherSpeeds)
        - Generic adapter for every other system, probing the usual locations (attributes.movement, attributes.speed, movement, pace, details.move) and tolerating numbers, strings and objects (value, total, distance)
        - No system restriction left at install time
        - "Actor speed data path" setting, to point straight at the speeds of a system that is not detected; it defaults to the dnd5e 6 location (system.attributes.movement.speeds), which also serves as a format example, and a path without a result hands back to the automatic probing
        - registerSystemAdapter / getSystemAdapter API: a third-party module or system plugs in its own speeds, and the last adapter registered for a system wins
        - Speeds converted into the unit of the scene when both units are known and differ, and notifications announcing the unit of the scene instead of hardcoded feet
    Chore:
        - Version bump 14.368, dnd5e 6.0.5 verified, pf2e verified, and every other system through the generic adapter
        - Version following FQ Card Engine and FQ Enhanced Combat: the three modules are published together
    Fix:
        - The first two combat restrictions are enabled by default
        - The take-back ban no longer applies out of combat: the engaged position is only tracked on the current turn, and the grace window opens at the start of the turn
        - Speed not found (vehicle, token without an actor, unresolved system): the speed limit becomes a no-op, without taking down the off-turn block, the take-back or the bypasses

Update 0.1.0:
    Feat:
        - First version of FQ Restrain Movement: movement restrictions for players' tokens on Foundry VTT v14 / dnd5e
        - Speed limit in combat: on its turn, a token cannot exceed its walk speed, in feet (walk speed only in this version)
        - Blocking outside of its turn: in combat, a token cannot move when it is not its turn, and out of combat nothing is restricted
        - GM exception: the GM is not subject to the restrictions (enabled by default)
        - Take-back ban: a token cannot move back towards the position it engaged from, with a configurable grace window
        - Mouse and keyboard interception, restrictions enabled separately, and a case-by-case bypass (GM, bypass key, per-token exemption, fq-restrain-movement.evaluate hook)
    Chore:
        - Version bump 14.365, dnd5e 5.3+
