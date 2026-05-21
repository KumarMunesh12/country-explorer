# Country Explorer

Search, filter, and compare countries using the free REST Countries API. No API key needed.

## Requirements
- Node.js v18 or higher (https://nodejs.org)

## Run on a fresh machine
    git clone <your-repo-url>
    cd country-explorer
    npm install
    npm start
Then open http://localhost:3000

## Features
- Search countries by name (with debounce)
- Filter by region (Africa, Americas, Asia, Europe, Oceania)
- Compare two countries side by side
- Handles: slow API (timeout), API errors, bad user input

## Error Handling
| Scenario | Behavior |
|---|---|
| Input < 2 chars | Shows inline error message |
| API timeout (>8s) | Shows timeout message |
| Unknown country | Shows "not found" message |
| Network offline | Shows network error message |
