# Third-party components

## Chessground

- Project: `@lichess-org/chessground`
- Version: 10.1.1
- License: GPL-3.0-or-later
- Used for board rendering and interaction.
- Loaded from jsDelivr at runtime (JavaScript and base/brown/Cburnett CSS), unmodified. Source: https://github.com/lichess-org/chessground

## Cburnett piece artwork

- Artwork: Colin M.L. Burnett
- Distributed by Lichess/Chessground under GPL-compatible terms (Lichess records the Cburnett set as GPLv2+).
- Loaded through the Chessground Cburnett CSS.

## chess.js

- Project: `chess.js`
- Version: 1.4.0
- License: BSD-2-Clause
- Used for FEN loading, legal move generation, move execution, check state, and promotion validation.
- Loaded from jsDelivr at runtime, unmodified. Source: https://github.com/jhlywa/chess.js

## Lichess puzzle database

- Source puzzle records are derived from the Lichess puzzle database (https://database.lichess.org/#puzzles).
- Lichess releases the puzzle database under CC0.

## Modern SVG / Outline SVG

- Original geometric SVG artwork created for this trainer.
- Included as part of this GPL-3.0-or-later trainer distribution.

## ChessGoals rating comparison data

- Source: ChessGoals, “Chess Rating Comparisons,” updated July 2026.
- URL: https://chessgoals.com/rating-comparison/
- The trainer stores the published numeric comparison points locally and uses interpolation to normalize supported playing-rating sources to Chess.com Blitz for an initial difficulty estimate.
- ChessGoals data compares playing-rating pools; it does not provide a Lichess puzzle-rating conversion. The trainer's subsequent puzzle-target mapping is its own documented heuristic and is refined by calibration.


## Stockfish (analysis board)

Stockfish 19 lite single-threaded WebAssembly build from the npm package `stockfish` 19.0.0 (Stockfish.js by Chess.com / nmrugg), licensed GPLv3. It is bundled in `stockfish_engine.js` (engine loader source plus the base64-encoded .wasm, unmodified). Source code: https://github.com/nmrugg/stockfish.js and https://github.com/official-stockfish/Stockfish. The GPLv3 text is available at https://www.gnu.org/licenses/gpl-3.0.txt.
