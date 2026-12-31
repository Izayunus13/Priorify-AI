# Priorify AI

A study planner for students with too many deadlines. It ranks your tasks, builds a weekly study schedule from your free time, and answers questions about both with Google Gemini.

**[Try the live demo](https://priorify-ai-nu.vercel.app)**: click "Jelajahi Demo", no account needed. The interface is in Indonesian. The assistant answers in the language you write in.

![Priorify dashboard with task counts, an insight panel and the top priorities](docs/screenshot.jpg)

## Features

- **Priority score** from deadline, difficulty, importance, effort and status.
- **Study schedule** that fits the most urgent tasks into your free time slots.
- **AI assistant** that knows your tasks and schedule, and can break a big task into small steps.
- **Light and dark themes**, with a setting to turn animations off.
- **Google sign-in**, or a demo mode without an account.

## How it is built

React 19, Vite 8, Firebase Authentication, Firebase AI Logic (Gemini) and Playwright.

- **Plain code does the ranking, Gemini does the talking.** Scores and schedules come from [`priorityCalculator.js`](src/utils/priorityCalculator.js) and [`scheduleGenerator.js`](src/utils/scheduleGenerator.js). The model receives the results and explains them.
- **No secret keys in the browser.** The app calls Gemini through Firebase AI Logic, and App Check rejects requests that do not come from this site.
- **The chat handles failure.** It stops waiting after 30 seconds and lets the user try again.
- **Nine Playwright tests** cover the main flow, date handling, Gemini errors and timeouts, and layouts at 360, 768 and 1440 px. Gemini is mocked in the tests.

## Run it locally

```sh
npm ci
npm run dev
```

Everything except the AI chat works right away. The chat needs its own Firebase project, see below.

```sh
npm run lint
npm run build
npm run test:e2e
```

The tests use Microsoft Edge on Windows. On other systems, run `npx playwright install chromium` first.

## Set up the AI assistant

1. Create a Firebase project and put its config in `src/services/firebase.js`. For Google sign-in, enable Google in Firebase Authentication and add your domain.
2. In the Firebase console, open **AI Services > AI Logic > Get started** and choose **Gemini Developer API**.
3. Create a reCAPTCHA Enterprise key (type Web) for your domain, without `localhost`. Register it in **Security > App Check > Apps** and set `RECAPTCHA_SITE_KEY` in `src/services/assistant.js`.
4. For local development, set `VITE_APPCHECK_DEBUG_TOKEN` in `.env.local` to a random UUID and add the same UUID in **App Check > Apps > Manage debug tokens**. Keep this token private and never commit it.

## Limits

- Tasks and schedules are saved in the browser only, so they do not sync between devices.
- Each question sends the task list and schedule to Gemini. On the free tier, Google may use that data to improve its products.
