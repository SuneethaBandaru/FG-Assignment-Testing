# Catch Rob - game #

## Introduction ##
In this game the user needs to click on the Target image as quick as possible.
The Target is randomly displayed in the gameplay area and after being clicked a new Target with different coordinates appears.
The user has 30 seconds to catch as many Targets as possible. 
After the timer runs out the game ends and the result of total clicks, fastest reaction time and average reaction time is displayed in the scoreboard section.

## Tech Stack ##
- HTML5
- CSS
- Vanilla Javascript
- Tailwind
- Nextjs
- Typescript
- [react-countdown](https://www.npmjs.com/package/react-countdown) timer

## Project Structure ##

├── _test_
│   ├── ActionButton.test.tsx
│   ├── FinalScore.test.tsx
│   ├── Footer.test.tsx
│   ├── Game.test.tsx
│   ├── GameArea.test.tsx
│   ├── GameEnd.test.tsx
│   ├── GamePlay.test.tsx
│   ├── Header.test.tsx
│   ├── HomeScreen.test.tsx
│   ├── Rules.test.tsx
│   ├── Tablo.test.tsx
│   ├── Target.test.tsx
│   └── Timer.test.tsx
├── app
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components
│   ├── ActionButton
│   ├── FinalScore
│   ├── Footer
│   ├── Game
│   ├── GameArea
│   ├── GameEnd
│   ├── GamePlay
│   ├── Header
│   ├── HomeScreen
│   ├── Rules
│   ├── Tablo
│   ├── Target
│   └── Timer
├── data
│   ├── gameConfig.ts    
│   └── rules.ts         
├── public
│   ├── screenshots
│   │   ├── finalResult.png
│   │   ├── HomePage.png
│   │   ├── rules.png
│   │   └── TestCasesPass.png
│   ├── background.jpg
│   ├── rob.png
│   └── rob_favicon.png
└── types
    └── index.ts          

## TDD Workflow ##

This project was built test-first, one component at a time:

1. Forked the repo and confirmed all test suites failed before any implementation existed.
2. For each component, created a dedicated branch, implemented the minimum needed to pass
   its test suite, then committed, pushed, and merged into `main` before moving to the next.

## Test Coverage ##

- **13 / 13 test suites passing**
- **45 / 45 tests passing** — 40 unit tests (12 component suites) + 5 integration tests(`Game.test.tsx`, testing the full app flow end-to-end)


Github repo link : https://github.com/SuneethaBandaru/FG-Assignment-Testing

Vercel live link : https://fg-assignment-testing.vercel.app/

