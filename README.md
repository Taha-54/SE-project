# HostelHero PK — Smart Hostel Marketplace

An all-in-one smart hostel ecosystem for Pakistani students: verified hostels, safety scores, room management, food marketplace, and more.

## Tech Stack

- **Backend:** Node.js + Express
- **Database:** PostgreSQL
- **Frontend:** Next.js 14
- **ORM:** Prisma
- **Hosting:** Render / AWS

## Quick Start

### Prerequisites

- Node.js 20+
- PostgreSQL 15+
- npm or yarn

### 1. Clone and install

```bash
git clone <repo-url>
cd hostelhero-pk
```

### 2. Backend setup (run this first — required for API)

> **Important:** The frontend proxies API requests to the backend. You must start the backend before the frontend, or you will see `ECONNREFUSED` errors when loading hostels/food.

```bash
cd backend
cp .env.example .env
# Edit .env: set DATABASE_URL, JWT_SECRET
npm install
npx prisma generate
npx prisma db push
npm run db:seed
npm run dev
```

Backend runs at `http://localhost:5000`.

### 3. Frontend setup

```bash
cd frontend
cp .env.example .env.local
# Set NEXT_PUBLIC_API_URL=http://localhost:5000
npm install
npm run dev
```

Frontend runs at `http://localhost:3000`.

### 4. Demo accounts (after seed)

| Role   | Email                | Password   |
|--------|----------------------|------------|
| Owner  | owner@hostelhero.pk  | password123|
| Student| student@hostelhero.pk| password123|
| Cook   | cook@hostelhero.pk   | password123|

## Project Structure

```
hostelhero-pk/
├── backend/          # Express API
│   ├── prisma/       # Schema, migrations, seed
│   └── src/
│       ├── controllers/
│       ├── services/
│       ├── routes/
│       └── middleware/
├── frontend/         # Next.js app
│   └── src/app/
├── docs/             # Design document
└── .github/          # CI/CD
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/v1/auth/register | Register user |
| POST | /api/v1/auth/login | Login |
| GET | /api/v1/hostels | List hostels (filters) |
| GET | /api/v1/hostels/:id | Get hostel details |
| POST | /api/v1/hostels | Create hostel (Owner) |
| GET | /api/v1/rooms/hostel/:id | Rooms by hostel |
| GET | /api/v1/food-providers | List food providers |
| GET | /api/v1/reviews/hostel/:id | Reviews by hostel |
| POST | /api/v1/reviews/hostel/:id | Add review |
| POST | /api/v1/bookings | Create booking |
| POST | /api/v1/complaints | Submit complaint |

## Documentation

See [docs/SOFTWARE_ENGINEERING_DESIGN_DOCUMENT.md](docs/SOFTWARE_ENGINEERING_DESIGN_DOCUMENT.md) for full architecture, data modeling, trade-offs, and evaluation alignment.

## License

MIT
