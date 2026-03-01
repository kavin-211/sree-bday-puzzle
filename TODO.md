# TODO - Puzzle Model Fixes

## Task 1: Remove PNG/PDF buttons from levels panel ✅
- [x] Edit script.js - remove PNG and PDF buttons from showLevelsModal()

## Task: Fix level replay and unlocking issue ✅
- [x] Add maxCompletedLevel to DB schema
- [x] Add maxCompletedLevel to State
- [x] Update checkWin() to only advance level when completing highest level
- [x] Update showLevelsModal() to show levels based on maxCompletedLevel
- [x] Update startGame() to use maxCompletedLevel properly
