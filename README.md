# Halo CE Spawn Timers

Package V6. Six countdown timers for weapon and power-up spawns in Halo: Combat Evolved multiplayer. They all use the same clock. They differ in how they look.

| Timer | Version | Folder |
| --- | --- | --- |
| Classic | V17 | `classic/` |
| Guitar Hero | V18 | `guitar-hero/` |
| Drop Zone | V19 | `drop-zone/` |
| Daylight | V20 | `daylight/` |
| AXIS | V12 | `axis/` |
| Spawn Radar | V11 | `radar/` |

`index.html` at the top is a front page that links to all six.

## Use

Each timer is one self-contained `index.html`. Nothing is loaded from other sites.

With GitHub Pages turned on for this repository (Settings, Pages, branch `main`, folder `/ (root)`), the front page is at:

`https://walidlodindc-stack.github.io/Halo-CE-spawn-timer/`

To put a timer on a home screen:

- iPad or iPhone: open it in Safari, tap Share, then Add to Home Screen.
- Android: open it in Chrome, tap the menu, then Add to Home screen.

Classic and Guitar Hero keep an offline copy, so they open with no internet after the first visit. The other four need internet to open and keep running once open.

## How the timers work

Halo CE spawns items on a fixed clock that starts when the map loads. Start the timer when the match starts. If the clock drifts, tap "Just spawned" on an item the moment you see it spawn, and the whole clock snaps to it.

## Notes

- Not tested on real devices yet. Sound on an iPad or phone is unconfirmed.
- Unofficial fan project. Not affiliated with or endorsed by Microsoft or Halo Studios.
