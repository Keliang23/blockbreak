# Blockbreak · Development Roadmap

[中文](ROADMAP.md)

## 1. Demolition speed and scoring

Award more points for the same amount of demolition when the player works faster. During a fast streak, the score digits grow larger and more colorful. As the pace slows, the digits return to their usual size and color, giving the player immediate feedback on their demolition speed. **Score UI placement is TBD.**

## 2. Attacks and destruction effects

Prototype the rocket salvo first. When the player clicks a building, three rockets fly in from off-screen with flames trailing behind them and hit the selected spot in quick succession. The first blast opens a gap, and the next two send nearby chunks flying.

Other ideas include an artillery barrage that covers an area and an airstrike that sets off a line of explosions. A single strike could slice through a building, with a flash inspired by Black Flash from *Jujutsu Kaisen* at the moment the cut appears. Reaching a score threshold could unlock a nuclear blast, with a bright flash and an expanding shock wave sweeping across the collapsing structures.

## 3. Debris performance

Choose a building that produces plenty of debris as it collapses. Measure the time spent spawning, simulating collisions, rendering, and removing the pieces. Use those measurements to evaluate established techniques, such as keeping full physics for large tumbling chunks, using short-lived particles for small fragments, or letting settled pieces sleep. Repeat the rocket salvo on the same building to compare frame times before and after each change and check that players can still follow the large chunks as they fly.
