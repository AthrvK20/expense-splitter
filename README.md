# Group Expense Splitter

A small full-stack app for splitting shared expenses with friends. Create a group with fixed member names, share the link, add expenses, and see who owes what. There is no login: the long random id in the group's link is the access.

**Live app:** https://expense-splitter-client.vercel.app
<!-- **Live API:** `<your-render-server-address>` -->

> The server runs on a free plan and sleeps after about 15 minutes without use. The first request after a sleep can take 30 seconds or more. This is normal.

<!-- TODO: add a screenshot here -->

## Features

- Create a group with a name and at least 2 members (one per line).
- Shareable link for each group, with a copy-link button.
- Paste a group id or a full group link to open another group.
- Add, edit and delete expenses (payer, amount in rupees, optional description and date).
- Filter expenses by payer. The filter is saved in the URL, so it survives a reload.
- Balances page: what each member paid, their share, and whether they are owed money or owe money.
- Responsive layout, checked at phone width.

## Built with

- **Client:** React 19, React Router, Vite, plain CSS
- **Server:** Node.js, Express 5, Mongoose
- **Database:** MongoDB (Atlas)
- **Hosting:** Vercel (client), Render (server)
- **Tools:** Git, GitHub, Postman

## How the money works

- Amounts are stored as whole **paise** (integers), never as decimals, to avoid rounding errors. The client converts rupees to paise once, with rounding, before sending.
- Each expense is split equally between all members, one expense at a time.
- Everyone gets the rounded-down share. Any leftover paise go to the payer's share.
- A **positive** balance means the member is owed money. A **negative** balance means they owe money.
- All balances in a group always add up to 0.

## Project structure

```
splitter/
  client/    React app (Vite)
  server/    Express API
```

## Run it on your computer

You need Node.js and a MongoDB database (local, or an Atlas cluster).

### 1. Server

```
cd server
npm install
```

Create `server/.env` with:

```
MONGODB_URI=<your MongoDB connection string>
CLIENT_URL=http://localhost:5173
```

`CLIENT_URL` must match the address Vite prints, with no slash at the end. The server will not start without it.

Then start it:

```
npm run dev
```

The server runs on port 3000 by default. `npm run seed` creates 3 test groups and prints their ids. Only run it against a local database.

### 2. Client

```
cd client
npm install
```

Create `client/.env` with:

```
VITE_API_URL=http://localhost:3000/api
```

Then start it:

```
npm run dev
```

Restart the dev server after changing any `.env` file.

## API

All routes start with `/api`. Errors always look like `{ "error": "Name: message" }`.

| Method | Route | What it does |
|---|---|---|
| POST | `/groups` | Create a group. Body: `{ groupName, members }`. Returns `{ groupId }` |
| GET | `/groups/:groupId` | Get a group |
| GET | `/groups/:groupId/expenses` | Get the expenses |
| POST | `/groups/:groupId/expenses` | Add an expense. Body: `{ paidBy, amountPaise, description, date }` |
| PATCH | `/groups/:groupId/expenses/:eid` | Update only the fields that are sent |
| DELETE | `/groups/:groupId/expenses/:eid` | Delete an expense |
| GET | `/groups/:groupId/balances` | Get `{ member, paid, share, balance }` for each member |
| GET | `/health` | Check that the server is running |

## Pages

| Address | Page |
|---|---|
| `/` | Create a group |
| `/g/:groupId` | Expenses (with the filter, edit and delete) |
| `/g/:groupId/balances` | Balances |
| `/g/:groupId/add-expense` | Add an expense |
| anything else | Page not found |

## Deployment

- **Client (Vercel):** `VITE_API_URL` is set in Vercel's environment variables and baked in when the client is built, so the client must be built again after changing it. `client/vercel.json` sends every path to `index.html` so page reloads work.
- **Server (Render):** `MONGODB_URI` and `CLIENT_URL` are set in Render's environment variables. `CLIENT_URL` is the live client address, with no slash at the end.
- **Database (Atlas):** only my own address and Render's outbound IP ranges are allowed. If the server ever cannot reach the database, compare Render's Outbound tab with Atlas's Network Access list.

## Known limits (version 1)

- There is no login. Anyone with a group's link can see and change that group, so only share it with people you trust.
- Members are fixed when the group is created.
- Equal splits only.
- The free server sleeps when idle.

## Planned for later

- Unequal splits
- Settlements
- Adding members to an existing group
- "Who pays whom" suggestions

## About

My first full-stack project, built while learning React, Node, Express and MongoDB.