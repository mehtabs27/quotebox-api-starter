# QuoteBox API

A small Express and TypeScript API that saves a quote and reads it back. Quotes are kept in memory, so the list is empty again after a restart. There is no database and no frontend.

## Set up and run

You need Node.js 20.6 or later. Check with `node -v`.

1. Clone this repository and open its folder:

   ```bash
   git clone <repository-url>
   cd quotebox-api-starter
   ```

   To review the pull request before it is merged, also run `git switch build-quotebox`.

2. Install the packages:

   ```bash
   npm ci
   ```

3. Create a file named `.env` beside `package.json`, using `.env.example` as a guide:

   ```dotenv
   PORT=3000
   ```

4. Start the server:

   ```bash
   npm run dev
   ```

   You should see `QuoteBox is running at http://localhost:3000`. Stop it with **Ctrl+C**.

`PORT` must be a whole number from 1 to 65535. If it is missing, blank or invalid, the server stops with an error that says what to fix. `.env` is ignored by Git.

## Routes

| Request | Reply |
| --- | --- |
| `GET /health` | `200` and `{"status":"ok"}` |
| `GET /quotes` | `200` and an array of saved quotes. Starts as `[]` |
| `POST /quotes` with `{"text":" Keep going "}` | `201` and the saved quote, `{"id":1,"text":"Keep going"}` |
| `POST /quotes` with missing, blank or non-string `text` | `400` and `{"error":"text must be a non-empty string"}`. Nothing is saved |
| Any other route | `404` and `{"error":"Route not found"}` |

## Open and run the request collection

The collection is in `requests/quotebox-api` and opens in [Bruno](https://www.usebruno.com/), a free API client.

1. **Restart the server** so the list starts empty.
2. In Bruno, choose **Open Collection** and select the `requests/quotebox-api` folder.
3. Choose the **local** environment at the top right. It sets `baseURL` to `http://localhost:3000`. Change it there if your `PORT` is different.
4. Send the requests in order, from `health` to `unknown-route`. Each one has assertions, shown in the **Tests** tab of the response.

`list-after-rejected` comes after the three rejected requests. It should show only the one valid quote, which proves that nothing invalid was saved.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Reads `.env` and starts the server |
| `npm run typecheck` | Checks types without generating files |
| `npm run build` | Compiles TypeScript into `dist/` |

## AI review note

- **What AI drafted:** AI drafted `src/config.ts`, the routes in `src/app.ts`, the Bruno collection and this README, starting from the Kalvium starter.
- **How I checked it:** I started the server on my laptop and ran the 8-request collection in Bruno. All 8 passed. `create-quote` returned `201`, and missing, blank and number text each returned `400`. The list afterwards still held only the one valid quote. `npm run typecheck` also passed.
- **What I changed, or kept and why:** I kept the draft as it was. Broken JSON such as `{bad` returns `400` as Express's default HTML page, not JSON. I chose not to add a handler for it, because the assignment does not ask for one and nothing is saved.
