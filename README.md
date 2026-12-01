# Connect Four Basic

A browser-based two-player Connect Four game built with HTML, CSS and vanilla JavaScript for CST 3519 coursework.

## How to play
Open `index.html` in a modern browser. Click a column header to drop an X or O into the lowest available slot. Players alternate turns and aim to connect four matching marks. Use Reset to clear the board.

## Implementation
- 7-column, 6-row board
- DOM event handling and alternating player turns
- Winning-combination lookup using `connect4-data.js`
- CSS styling and reset control

## Files
- `index.html` — browser entry point
- `connect4.html` — original game page
- `connect4.js` — game logic
- `connect4-data.js` — winning combinations
- `connect4.css` — styling

## Current limitations
The original implementation does not guard against selecting a full column, explicitly detect draws, or reset the starting player. This repository preserves the coursework implementation.

## Visibility
Private coursework repository. Public hosting is not enabled.
