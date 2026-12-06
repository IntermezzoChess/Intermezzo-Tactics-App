# Changelog

## 1.0.12 — 2026-12-05

- With the clock hidden, the timer box also reads "Timer hidden / show" on the home screen and after a session ends; it showed a truncated "0:…" there.
- The timer box label is "Time" (or "Time left" while counting down), so the value and the ✕ fit at larger text sizes.
- The data note is one plain sentence pair: "Data is saved on this device only and kept until you clear it. Full backups include everything."

## 1.0.11 — 2026-12-05

- The data note under Recent attempts is shortened to: "Data: saved on this device only and kept until you clear it. Full backups include everything."

## 1.0.10 — 2026-12-05

- The data note under Recent attempts ends with "All data is saved locally only."

## 1.0.9 — 2026-12-05

- The box at the top of the Player & plan panel now shows two status lines, "Spaced reviews due now" and "Progress check due", in place of the heading and explanatory sentence. A third line appears when puzzles have been flagged as unsuitable.

## 1.0.8 — 2026-12-05

- The time-expired message has the same text size and line spacing as the information box below it, and ends "Time limit can be changed in Settings."
- A hidden clock stays hidden after the puzzle ends, so the box no longer shows a truncated time beside "show". The time taken still appears in the result message.
- In the information box, the cycle progress comes first and the tactics set name is on its own line at the bottom.

## 1.0.7 — 2026-12-05

- With the clock hidden, the box reads "Timer hidden" with a "show" link in the same text size. The truncated "Hid…" value is gone.

## 1.0.6 — 2026-12-05

- When the time runs out, a green arrow shows the correct move on the position as it stands. The solution is no longer played out on the board; the full line is still written in the message.
- The time-expired message says that the time limit can be changed in Settings.
- The time shown after a timeout is the limit itself.

## 1.0.5 — 2026-12-05

- The time-expired message uses the same text size as the information box beside the board.
- The control that hides the clock is a brighter red ✕ and keeps its colours even if the browser is holding an older stylesheet.
- While the clock is counting down the box is labelled "Time left" and shows the time alone, so it fits at larger text sizes.

## 1.0.4 — 2026-12-05

- A small red × in the Puzzle time box hides the clock; "show" brings it back. It is the same choice as "Show puzzle timer while solving" in Settings. Hiding the clock does not turn the time limit off.

## 1.0.3 — 2026-12-05

- Time limit for each tactics puzzle. The default is 1 minute; Settings offers No limit, 30 seconds, 1 minute, 90 seconds, 2, 3, and 5 minutes.
- The puzzle timer counts down and turns amber for the last ten seconds.
- When the time runs out the puzzle is marked as missed, the answer is played on the board and written out, and Next puzzle continues. Auto-advance does not apply after a timeout.
- A puzzle already missed through a wrong move still ends at the limit, with the answer shown.
- Pause stops the clock. Restart puzzle does not reset it.
- Existing players get the 1-minute default the first time this version loads. Ratings earned under a time limit are not directly comparable with earlier untimed results.

## 1.0.2 — 2026-12-05

- The Intermezzo™ icon now uses the brown board colours of the app's default theme and appears beside the name at the top of the screen.

## 1.0.1 — 2026-12-05

- Intermezzo now carries the trademark symbol in the app heading and on first use in the documentation.
- Player profile dialog: the "Reset player & set" button stays on one line and lines up with the other buttons.

## 1.0.0 — 2026-12-05

First public release of Intermezzo, a tactics-only chess trainer.

- 240-puzzle training sets drawn from 10,723 Lichess puzzles, balanced across tactical themes and matched to the player's level.
- Calibration, repeated cycles of the same set, spaced review of missed puzzles, and progress checks on unseen puzzles.
- Analysis board with Stockfish 19 after each puzzle.
- Works offline once loaded; progress is stored in the browser and can be exported and imported as a backup file.
