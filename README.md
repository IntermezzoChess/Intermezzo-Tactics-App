# Intermezzo™

Intermezzo is a free chess tactics trainer that runs in a web browser. It builds a fixed set of puzzles at your level, has you solve the same set over several cycles, and brings back the puzzles you miss on a spaced-review schedule.

## Use

Open the trainer's web page in Chrome or Edge. Nothing needs to be downloaded or installed.

- **Desktop icon:** choose "Install" in the browser's address bar or menu to add Intermezzo as an app. It then works offline.
- **First run:** choose Profile, enter a name and a rating, and either run the short calibration or generate a set straight away.
- **Help:** the "How to get started" button explains each step.

## Progress and privacy

Progress is stored only in your own browser, on your own computer. Nothing is sent to a server.

- Progress is separate for each browser and each device.
- Clearing the browser's site data erases it.
- Use Data → Export backup to save a copy, and Data → Import backup to restore it or move it to another computer.

## Contents

- 10,723 puzzles selected from the Lichess puzzle database (CC0).
- Training sets of 240 puzzles, balanced across tactical themes; the theme stays hidden until the puzzle is finished.
- Calibration, training cycles, spaced review, and progress checks on puzzles you have not practiced.
- A time limit for each puzzle, one minute by default and adjustable or off under Settings. When it runs out the answer is shown and the puzzle counts as missed.
- Analysis board with Stockfish 19.
- Board themes and two bundled piece sets.

## Running a local copy

Download the repository (Code → Download ZIP), unzip it, and open `index.html` in Chrome or Edge. The first launch needs an internet connection, because the board library is fetched from the jsDelivr CDN.

## Licence

Copyright (C) 2026 James Lank.

Intermezzo is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 3 of the License, or (at your option) any later version. It is distributed without any warranty. See `LICENSE.txt` for the full text and `THIRD_PARTY.md` for the components it uses.

The complete source code is this repository: the application is plain HTML, CSS and JavaScript with no build step.
