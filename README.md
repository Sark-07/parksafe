# 🅿️ ParkSafe — Smart Parking Marketplace

> A peer-to-peer parking space marketplace connecting vehicle owners with verified parking spaces from property owners, organizations, and small businesses.

**Launch City**: Kolkata, West Bengal 🇮🇳

## Tech Stack

| Layer | Technology |
|---|---|
| **Mobile** | React Native + Expo (SDK 56+) + TypeScript |
| **Backend** | Node.js + Express 5 + TypeScript |
| **Database** | PostgreSQL + PostGIS (geospatial) |
| **ORM** | Prisma |
| **Real-time** | Socket.io (WebSockets) |
| **Cache** | Redis (Upstash-compatible) |
| **Maps** | MapLibre + OpenFreeMap (free) |
| **Payments** | Razorpay |
| **Auth** | JWT + Firebase Phone Auth (OTP) |
| **Notifications** | FCM + In-App |
| **Support** | Chatwoot (self-hosted) |
| **Storage** | Supabase Storage + Cloudflare R2 |
| **Monorepo** | pnpm workspaces + Turborepo |

## Project Structure

```
parksafe/
├── apps/mobile/          # React Native Expo App
├── packages/shared/      # Shared types, validation, pricing logic
├── server/               # Express API + Prisma + Socket.io
├── pnpm-workspace.yaml   # Workspace config
└── turbo.json            # Turborepo pipeline
```

## Getting Started

### Prerequisites

- **Node.js** 20+
- **pnpm** 9+
- **PostgreSQL** 15+ with **PostGIS** extension
- **Redis** (optional for dev — app runs without it)

### Setup

```bash
# 1. Clone and install
git clone <repo-url> parksafe
cd parksafe
pnpm install

# 2. Setup database
# Create the PostgreSQL database
createdb parksafe
# Enable PostGIS
psql -d parksafe -c "CREATE EXTENSION IF NOT EXISTS postgis;"
psql -d parksafe -c "CREATE EXTENSION IF NOT EXISTS \"uuid-ossp\";"

# 3. Configure environment
cp server/.env.example server/.env
# Edit server/.env with your database credentials

# 4. Run Prisma migrations
pnpm db:push

# 5. Seed the database
pnpm db:seed

# 6. Start the backend
pnpm dev:server
```

The API will be available at `http://localhost:3000/api/v1`

### API Health Check

```bash
curl http://localhost:3000/health
```

### Key API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/v1/auth/send-otp` | Send OTP |
| `POST` | `/api/v1/auth/verify-otp` | Verify OTP & get tokens |
| `GET` | `/api/v1/users/me` | Get profile |
| `GET` | `/api/v1/plots?lat=22.55&lng=88.35&radius=5000` | Search nearby plots |
| `GET` | `/api/v1/plots/:id` | Plot details |
| `POST` | `/api/v1/bookings` | Create booking |
| `POST` | `/api/v1/pricing/calculate` | Calculate dynamic price |
| `GET` | `/api/v1/notifications` | List notifications |
| `POST` | `/api/v1/support/tickets` | Create support ticket |
| `POST` | `/api/v1/support/incidents` | Report safety incident |

## Development

```bash
# Backend dev server (hot reload)
pnpm dev:server

# Prisma Studio (database GUI)
cd server && pnpm db:studio

# Generate Prisma client after schema changes
pnpm db:generate

# Run migrations
pnpm db:migrate
```

## License

UNLICENSED — All rights reserved.
