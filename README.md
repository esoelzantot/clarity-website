# Clarity Media Production

Website and content dashboard for Clarity Media Production. Next.js 16 (App Router), Tailwind 4, Firebase (Firestore + Auth).

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
```

Without any Firebase settings the site runs on the starter content in `content/*.ts` and `/admin` shows
"not connected". Nothing else is needed to work on the website pages.

## Routes

| Route | What it is |
| --- | --- |
| `/` `/work` `/work/[slug]` `/services` `/about` `/contact` | The website. Unknown project slugs return 404. |
| `/admin` | The dashboard (sign-in required): overview, projects, services, brands, feedback, messages, page content, settings. |

The site reads everything through `lib/data.ts`: Published items only, from Firestore when it is connected,
otherwise from the seed files. Saving in the dashboard refreshes the website immediately.

## Connect Firebase (once)

1. Firebase console: create a project. Build > **Firestore Database** (production mode) and Build > **Authentication** > Sign-in method > **Email/Password**.
2. Project settings > Service accounts > **Generate new private key**. Project settings > General > copy the **Web API key**.
3. Put the values in `.env.local` (see `.env.example`; the file is git-ignored). On Vercel add the same variables under Settings > Environment Variables:
   `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`, `FIREBASE_WEB_API_KEY`.
4. Set up the database with one command (rules, indexes, migrations, starter content):
   ```bash
   npm run db:setup       # add -- --login to deploy with your own `firebase login` instead of the service account
   ```
   It publishes `firestore.rules` (deny all client access: the app only talks to Firestore from the server) and
   `firestore.indexes.json`, runs `scripts/migrations/`, then `npm run seed` (only fills empty collections).
   Indexes show "Building" in the console for a few minutes.
5. Create the first admin: `npm run admin:create` (asks for the email and password, sets the admin claim).
   Other commands: `npm run db:status` lists migrations, `npm run db:migrate` applies new ones.
6. Optional: `RESEND_API_KEY` (+ `INQUIRY_TO_EMAIL`, `INQUIRY_FROM_EMAIL`) emails every new brief to the studio.
   Briefs are always saved to Messages first; the email is only a notification.

Images and videos are **links**: paste a full `https://` link in the dashboard (YouTube or Vimeo links, or a
direct `.mp4` / `.webm`, for films). Nothing is uploaded or stored by the app.

Password reset: "Forgot password?" on the login screen sends Firebase's reset email.

## Placeholders (all marked `TODO` in the code)

- `content/feedback.ts`: sample client reviews, Published on purpose until real ones replace them.
- `content/pages.ts`: the four stat numbers (`TODO: VERIFY`).
- `content/stories.ts`: generic "story" texts on project pages and About.
- `content/projects.ts`: "Project title" samples; shown in development only, never in production.
- Hero showreel: "Showreel coming soon" until `hero.reel.video` is set in `content/home.ts`.

## Local work with the Firebase emulators

```bash
npx firebase-tools@13 emulators:start --only auth,firestore --project demo-clarity
# then, with FIREBASE_PROJECT_ID=demo-clarity FIRESTORE_EMULATOR_HOST=127.0.0.1:8080 FIREBASE_AUTH_EMULATOR_HOST=127.0.0.1:9099
npm run admin:create && npm run seed -- --samples   # --samples adds the five "Sample:" messages
```

## Security notes

- Every dashboard page and every server action re-checks the session cookie on the server (`lib/auth.ts`); `proxy.ts` is only a quick redirect.
- Sign-in: Firebase Auth email + password, admin custom claim required, `httpOnly` `SameSite=Lax` `Secure` session cookie, revocation checked.
- Login, password reset and the contact form are rate limited (counters in Firestore). All input is validated with Zod on the server.
- No secrets in the repo: credentials come from environment variables only.

## Database structure

| Collection | Holds |
| --- | --- |
| `projects`, `services`, `brands`, `feedback` | Managed items: `live`, `order`, `createdAt`, `updatedAt` + their own fields |
| `messages` | Contact briefs: `status`, `read`, `notes`, `createdAt` |
| `settings/site` | Contact details and SEO |
| `pages/content` | Page texts changed in the dashboard (only what differs from the default; keys like `home.hero.headlineLine1`) |
| `system/meta`, `system/schema` | Seed flag and the current schema version |
| `_migrations` | One document per applied migration |
| `rateLimits` | Login and contact rate-limit counters |

To change the structure, add `scripts/migrations/NNN-name.mjs` (`id`, `description`, `up({ db, say })`, safe to run twice)
and run `npm run db:migrate` **before** deploying code that needs it. Composite indexes live in `firestore.indexes.json`.

## Page content and tests

- Every editable text is declared in `content/page-content.ts` (page, section, key, default). The dashboard (Page content)
  saves only what differs from the default; an empty field shows the default again. To make a new text editable, add it
  there and read it with `getPageContent()` in the page.
- Replying to a message: the wording lives in `lib/reply-templates.ts`; Gmail opens on desktop and `mailto:` on touch devices.
  WhatsApp uses `normalizePhone` (`lib/phone.ts`) with the default country code from Settings.
- `npm test` runs the unit tests (`lib/*.test.mjs`) with Node's built-in runner (Node 22.18 or newer).
