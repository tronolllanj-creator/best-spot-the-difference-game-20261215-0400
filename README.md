# TWINLIGHT - spot the forged differences
[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/tronolllanj-creator/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/tronolllanj-creator/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

TWINLIGHT is an original, beautifully crafted spot-the-difference art gallery game built entirely with plain ES modules, zero external dependencies, no build step, and no network requests. Set inside the mysterious Twinlight Atelier, your task is to compare historical forgeries against their originals across five stunning, data-driven vector paintings.

## How It Plays

- **The Twin Panels**: Each painting hangs twice side-by-side: the **ORIGINAL** on the left and the **FORGERY** on the right.
- **Mirrored Crosshair**: Hovering or navigating your cursor moves a synchronized crosshair across both panels simultaneously, highlighting your inspection target.
- **Finding Lies**: Click or press Space/Enter on either panel when you spot a discrepancy. Successful finds place shimmering green/gold rings with checkmarks on **both** panels.
- **Remaining Counter & Streak**: Keep an eye on the central gold counter tracking your progress (e.g. `FOUND 3/7 - 4 REMAIN`). Correct consecutive finds build your flame streak multiplier for bonus points.
- **Mistakes & Hearts**: Incorrect clicks incur a penalty (-5 seconds, -1 heart, streak reset) and flash a red X marker on both panels.
- **Hints**: Stuck? Use up to 3 hints per painting to reveal a shrinking pulse around an unfound lie.
- **Campaign & Stars**: Complete all 5 paintings to earn stars, unlock subsequent masterpieces, and restore the atelier's collection.

## Paintings in the Atelier
1. **Harbor at Dawn** (7 differences)
2. **The Lantern Market** (8 differences)
3. **Cabin in the Pines** (8 differences)
4. **Oasis of the Brass Sun** (9 differences)
5. **Snow over Brindle Village** (8 differences)

## Controls

- **Mouse / Touch**: Move cursor over either panel and click to inspect or select differences.
- **Arrow Keys**: Fine-tune crosshair position.
- **Space / Enter**: Confirm selection at the crosshair.
- **H / Hint Button**: Request a hint.
- **1-5**: Select unlocked paintings directly.
- **R**: Restart current painting.
- **M**: Mute/unmute audio.
- **N**: Advance to next painting upon completion.
- **Esc**: Return to title screen.

## Scoring

- **Base Find**: +100 points + (streak × 25)
- **Time Bonus**: Remaining seconds × 10 upon successful completion
- **Star Rating**: Earn up to 3 stars per painting based on accuracy, hint usage, and remaining time.

## Run Instructions

Serve the repository folder using any static web server (such as `python3 -m http.server`, `npx serve`, or Live Server) and open `game/index.html` in a modern web browser.
