# Assessment Answers

## 1. How to Run
(exact commands as in README)

## 2. Stack Choice
Node.js + Express was chosen because it requires zero configuration and no build step —
just npm install and run. Vanilla JS keeps the code auditable with no framework magic.
A worse choice would have been Java Spring Boot: massive boilerplate for what is 
essentially a static file server wrapping a public API.

## 3. One Real Edge Case
The AbortController timeout in src/api.js (the fetchWithTimeout function).
Without it, if REST Countries API hangs, the app would show a spinner forever 
with no way to recover. The AbortController cancels the fetch after 8 seconds 
and throws a user-readable error so the UI can recover cleanly.

## 4. AI Usage
- Used Claude to generate the initial project structure and boilerplate
- Used Claude to draft the fetchWithTimeout pattern
  → Changed: Claude's original version used Promise.race with setTimeout which 
    doesn't actually cancel the network request. I changed it to AbortController 
    so the fetch is truly aborted and doesn't waste bandwidth in the background.
- Used Claude to help write this ANSWERS.md template

## 5. Honest Gap
The compare feature only does a visual side-by-side — it doesn't highlight 
differences (e.g. which country has higher population). With another day I would 
add delta indicators: green/red arrows showing which country "wins" each stat, 
making comparison actually useful at a glance.
