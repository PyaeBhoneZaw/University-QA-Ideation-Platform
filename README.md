# EWSD Ideation Platform Group 7

## Frontend

### Prerequisites

- Make sure you have necessary environment variables in your `.env` file in client folder.

```bash
VITE_BASE_API_URL=https://the-bonds-api.fly.dev
```

- node version `22.12.0`.

### Instructions

1. `cd` into client folder

```bash
cd ./client
```

2. Install the dependencies.

```bash
npm install
```

3. Run the app.

```bash
npm run dev
```

4. Build the app (Optional)

```bash
npm run build
```

## Backend

### Prerequisites

- Make sure you have necessary environment variables in your `.env` file in server folder.

```bash
PORT=3000
DATABASE_URL=postgres://<username>:<password>@localhost:5432/ewsd

FRONTEND_URLS="http://localhost:3000 https://67d821dfc8a27921b66fb23e--bond-ewsd7.netlify.app https://bond-ewsd7.netlify.app"


SUPABASE_PROJECT_URL=
SUPABASE_ANON_KEY=

SMTP_HOST=smtp.ethereal.email
SMTP_USER=dayne.okeefe@ethereal.email
SMTP_PASS=F3PGPVWzvuHYgpq1Fj
SMTP_PORT=587
APP_ENV=
```

- node version `v22.12.0`.

- PostgreSQL Version 15 or above.

- Make sure you have create a database in your PostgreSQL server.

### Instructions

1. `cd` into server folder

```bash
cd ./server
```

2. Install the dependencies.

```bash
npm install
```

3. Run the app.

```bash
npm run dev
```

4. Build the app (Optional)

```bash
npm run build
```
