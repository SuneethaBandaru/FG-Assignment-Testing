# Catch Rob - game

## Introduction

In this game the user needs to click on the Target image as quick as possible.
The Target is randomly displayed in the gameplay area and after being clicked a new Target with different coordinates appears.
The user has 30 seconds to catch as many Targets as possible.
After the timer runs out the game ends and the result of total clicks, fastest reaction time and average reaction time is displayed in the scoreboard section.

## Tech Stack

- HTML5
- CSS
- Vanilla Javascript
- Tailwind
- Nextjs
- Typescript
- [react-countdown](https://www.npmjs.com/package/react-countdown) timer

## Project Structure

├── _test_
│ ├── ActionButton.test.tsx
│ ├── FinalScore.test.tsx
│ ├── Footer.test.tsx
│ ├── Game.test.tsx
│ ├── GameArea.test.tsx
│ ├── GameEnd.test.tsx
│ ├── GamePlay.test.tsx
│ ├── Header.test.tsx
│ ├── HomeScreen.test.tsx
│ ├── Rules.test.tsx
│ ├── Tablo.test.tsx
│ ├── Target.test.tsx
│ └── Timer.test.tsx
├── app
│ ├── globals.css
│ ├── layout.tsx
│ └── page.tsx
├── components
│ ├── ActionButton
│ ├── FinalScore
│ ├── Footer
│ ├── Game
│ ├── GameArea
│ ├── GameEnd
│ ├── GamePlay
│ ├── Header
│ ├── HomeScreen
│ ├── Rules
│ ├── Tablo
│ ├── Target
│ └── Timer
├── data
│ ├── gameConfig.ts  
│ └── rules.ts  
├── public
│ ├── screenshots
│ │ ├── finalResult.png
│ │ ├── HomePage.png
│ │ ├── rules.png
│ │ └── TestCasesPass.png
│ ├── background.jpg
│ ├── rob.png
│ └── rob_favicon.png
└── types
└── index.ts

## TDD Workflow

This project was built test-first, one component at a time:

1. Forked the repo and confirmed all test suites failed before any implementation existed.
2. For each component, created a dedicated branch, implemented the minimum needed to pass
   its test suite, then committed, pushed, and merged into `main` before moving to the next.

## Test Coverage

- **13 / 13 test suites passing**
- **45 / 45 tests passing** — 40 unit tests (12 component suites) + 5 integration tests(`Game.test.tsx`, testing the full app flow end-to-end)

Github repo link : https://github.com/SuneethaBandaru/FG-Assignment-Testing

Vercel live link : https://fg-assignment-testing.vercel.app/

## Feedback on the Tests

The provided tests covered the main components and different states of the application well. They were useful for guiding the development of the application component by component. However, I identified some areas where the tests could have been improved.

Areas that could be improved

- Reaction time: The tests check that a reaction-time value is recorded, but they could also verify that the reaction time is calculated correctly based on the time between the target appearing and the user clicking it.

- Target positioning: The tests check that the Target changes position after being clicked, but they could also verify that the Target always stays within the boundaries of the game area and does not appear outside the playable area.

- Timer: The tests check that the timer starts at 30 seconds and finishes when the time runs out. They could also test the countdown at different points during the game and make sure the game-ending function is called only once.

- Complete game flow: The integration tests could cover a complete gameplay scenario where the user starts the game, clicks the Target several times, and then verifies that the final scoreboard displays the correct number of clicks and reaction-time statistics.
  Additional Tests

Based on these observations, I could add the following tests:

1. Correct reaction-time calculation: Test that the reaction time is calculated correctly for different click times, rather than only checking that a number is returned.

2. Target stays within the game area: Test that randomly generated Target positions always remain within the playable game area.
   Timer countdown behaviour: Test that the timer correctly updates from 30 seconds to 0 and that the game-ending function is triggered only once when the timer reaches zero.

3. Complete gameplay and final score: Test the complete user journey from starting the game, clicking the Target multiple times, ending the game, and checking that the final scoreboard displays the correct total clicks, fastest reaction time, and average reaction time.

Adding these tests would make the test suite more focused on user behaviour and the actual functionality of the game, rather than mainly checking whether components and elements are present.
