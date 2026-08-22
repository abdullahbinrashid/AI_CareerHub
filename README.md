# AI CareerHub

AI CareerHub is a focused career companion for early-career professionals and people exploring their next move. It brings opportunity discovery, profile reflection, career planning, and practical AI guidance into one place. The goal is to make career decisions feel more concrete without pretending that a tool can make them for the user.

Live Application: https://capstone.binrashidabdullah.workers.dev/
Repository: [github.com/abdullahbinrashid/AI_CareerHub](https://github.com/abdullahbinrashid/AI_CareerHub)<br>
Final capstone commit: [787819c](https://github.com/abdullahbinrashid/AI_CareerHub/commit/787819ca2da0dafb9a388a857fbdb3058e7aa047)

## Project Overview

Career searches can become fragmented across job boards, notes, resumes, and advice that is difficult to apply. AI CareerHub provides a small, intentional workspace for reviewing opportunities, understanding personal strengths, and turning an open-ended career question into an actionable next step.

The application includes a dashboard, an opportunity board with detail pages, a profile view, an AI Career Assistant, and an interactive playground for accessible interface patterns.

### Target Users and Purpose

The primary users are students, interns, early-career professionals, and other people exploring a career transition. The product is intended to help them review relevant opportunities, reflect on their skills and goals, and turn uncertainty into practical next steps.

## Technology Stack

- Next.js 16 with the App Router and React 19
- TypeScript and Tailwind CSS 4 through the PostCSS setup
- Vercel AI SDK with `@ai-sdk/google` and `@ai-sdk/react` for the career assistant
- `lucide-react` for interface icons and `@base-ui/react` for shared UI primitives
- Vitest, jsdom, React Testing Library, Testing Library User Event, and `jest-dom` for tests
- OpenNext for Cloudflare and Wrangler for Worker configuration and deployment commands

## Features

- A landing page with the product introduction and featured opportunity cards.
- A dashboard showing profile strength, saved-opportunity information, a weekly focus, and recommended opportunities.
- An opportunity board backed by the repository's static opportunity data, including company, role, location, type, match percentage, tags, and descriptions.
- Opportunity detail pages generated from the available opportunity IDs, with fit signals and role information. Unknown IDs use Next.js `notFound()` handling.
- A profile view for Alex Morgan with a summary, skills and interests, and profile-strength information.
- An AI Career Assistant with a message composer, streamed conversation display, Enter-to-send behavior, Shift+Enter newlines, a stop control while generating, auto-follow scrolling, and a visible error state.
- An interactive playground demonstrating modal, tabs, and disclosure components with keyboard and ARIA behavior.

The opportunity, profile, and dashboard content is currently static. Controls such as editing, saving, sharing, and opportunity filters are presented in the interface but do not have a persistence or filtering backend in this repository.

## Getting Started

### Prerequisites

- Node.js with npm
- A Google Generative AI API key for the AI Career Assistant

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open <http://localhost:3000> in a browser. To enable the assistant, create a local `.env.local` file and set the required variable described below. Do not commit that file or its secret value.

## Environment Variables

| Variable         | Required for | Description                                                                  |
| ---------------- | ------------ | ---------------------------------------------------------------------------- |
| `GEMINI_API_KEY` | AI Assistant | Google Generative AI API key used by the server-side AI model configuration. |

The chat route returns a generic server error when the model cannot be configured or a request cannot be processed. Never place the API key in client-side code or documentation.

## Architecture

- `src/app/` uses the Next.js App Router. `layout.tsx` provides the shared application shell, and `globals.css` provides global styles.
- Page routes live in `src/app/page.tsx`, `dashboard/page.tsx`, `ai-assistant/page.tsx`, `opportunities/page.tsx`, `opportunities/[id]/page.tsx`, `playground/page.tsx`, and `profile/page.tsx`.
- Reusable UI lives in `src/components/`, including `site-header.tsx`, `opportunity-card.tsx`, the AI chat UI, and the playground's modal, tabs, and disclosure implementations. Shared primitives also live in `src/components/ui/`.
- `src/lib/data.ts` contains the static opportunity data. `src/lib/utils.ts` contains shared utilities.
- `src/app/api/chat/route.ts` is the server-side POST endpoint for AI conversations. `src/lib/ai/config.ts` owns model construction and the career-specific system prompt.
- Vitest with `jsdom`, React Testing Library, `@testing-library/user-event`, and `@testing-library/jest-dom` provides the test environment configured by `vitest.config.ts` and `src/test/setup.ts`.
- `open-next.config.ts` configures the OpenNext Cloudflare adapter. `wrangler.jsonc` describes the generated Worker entry point, static assets binding, self-reference service, image binding, and compatibility settings.

## Routes

| Route                 | Purpose                                                                            |
| --------------------- | ---------------------------------------------------------------------------------- |
| `/`                   | Landing page with featured opportunities and entry points into the product.        |
| `/dashboard`          | Overview of profile strength, focus, and recommended opportunities.                |
| `/ai-assistant`       | Career-focused AI chat experience.                                                 |
| `/opportunities`      | Opportunity board.                                                                 |
| `/opportunities/[id]` | Detail view for a known opportunity ID.                                            |
| `/playground`         | Interactive modal, tabs, and disclosure component demonstrations.                  |
| `/profile`            | Static career profile view.                                                        |
| `/api/chat`           | POST endpoint used by the AI assistant to validate messages and stream a response. |

## AI Integration

The assistant uses the Google Generative AI provider through the AI SDK. `src/lib/ai/config.ts` creates the provider with `GEMINI_API_KEY` and selects the `gemini-3.6-flash` model.

The client component in `src/components/ai-assistant/chat.tsx` uses `useChat` and `DefaultChatTransport` to send messages to `/api/chat`. The route parses JSON, requires a non-empty `messages` array, validates UI messages with `safeValidateUIMessages`, converts them with `convertToModelMessages`, calls `streamText` with the career system prompt, and returns the AI SDK UI message stream response.

The system prompt is:

> You are the AI Career Assistant for AI CareerHub.
>
> Help users make practical progress with internships, skill development, resumes, interview preparation, job searches, and broader career decisions. Give clear, encouraging, honest guidance grounded in the user's goals and experience. Ask focused follow-up questions when context is missing, suggest concrete next steps, and avoid presenting guesses as facts. Keep advice inclusive and actionable while recognizing that career decisions belong to the user.

This integration is meaningful to AI CareerHub because the assistant is scoped to career decisions: it can help a user work through internships, skills, resumes, interviews, job searches, and next steps in the context of the product's opportunity and profile workflow. It is not presented as a general-purpose chatbot or an automated decision-maker.

The prompt is deliberately focused on practical progress. It names the career situations the assistant should support, asks for clear and actionable guidance grounded in the user's context, encourages focused follow-up questions when information is missing, and tells the model not to present guesses as facts. Its inclusive tone and reminder that career decisions belong to the user help keep the assistant useful without making unsupported or overly authoritative recommendations.

## Testing

Run the configured test suite with:

```bash
npm test
```

Additional configured commands are `npm run test:watch` for an interactive Vitest run and `npm run test:coverage` for a coverage report.

The repository has five test files and 41 passing tests:

- `src/app/api/chat/route.test.ts` covers malformed requests, missing or empty messages, invalid UI messages, streaming responses, and generic server failures that do not expose internal details.
- `src/components/ai-assistant/chat.test.tsx` covers the empty state, message submission, keyboard behavior, message rendering, generation state, stopping, errors, and scroll following.
- `src/components/playground/Disclosure.test.tsx` covers open state, ARIA relationships, toggling, and keyboard activation.
- `src/components/playground/Modal.test.tsx` covers dialog semantics, focus movement and restoration, Escape and Tab behavior, and body-scroll locking.
- `src/components/playground/Tabs.test.tsx` covers selection, mouse and keyboard navigation, wrapping, Home/End behavior, ARIA relationships, and inactive panels.

The API and AI assistant tests mock the AI SDK and model layer. Unit tests therefore do not make a live Gemini API request or require a live `GEMINI_API_KEY`. The Vitest configuration uses the V8 provider with text and HTML reporters; the repository contains generated HTML coverage pages, but no verified aggregate percentage is recorded here.

## Accessibility

An axe DevTools audit initially found seven serious color-contrast issues. The color choices were corrected, and the follow-up scan reported zero issues. This was a concrete accessibility improvement to the rendered interface, in addition to the source-level keyboard and ARIA behavior covered by the playground tests.

## Performance

The recorded Lighthouse results for the tested application pages were:

| Page          | Performance score |
| ------------- | ----------------: |
| Landing       |                88 |
| Dashboard     |                87 |
| AI Assistant  |                89 |
| Profile       |                89 |
| Opportunities |                95 |
| Playground    |                94 |

The other Lighthouse categories tested were 100 where applicable. These figures describe the recorded audit runs and do not claim that every page, device, network, or browser configuration was tested.

## Production Build

The following checks passed successfully:

```bash
npx tsc --noEmit
npm run build
```

## Deployment

Deployment is configured for the OpenNext Cloudflare adapter. `open-next.config.ts` calls `defineCloudflareConfig()`, while `wrangler.jsonc` points Wrangler at `.open-next/worker.js`, serves `.open-next/assets` through the `ASSETS` binding, enables the `nodejs_compat` and `global_fetch_strictly_public` compatibility flags, and configures the `WORKER_SELF_REFERENCE` and `IMAGES` bindings.

The package scripts provide:

```bash
npm run preview
npm run deploy
```

Both scripts build with `opennextjs-cloudflare` before previewing or deploying. No production URL is included because none is defined in this repository.

### Rollback and Operations

There is no live production deployment or release-management system documented in the repository. For a deployment made from Git, a rollback should use the previous known-good commit or tag, rebuild the OpenNext output, and redeploy it with `npm run deploy`. The final capstone commit is linked above so it can be identified precisely. A production operator should also confirm that the deployment environment has `GEMINI_API_KEY` configured before enabling the assistant.

Production URL: https://capstone.binrashidabdullah.workers.dev/

## Error Handling and Safe Failure

The `/api/chat` route returns HTTP 400 for malformed JSON, a missing or empty `messages` array, and invalid UI message data. Model configuration failures and other processing errors return a generic HTTP 500 response: `Unable to process the chat request.` Internal error details, including possible secret values, are not returned.

The chat UI prevents empty or whitespace-only submissions, disables the input while a response is being generated, provides a stop action for submitted or streaming states, and displays a user-facing alert when the AI request fails.

## Known Limitations

- AI responses depend on the configured external Google model and may be incomplete or incorrect; users must apply their own judgment to career decisions.
- The AI tests mock the AI SDK and model configuration, so they verify request handling, streaming response wiring, and UI states rather than live model quality or provider availability.
- Opportunity, profile, dashboard, and match data are static sample content. There is no authentication, database, saved-opportunity persistence, profile editing backend, or live opportunity feed in the repository.
- The Lighthouse results are recorded results for the listed pages and do not establish performance across all devices, networks, or routes.
- There is no conversation history, deeper personalization, career analytics, or production monitoring and error tracking in the current implementation.

## Future Improvements

- Add authentication and a persistent user profile.
- Connect opportunities to a live, searchable data source and make filters and save/share actions functional.
- Add conversation persistence, model/provider observability, and clearer retry handling for the AI assistant.
- Expand end-to-end coverage with a real deployed environment and repeatable accessibility and performance checks across mobile and desktop profiles.
- Add deeper personalization, career analytics, production monitoring, and error tracking as the product moves beyond static capstone data.

## AI-Assisted Development

AI coding tools, including GitHub Copilot, were used during development. Suggestions were reviewed, tested, corrected, and manually improved by the developer. Testing, accessibility fixes, dependency setup, and debugging were verified by the developer rather than accepted without review.
