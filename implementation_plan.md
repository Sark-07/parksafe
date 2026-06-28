# ParkSafe — Smart Parking Marketplace App

A peer-to-peer parking space marketplace connecting vehicle owners with verified parking spaces from property owners, organizations, and small businesses.

**Launch City**: Kolkata, West Bengal 🇮🇳

---

## 1. Feasibility Study & Market Analysis

### Market Opportunity

| Metric | Data |
|---|---|
| **Global Smart Parking Market** | $7.8B+ (2025), CAGR >20% through 2035 |
| **Key Growth Drivers** | Urbanization, smart city initiatives, EV adoption |
| **Fastest Growing Region** | Asia-Pacific (India is a prime target) |
| **Revenue Model Benchmark** | 15–30% commission per transaction (SpotHero, ParkWhiz) |

### Competitive Landscape

| Competitor | Positioning | Gap We Fill |
|---|---|---|
| **SpotHero** | Hourly/daily reservations (North America) | No P2P space sharing, no two-wheeler support |
| **ParkWhiz/Flash** | Event parking, navigation integration | Enterprise-focused, not community-driven |
| **ParkMobile** | On-street/metered parking | No private space listings |
| **JustPark** | UK-focused P2P parking | Limited Asia presence |

### Our Differentiation
- **Two-wheeler + Four-wheeler support** (critical for Indian market)
- **Interactive parking map** with real-time slot selection
- **CCTV live feed integration** (Phase 2 — unique safety proposition)
- **Verified plots** with KYC for property owners
- **Hyperlocal focus** on underutilized private/commercial spaces
- **Dynamic pricing** based on location, demand, timing, and occasion
- **Seamless customer care** for both consumers and space providers
- **Zero map API costs** using fully open-source MapLibre + OpenFreeMap

### Why Kolkata First?
- Large two-wheeler population with severe parking congestion in areas like Park Street, Salt Lake, New Town, Esplanade
- Growing IT sector in Salt Lake/Rajarhat with commercial parking demand
- Lower competition — no major parking marketplace presence
- Cost-effective for MVP validation before scaling to other metro cities

### Feasibility Verdict: ✅ HIGH

> [!TIP]
> The Indian smart parking market is underserved for P2P private space sharing. SpotHero/ParkWhiz dominate North America but focus on commercial garages. Kolkata presents an ideal launch city with high demand, low competition, and a mix of commercial/residential zones with underutilized private parking.

---

## 2. App Name & Brand

**ParkSafe** — Communicates both parking convenience and vehicle safety (CCTV proposition).

---

## 3. Technical Architecture

### 3.1 High-Level System Architecture

```mermaid
graph TB
    subgraph "Mobile App - React Native / Expo"
        A["Client App<br/>React Native + TypeScript"]
        B["MapLibre<br/>maplibre-react-native"]
        C["SVG Parking Map<br/>react-native-svg"]
        D["WebSocket Client<br/>Socket.io-client"]
    end

    subgraph "API Gateway and Backend - Node.js"
        E["REST API<br/>Express + TypeScript"]
        F["WebSocket Server<br/>Socket.io"]
        G["Auth Service<br/>JWT + OTP"]
        H["Payment Service<br/>Razorpay SDK"]
        I["Notification Service<br/>FCM + In-App"]
        J2["Support Service<br/>Chatwoot Integration"]
    end

    subgraph "Data Layer"
        J["PostgreSQL<br/>Primary DB + PostGIS"]
        K["Redis<br/>Real-time Cache + Pub/Sub"]
        L["S3/CloudFront<br/>Media Storage"]
    end

    subgraph "External Services"
        M["OpenFreeMap<br/>Free Vector Tiles"]
        N["Razorpay Payment Gateway"]
        O["Firebase Cloud Messaging"]
        P["MSG91<br/>OTP + Critical SMS"]
        Q["Chatwoot<br/>Customer Support"]
    end

    A --> E
    A --> B
    A --> C
    A --> D
    D <--> F
    E --> J
    E --> K
    F --> K
    E --> L
    G --> P
    H --> N
    I --> O
    J2 --> Q
    B --> M
```

### 3.2 Tech Stack Decision Matrix — Zero-Cost MVP

| Layer | Technology | Free Tier | Cost |
|---|---|---|---|
| **Mobile Framework** | React Native + Expo (SDK 56+) | Unlimited | **$0** |
| **Language** | TypeScript (full-stack) | Unlimited | **$0** |
| **Backend Hosting** | Render (Hobby) | 750 hrs/month | **$0** |
| **Backend Runtime** | Node.js (Express) | — | **$0** |
| **Real-Time Engine** | Socket.io (WebSockets) | — | **$0** |
| **Database + Auth** | Supabase (PostgreSQL + PostGIS) | 500MB DB, 50K MAU auth, 1GB storage | **$0** |
| **Cache / Pub-Sub** | Upstash Redis (Serverless) | 10K commands/day, 256MB | **$0** |
| **OTP / Phone Auth** | Firebase Phone Auth | 10K verifications/month | **$0** |
| **Payments** | Razorpay | Commission-based, no upfront | **$0** |
| **Maps** | MapLibre + OpenFreeMap | Unlimited, no API key | **$0** |
| **Geocoding** | Nominatim (OSM) | Free, self-hostable | **$0** |
| **Parking Map** | react-native-svg + gesture-handler | — | **$0** |
| **State Management** | Zustand + TanStack Query | — | **$0** |
| **Push Notifications** | Firebase Cloud Messaging (FCM) | Unlimited | **$0** |
| **In-App Notifications** | Custom (Supabase Realtime) | Included in Supabase free | **$0** |
| **Customer Support** | Chatwoot (self-hosted on Render) | Unlimited agents | **$0** |
| **File Storage** | Supabase Storage (images) + Cloudflare R2 (CCTV) | 1GB + 10GB | **$0** |
| **CCTV Footage** | Cloudflare R2 + 14-day lifecycle | 10GB free, zero egress | **$0** |
| **ORM** | Prisma | — | **$0** |
| **SMS (Critical only)** | Firebase Phone Auth (reuse) + FCM | Minimal SMS via Firebase | **$0** |

> [!IMPORTANT]
> **Total MVP infrastructure cost: $0/month**. Every service uses a free tier. Razorpay charges only on transactions (commission-based). SMS costs are eliminated by using Firebase Phone Auth's free 10K/month OTP tier and relying on push notifications + in-app for all non-OTP communication.

### Free Tier Limits & Scale Trigger Points

| Service | Free Limit | When to Upgrade | Paid Cost |
|---|---|---|---|
| Supabase | 500MB DB, 50K MAU | ~5,000 active users | $25/mo |
| Upstash Redis | 10K commands/day | ~2,000 concurrent bookings | $10/mo |
| Render | 750 hrs/month (sleeps after 15 min) | Cold starts unacceptable | $7/mo |
| Cloudflare R2 | 10GB storage | ~200 CCTV-equipped plots | $0.015/GB/mo |
| Firebase Auth | 10K phone verifications/month | ~8,000 new signups/month | $0.01/SMS |

---

## 4. User Roles & Core Features

### 4.1 User Roles

```mermaid
graph LR
    subgraph "Roles"
        A["🚗 Client<br/>(Vehicle Owner)"]
        B["🏢 Provider<br/>(Space Owner)"]
        C["🛡️ Admin<br/>(ParkSafe Team)"]
    end
```

### 4.2 Feature Matrix — Phase 1 (MVP)

#### Client (Vehicle Owner)

| Feature | Description | Priority |
|---|---|---|
| **Onboarding** | Phone OTP signup, profile setup, vehicle registration | P0 |
| **Discover Plots** | MapLibre map view of nearby verified plots with real-time availability | P0 |
| **Plot Details** | Photos, address, dynamic pricing breakdown, amenities, ratings, distance | P0 |
| **Interactive Parking Map** | SVG map of the plot with individual slot selection (car/bike) | P0 |
| **Book & Pay** | Select slot → choose duration → see price breakdown → pay via UPI/Card → confirm | P0 |
| **Active Booking** | Timer, navigation to plot, extend duration, end early | P0 |
| **Booking History** | Past bookings, receipts, re-book option | P1 |
| **Ratings & Reviews** | Rate the parking experience after each booking | P1 |
| **Notifications** | In-app notifications (primary) + SMS for critical alerts | P0 |
| **Customer Support** | In-app chat support via Chatwoot, ticket tracking, FAQ | P0 |
| **Wallet** | In-app wallet for quick payments, refunds credited here | P1 |

#### Provider (Space Owner)

| Feature | Description | Priority |
|---|---|---|
| **Registration** | Business/individual signup with KYC verification | P0 |
| **Plot Setup** | Add plot address, photos, operating hours, location zone | P0 |
| **Parking Map Builder** | Visual tool to define parking layout (slots, rows, types) | P0 |
| **Slot Management** | Mark slots as available/unavailable/maintenance | P0 |
| **Booking Dashboard** | View incoming bookings, current occupancy, revenue | P0 |
| **Earnings** | Track earnings per completed booking, payout history | P0 |
| **Customer Support** | In-app provider support chat, dispute filing, help center | P0 |
| **CCTV Registration** | Register camera feeds (Phase 2 integration point) | P2 |

#### Admin Panel (Web Dashboard — Phase 1.5)

| Feature | Description | Priority |
|---|---|---|
| **Provider Verification** | Review and approve/reject provider KYC documents | P0 |
| **Plot Approval** | Review and approve plot listings | P0 |
| **User Management** | View/manage clients and providers | P1 |
| **Analytics** | Revenue, bookings, popular areas, growth metrics | P1 |
| **Dispute Resolution** | Handle booking disputes, process refunds | P1 |
| **Support Dashboard** | Manage all support tickets from Chatwoot | P1 |

---

## 5. Database Schema (Core Models)

```mermaid
erDiagram
    User ||--o{ Vehicle : owns
    User ||--o{ Booking : makes
    User ||--o{ ParkingPlot : manages
    User ||--o{ Review : writes

    ParkingPlot ||--o{ ParkingSlot : contains
    ParkingPlot ||--o{ PlotImage : has
    ParkingPlot ||--o{ Review : receives

    ParkingSlot ||--o{ Booking : booked_for

    Booking ||--|| Payment : has

    User {
        uuid id PK
        string phone UK
        string name
        enum role "CLIENT | PROVIDER | ADMIN"
        string email
        string avatar_url
        boolean is_verified
        jsonb kyc_data
        timestamp created_at
    }

    Vehicle {
        uuid id PK
        uuid user_id FK
        enum type "TWO_WHEELER | FOUR_WHEELER"
        string registration_number UK
        string make
        string model
        string color
    }

    ParkingPlot {
        uuid id PK
        uuid provider_id FK
        string name
        string address
        string city "Kolkata"
        string zone "POSH | STANDARD | SUBURBAN"
        float latitude
        float longitude
        geography location "PostGIS POINT"
        int total_car_slots
        int total_bike_slots
        decimal base_price_car "Base hourly rate"
        decimal base_price_bike "Base hourly rate"
        jsonb operating_hours
        jsonb amenities
        jsonb parking_layout "SVG layout config"
        enum status "PENDING | APPROVED | REJECTED | SUSPENDED"
        float rating
        int review_count
        timestamp created_at
    }

    ParkingSlot {
        uuid id PK
        uuid plot_id FK
        string slot_label "A1, A2, B1..."
        enum type "CAR | BIKE"
        int row_index
        int col_index
        enum status "AVAILABLE | OCCUPIED | RESERVED | MAINTENANCE"
        timestamp updated_at
    }

    Booking {
        uuid id PK
        uuid client_id FK
        uuid slot_id FK
        uuid plot_id FK
        uuid vehicle_id FK
        timestamp start_time
        timestamp end_time
        int duration_hours
        decimal base_amount
        decimal surge_multiplier
        decimal total_amount
        decimal platform_fee
        decimal provider_amount
        enum status "PENDING | ACTIVE | COMPLETED | CANCELLED | EXPIRED"
        enum payout_status "PENDING | PROCESSING | PAID"
        timestamp completed_at
        timestamp created_at
    }

    Payment {
        uuid id PK
        uuid booking_id FK
        string razorpay_payment_id
        string razorpay_order_id
        decimal amount
        decimal platform_fee
        decimal provider_payout
        enum status "INITIATED | SUCCESS | FAILED | REFUNDED"
        jsonb metadata
        timestamp created_at
    }

    Review {
        uuid id PK
        uuid user_id FK
        uuid plot_id FK
        uuid booking_id FK
        int rating "1-5"
        string comment
        timestamp created_at
    }

    PlotImage {
        uuid id PK
        uuid plot_id FK
        string url
        boolean is_primary
        int sort_order
    }

    SupportTicket {
        uuid id PK
        uuid user_id FK
        uuid booking_id FK
        string chatwoot_conversation_id
        enum category "BOOKING | PAYMENT | SAFETY | GENERAL"
        enum status "OPEN | IN_PROGRESS | RESOLVED | CLOSED"
        enum priority "LOW | MEDIUM | HIGH | URGENT"
        string subject
        timestamp created_at
        timestamp resolved_at
    }

    Notification {
        uuid id PK
        uuid user_id FK
        string title
        string body
        enum type "BOOKING | PAYMENT | PROMO | SUPPORT | SAFETY | SYSTEM"
        enum channel "IN_APP | PUSH"
        boolean is_read
        jsonb metadata
        timestamp created_at
    }

    PricingZone {
        uuid id PK
        string name "Park Street, Salt Lake..."
        enum tier "POSH | STANDARD | SUBURBAN"
        decimal car_base_rate
        decimal bike_base_rate
        jsonb peak_hours "time ranges with multipliers"
        jsonb occasion_surcharges "festivals, events"
        geography boundary "PostGIS POLYGON"
        timestamp updated_at
    }

    SafetyIncident {
        uuid id PK
        uuid reported_by FK
        uuid booking_id FK
        uuid plot_id FK
        enum category "LOST_ITEM | THEFT | FRAUD | VEHICLE_DAMAGE | HARASSMENT | OTHER"
        enum severity "LOW | MEDIUM | HIGH | CRITICAL"
        enum status "REPORTED | INVESTIGATING | EVIDENCE_COLLECTED | RESOLVED | ESCALATED"
        string description
        jsonb evidence_urls "photos, CCTV snapshots"
        string cctv_footage_url "Cloudflare R2 pre-signed URL"
        string police_report_number
        boolean cctv_reviewed
        timestamp incident_time
        timestamp reported_at
        timestamp resolved_at
        timestamp data_expires_at "auto-delete after 14 days"
    }
```

---

## 6. Real-Time Architecture

### Slot Status Update Flow

```mermaid
sequenceDiagram
    participant C as Client App
    participant WS as WebSocket Server
    participant R as Redis Pub/Sub
    participant DB as PostgreSQL

    C->>WS: connect & subscribe(plot_id)
    WS->>R: JOIN room: plot:{plot_id}

    Note over C, DB: When a booking is confirmed...

    C->>WS: BOOK slot A3
    WS->>DB: UPDATE slot status → RESERVED
    WS->>R: PUBLISH slot_update to plot:{plot_id}
    R->>WS: Broadcast to all subscribers
    WS->>C: EVENT: slot_status_changed {A3: RESERVED}

    Note over C, DB: All clients viewing this plot see instant update
```

### Key Real-Time Events

| Event | Direction | Description |
|---|---|---|
| `slot_status_changed` | Server → Client | Slot becomes available/occupied/reserved |
| `booking_confirmed` | Server → Client | Booking confirmation with slot details |
| `booking_expiring` | Server → Client | 10-min warning before booking expires |
| `plot_capacity_update` | Server → Client | Overall availability count changed |
| `price_update` | Server → Client | Dynamic price changed due to demand shift |
| `support_message` | Server → Client | New support chat message received |

---

## 7. Security & Data Protection

### Authentication & Authorization
- **Phone OTP Authentication** via Firebase Phone Auth — 10K free verifications/month
- **JWT Access Tokens** (15-min expiry) + **Refresh Tokens** (7-day, rotated on use)
- **Role-Based Access Control (RBAC)** — Client, Provider, Admin with granular permissions
- **Device binding** — Tie sessions to device fingerprints to prevent token theft

### Payment Security
- **PCI DSS Scope Minimization** — Never touch raw card data; use Razorpay's hosted checkout
- **Razorpay** is RBI-authorized PA — handles UPI, cards, wallets natively
- **Split Payments** — Platform fee auto-deducted, provider payout via Razorpay Route
- **Payout on Completion** — Provider receives payout only after booking is successfully completed
- **No card data storage** — All tokenization handled by Razorpay

### Data Protection
- **Encryption at rest** — AES-256 for database (RDS encryption)
- **Encryption in transit** — TLS 1.3 for all API calls and WebSocket connections
- **KYC Document Encryption** — Separate encrypted S3 bucket with restricted IAM policies
- **Rate Limiting** — Express rate-limiter on all API endpoints (100 req/min general, 5 req/min for auth)
- **Input Validation** — Zod schema validation on all API inputs
- **SQL Injection Prevention** — Prisma ORM parameterized queries
- **CORS & Helmet** — Strict origin policies, security headers

### Infrastructure Security
- **VPC Isolation** — Database and cache in private subnets
- **WAF** — AWS WAF in front of API Gateway
- **Secrets Management** — AWS Secrets Manager for API keys and credentials
- **Audit Logging** — All admin actions and payment events logged to separate audit table

---

## 8. Project Structure

```
the-parking-project/
├── apps/
│   └── mobile/                          # React Native Expo App
│       ├── app/                         # Expo Router (file-based routing)
│       │   ├── (auth)/                  # Auth screens (login, OTP, signup)
│       │   ├── (client)/                # Client tab navigator
│       │   │   ├── (tabs)/
│       │   │   │   ├── home.tsx         # MapLibre view + nearby plots
│       │   │   │   ├── bookings.tsx     # Active & past bookings
│       │   │   │   ├── wallet.tsx       # Wallet & transactions
│       │   │   │   └── profile.tsx      # User profile & settings
│       │   │   ├── plot/[id].tsx        # Plot detail screen
│       │   │   ├── parking-map/[id].tsx # Interactive slot selection
│       │   │   ├── booking/[id].tsx     # Booking confirmation & active
│       │   │   └── support/             # Customer support screens
│       │   │       ├── index.tsx        # Support home (FAQ + chat)
│       │   │       └── ticket/[id].tsx  # Ticket detail view
│       │   ├── (provider)/              # Provider tab navigator
│       │   │   ├── (tabs)/
│       │   │   │   ├── dashboard.tsx    # Occupancy & revenue overview
│       │   │   │   ├── plots.tsx        # Manage plots
│       │   │   │   ├── earnings.tsx     # Earnings & payouts
│       │   │   │   └── profile.tsx      # Provider profile
│       │   │   ├── plot-setup/          # Plot creation wizard
│       │   │   ├── map-builder/         # Parking layout builder
│       │   │   └── support/             # Provider support screens
│       │   ├── _layout.tsx              # Root layout
│       │   └── index.tsx                # Entry/splash redirect
│       ├── components/
│       │   ├── ui/                      # Reusable UI primitives
│       │   ├── maps/                    # MapLibre components
│       │   ├── parking/                 # Parking map components
│       │   ├── booking/                 # Booking flow components
│       │   ├── support/                 # Chat & support widgets
│       │   └── notifications/           # In-app notification components
│       ├── hooks/                       # Custom hooks
│       ├── services/                    # API clients, socket, chatwoot
│       ├── stores/                      # Zustand stores
│       ├── theme/                       # Light & dark mode themes
│       ├── types/                       # TypeScript types/interfaces
│       ├── utils/                       # Utility functions
│       ├── constants/                   # Config, dimensions
│       └── assets/                      # Images, fonts, icons, offline tiles
│
├── packages/
│   └── shared/                          # Shared types & validation schemas
│       ├── types/                       # Shared TypeScript interfaces
│       ├── validation/                  # Zod schemas (shared FE/BE)
│       └── pricing/                     # Dynamic pricing calculation logic
│
├── server/                              # Node.js Backend
│   ├── src/
│   │   ├── config/                      # Environment, database config
│   │   ├── middleware/                  # Auth, validation, rate-limiting
│   │   ├── modules/
│   │   │   ├── auth/                    # Auth controller, service, routes
│   │   │   ├── user/                    # User management
│   │   │   ├── plot/                    # Parking plot CRUD + geospatial
│   │   │   ├── slot/                    # Slot management + real-time
│   │   │   ├── booking/                 # Booking lifecycle + payout trigger
│   │   │   ├── payment/                 # Razorpay integration
│   │   │   ├── pricing/                 # Dynamic pricing engine
│   │   │   ├── review/                  # Ratings & reviews
│   │   │   ├── support/                 # Chatwoot integration
│   │   │   └── notification/            # In-app + push + SMS notifications
│   │   ├── socket/                      # WebSocket event handlers
│   │   ├── jobs/                        # Background jobs (expiry, payouts, pricing)
│   │   ├── prisma/                      # Prisma schema & migrations
│   │   └── utils/                       # Helpers, logger, error handling
│   ├── prisma/
│   │   ├── schema.prisma
│   │   ├── migrations/
│   │   └── seed.ts                      # Kolkata seed data
│   ├── package.json
│   └── tsconfig.json
│
├── admin/                               # Admin Web Dashboard (Phase 1.5)
│   └── (Next.js app - deferred)
│
├── package.json                         # Root workspace config
├── pnpm-workspace.yaml
├── turbo.json                           # Turborepo config
└── README.md
```

---

## 9. UX & Design System

### Color Palette — Neutral & Premium (Light + Dark Mode)

#### Dark Mode (Default)
| Token | Hex | Usage |
|---|---|---|
| `--bg-primary` | `#0F0F0F` | App background |
| `--bg-secondary` | `#1A1A1A` | Card backgrounds |
| `--bg-tertiary` | `#262626` | Input fields, elevated surfaces |
| `--surface` | `#2D2D2D` | Bottom sheets, modals |
| `--text-primary` | `#F5F5F5` | Primary text |
| `--text-secondary` | `#A3A3A3` | Secondary/muted text |
| `--text-tertiary` | `#737373` | Placeholder text |
| `--border` | `#333333` | Subtle borders |
| `--divider` | `#1F1F1F` | Section dividers |

#### Light Mode
| Token | Hex | Usage |
|---|---|---|
| `--bg-primary` | `#FAFAFA` | App background |
| `--bg-secondary` | `#FFFFFF` | Card backgrounds |
| `--bg-tertiary` | `#F5F5F5` | Input fields, elevated surfaces |
| `--surface` | `#FFFFFF` | Bottom sheets, modals |
| `--text-primary` | `#171717` | Primary text |
| `--text-secondary` | `#525252` | Secondary/muted text |
| `--text-tertiary` | `#A3A3A3` | Placeholder text |
| `--border` | `#E5E5E5` | Subtle borders |
| `--divider` | `#F0F0F0` | Section dividers |

#### Shared Semantic Colors (Both Modes)
| Token | Hex | Usage |
|---|---|---|
| `--accent` | `#4ADE80` | Available slots, success, CTA buttons |
| `--accent-pressed` | `#22C55E` | Pressed state |
| `--warning` | `#FBBF24` | Expiring, surge pricing indicator |
| `--danger` | `#EF4444` | Occupied, errors, cancel |
| `--info` | `#60A5FA` | Selected slot, info badges |

> [!NOTE]
> Theme follows system preference by default, with a manual toggle in Settings. Theme state persisted via `AsyncStorage`.

### Typography
- **Primary Font**: Inter (Google Fonts) — clean, modern, excellent readability
- **Headings**: Inter Bold / Semibold
- **Body**: Inter Regular / Medium
- **Monospace**: JetBrains Mono (slot labels, booking codes)

### Key UX Principles

1. **Map-first experience** — Home screen opens directly to MapLibre map centered on Kolkata with nearby plots
2. **3-tap booking** — Select plot → Select slot → Pay & confirm
3. **Dynamic price transparency** — Price breakdown shown before payment (base + surge + occasion)
4. **Real-time visual feedback** — Slots change color instantly (green→yellow→red)
5. **Haptic feedback** — Subtle vibrations on slot selection and booking confirmation
6. **Skeleton loading** — No blank screens; show shimmer placeholders during data fetch
7. **Pull-to-refresh** — Natural gesture for updating plot/slot availability
8. **Bottom sheet navigation** — Plot details slide up as bottom sheets over the map
9. **Micro-animations** — Slot pulse on availability change, card entry animations, progress indicators
10. **Seamless support access** — Floating support button on every screen, in-app chat opens instantly
11. **Offline resilience** — Cached map tiles for Kolkata, last-known availability shown with staleness indicator

---

## 10. Business Model & Dynamic Pricing

### Revenue Flow

```mermaid
graph LR
    A["Client Pays Dynamic Price"] --> B["ParkSafe Platform"]
    B -->|"80%"| C["Provider Payout<br/>After Booking Completes"]
    B -->|"20%"| D["Platform Revenue"]

    style D fill:#4ADE80,color:#000
```

### Dynamic Pricing Algorithm

Price is calculated dynamically based on multiple factors:

```
final_price = base_rate × zone_multiplier × demand_multiplier × time_multiplier × occasion_multiplier
```

| Factor | Logic | Example |
|---|---|---|
| **Base Rate** | Minimum hourly rate per vehicle type | Car: ₹30/hr, Bike: ₹10/hr |
| **Zone Multiplier** | Based on location tier | Posh (Park Street): 2.0x, Standard (Salt Lake): 1.5x, Suburban: 1.0x |
| **Demand Multiplier** | Real-time occupancy of the plot | >80% full: 1.5x, 50-80%: 1.2x, <50%: 1.0x |
| **Time Multiplier** | Peak vs off-peak hours | Peak (9AM-11AM, 5PM-9PM): 1.3x, Off-peak: 1.0x, Night: 0.8x |
| **Occasion Multiplier** | Festivals, events, holidays | Durga Puja: 2.0x, Match day: 1.8x, Weekend: 1.1x, Normal: 1.0x |

> [!NOTE]
> **Price cap**: Maximum surge multiplier capped at 3x base rate to prevent price gouging. Users always see a full price breakdown before confirming.

### Cancellation Policy

| Timing | Refund |
|---|---|
| **15+ minutes before start** | 100% refund |
| **5-15 minutes before start** | 50% refund (to wallet) |
| **Less than 5 minutes / after start** | No refund |

### Provider Payout Policy
- **Trigger**: Payout is initiated **after successful booking completion** (client parks and leaves)
- **Settlement**: Processed within 24 hours of completion via Razorpay Route
- **Split**: 80% to provider, 20% platform fee (auto-deducted)
- **Method**: Direct bank transfer to provider's registered account

### Revenue Streams
| Stream | Model | Phase |
|---|---|---|
| **Booking Commission** | 20% of every transaction | Phase 1 |
| **Dynamic Pricing Margins** | Higher margins during surge pricing | Phase 1 |
| **Provider Subscription** | Premium listing, analytics dashboard | Phase 2 |
| **Advertising** | Promoted plots, banner ads from auto services | Phase 3 |
| **Data Licensing** | Parking demand heatmaps for city planners | Phase 3 |

---

## 11. Customer Care, Safety & Notifications

### Notification Strategy (Zero SMS Cost)

| Channel | Use Case | Technology | Cost |
|---|---|---|---|
| **In-App Notifications** | All booking updates, slot changes, promos, support replies, safety alerts | Supabase Realtime + Zustand store | **$0** |
| **Push Notifications** | Booking confirmation, expiry warning, support messages, safety alerts | Firebase Cloud Messaging (FCM) | **$0** |
| **OTP Only** | Phone verification during signup | Firebase Phone Auth | **$0** (10K/mo free) |

> [!IMPORTANT]
> **No SMS costs**: OTP uses Firebase Phone Auth (free tier). All other notifications go through in-app + push (FCM). No per-message SMS charges.

### Customer Support System

```mermaid
graph TB
    subgraph "Client/Provider App"
        A["Floating Support Button"]
        B["In-App Chat Widget"]
        C["FAQ / Help Center"]
        D["Ticket History"]
        E2["Safety Quick Actions"]
    end

    subgraph "Chatwoot - Self-Hosted on Render"
        E["Agent Dashboard"]
        F["Auto-Assignment"]
        G["Canned Responses"]
        H["Conversation History"]
    end

    subgraph "Safety System"
        I["Incident Report Form"]
        J["CCTV Footage Access"]
        K["Evidence Collection"]
        L["Escalation Engine"]
    end

    A --> B
    A --> C
    A --> E2
    E2 --> I
    E2 --> J
    B <--> E
    E --> F
    F --> G
    E --> H
    D --> H
    I --> K
    J --> K
    K --> L
    L --> E
```

**Why Chatwoot?**
- 100% open-source (MIT license), self-hosted on Render = **zero cost**
- Omnichannel support (in-app, email, WhatsApp in future)
- React Native SDK available
- AI-powered suggested replies for faster resolution
- Full conversation history linked to user/booking

### Support Categories & SLA

| Category | Severity | Response SLA | Resolution SLA | Auto-Escalation |
|---|---|---|---|---|
| **🔴 Theft / Vehicle Stolen** | CRITICAL | 15 minutes | 24 hours | Immediate admin alert |
| **🔴 Fraud / Unauthorized Charges** | CRITICAL | 15 minutes | 24 hours | Auto-freeze account |
| **🟠 Vehicle Damage** | HIGH | 30 minutes | 48 hours | CCTV review triggered |
| **🟠 Lost Items** | HIGH | 30 minutes | 48 hours | Provider notified |
| **🟡 Booking Dispute** | MEDIUM | 1 hour | 72 hours | Standard queue |
| **🟢 General Inquiry** | LOW | 4 hours | 5 days | Standard queue |

### Safety Incident Workflow

```mermaid
sequenceDiagram
    participant U as User
    participant App as ParkSafe App
    participant API as Backend
    participant CW as Chatwoot
    participant R2 as Cloudflare R2

    U->>App: Report Safety Incident
    App->>App: Show category picker with quick actions
    U->>App: Select "Theft" + add description + upload photos
    App->>API: POST /incidents (with evidence)
    API->>R2: Store evidence + request CCTV snapshot
    API->>API: Create SafetyIncident record
    API->>API: Set data_expires_at = now + 14 days
    API->>CW: Create CRITICAL priority conversation
    API->>App: Push notification "Incident reported, ID: #INC-2847"
    
    Note over API, CW: Admin reviews within 15 min SLA
    
    CW->>API: Update status to INVESTIGATING
    API->>R2: Generate pre-signed CCTV URL for admin
    API->>App: Push "Your incident is being investigated"
    
    Note over R2: After 14 days, lifecycle rule auto-deletes footage
```

### Safety Quick Actions (Client App)

| Action | What Happens |
|---|---|
| **🚨 Report Theft** | Opens incident form pre-filled with booking + plot + CCTV access request |
| **📦 Lost Item** | Opens lost item form, notifies provider immediately via push |
| **💳 Dispute Charge** | Opens payment dispute with auto-attached transaction details |
| **🚗 Vehicle Damage** | Opens damage report with camera to capture photos + CCTV request |
| **📞 Emergency** | Shows local police helpline + auto-generates incident report |

### General Support Features
| Feature | Client | Provider |
|---|---|---|
| **In-App Chat** | ✅ Real-time chat with support agent | ✅ Dedicated provider support queue |
| **FAQ / Help Center** | ✅ Common parking questions | ✅ Onboarding guides, payout FAQ |
| **Ticket Tracking** | ✅ View status of open issues | ✅ Dispute tracking, KYC status |
| **Booking-Linked Support** | ✅ Auto-attach booking details to ticket | ✅ Auto-attach plot/booking context |
| **Safety Quick Actions** | ✅ One-tap theft/lost/damage reporting | ✅ Incident report + evidence upload |
| **CCTV Evidence Request** | ✅ Request footage for active booking | ✅ Upload footage for incidents |

---

## 12. Data Retention & Auto-Purge Policy

> [!CAUTION]
> **14-Day Data Retention**: All CCTV footage, incident evidence, and temporary session data is automatically deleted after 14 days. This protects user privacy, keeps storage costs at zero, and complies with data minimization principles.

### Retention Rules

| Data Type | Storage | Retention | Purge Method |
|---|---|---|---|
| **CCTV Footage** | Cloudflare R2 | **14 days** | R2 Object Lifecycle rule (auto-delete) |
| **Incident Evidence (photos)** | Cloudflare R2 | **14 days** | R2 Object Lifecycle rule (auto-delete) |
| **Incident Snapshots** | Cloudflare R2 | **14 days** | R2 Object Lifecycle rule (auto-delete) |
| **SafetyIncident records** | Supabase PostgreSQL | **14 days** after resolution | Cron job: `purge_expired_incidents` |
| **Expired booking details** | Supabase PostgreSQL | **90 days** | Cron job: soft-delete → hard-delete |
| **Chat transcripts** | Chatwoot (self-hosted) | **30 days** | Chatwoot retention settings |
| **User profile data** | Supabase PostgreSQL | Account lifetime | Deleted on account deletion |
| **Payment records** | Supabase PostgreSQL | **7 years** (legal requirement) | Never auto-deleted |

### CCTV Footage Pipeline (Phase 2 — Infrastructure Ready in Phase 1)

```mermaid
graph LR
    A["Provider CCTV Camera"] -->|"RTSP/HLS stream"| B["ParkSafe Media Server"]
    B -->|"Snapshot every 5 min"| C["Cloudflare R2 Bucket"]
    C -->|"14-day lifecycle rule"| D["Auto-Deleted"]
    
    E["Incident Reported"] -->|"Request footage"| C
    C -->|"Pre-signed URL - 24hr expiry"| F["Admin/User Views Footage"]

    style D fill:#EF4444,color:#fff
```

> [!NOTE]
> In Phase 1, CCTV is registered but footage storage is deferred. The `SafetyIncident` model, R2 bucket, and lifecycle rules are set up during Phase 1 so that Phase 2 CCTV integration plugs right in.

---

## 13. Offline Support Strategy

| Feature | Offline Behavior | Sync Strategy |
|---|---|---|
| **Map Tiles** | Pre-cached Kolkata tiles via MapLibre offline packs | Background sync when online |
| **Plot Listings** | Last-fetched nearby plots shown with "stale data" badge | Auto-refresh on reconnect |
| **Booking Queue** | User can queue a booking intent; confirmed when online | Optimistic UI → server validation |
| **Support Chat** | Messages queued locally, sent when online | Sequential delivery on reconnect |
| **Notifications** | Stored locally, synced with server read-state | Bidirectional sync |

> [!NOTE]
> Full offline booking is not possible (payment requires connectivity), but the app remains usable for browsing and navigation even without internet.

---

## 14. Development Phases & Timeline

### Phase 1 — MVP (Weeks 1–12)

| Week | Milestone | Deliverables |
|---|---|---|
| **1–2** | Project Setup & Foundation | Monorepo, Expo app, Express server, Prisma schema (Supabase), Upstash Redis, Render deploy, theme system |
| **3–4** | Authentication & User Management | Firebase Phone Auth OTP, JWT, user profiles, vehicle registration |
| **5–6** | Provider: Plot Management | Plot CRUD, image upload (Supabase Storage), parking map builder, KYC flow, zone assignment |
| **7–8** | Client: Discovery & Maps | MapLibre integration, nearby plots, geospatial search, plot details, offline tiles |
| **9–10** | Booking, Pricing & Payments | Dynamic pricing engine, slot selection, booking flow, Razorpay, real-time updates |
| **11** | Support, Safety & Notifications | Chatwoot (Render), safety incident system, R2 bucket + lifecycle, in-app + push notifications, UX polish |
| **12** | Testing & Launch Prep | E2E testing, performance optimization, Kolkata seed data, Play Store submission |

### Phase 2 — Growth (Weeks 13–20)
- **CCTV live feed integration** (RTSP/HLS → Cloudflare R2 snapshots, 14-day auto-purge active)
- In-app wallet with auto-reload
- Admin web panel (Next.js)
- Advanced pricing analytics for providers
- Ratings & review system
- Referral program
- WhatsApp support channel via Chatwoot
- Safety incident dashboard for admin

### Phase 3 — Scale (Weeks 21+)
- Expand to other cities (Delhi, Mumbai, Bengaluru)
- EV charging station integration
- Monthly/weekly parking subscriptions
- Multi-language support (Hindi, Bengali, regional)
- AI-based demand prediction for pricing
- Corporate parking solutions (B2B)

---

## Decisions Log (User Approved ✅)

| Decision | Resolution |
|---|---|
| Target Market | India-first → **Kolkata, West Bengal** as launch city |
| Maps | **MapLibre + OpenFreeMap** (100% free, open-source) |
| Pricing Model | **Dynamic pricing** based on location zone, availability, timing, occasion |
| Cancellation | **15 min** = full refund, **5 min** = 50%, **after start** = none |
| Provider Payouts | **After successful booking completion**, settled within 24 hours |
| Theme | **Light + Dark mode** with system preference detection |
| Offline Support | **Yes** — cached map tiles, last-known data, booking queue |
| Customer Care | **Chatwoot** (self-hosted, free) + **Firebase Phone Auth** (free OTP) |
| Admin Panel | **Deferred to Phase 1.5** |
| Notifications | **In-app + FCM push only** — zero SMS costs |
| Infrastructure Cost | **$0/month** — all services on free tiers |
| Safety Support | **Full incident system** — lost items, theft, fraud, damage, CCTV evidence |
| Data Retention | **14-day auto-purge** for CCTV footage, incident evidence, temporary data |
| CCTV Storage | **Cloudflare R2** with lifecycle rules (10GB free, zero egress) |

---

## Proposed Changes

### Monorepo & Configuration
#### [NEW] Root workspace files
- `package.json` — pnpm workspace root with scripts
- `pnpm-workspace.yaml` — workspace package definitions
- `turbo.json` — Turborepo build pipeline config
- `.gitignore`, `.nvmrc`, `README.md`

---

### Mobile App (`apps/mobile/`)
#### [NEW] Expo project scaffold
- Initialize with `npx create-expo-app@latest` (SDK 56+, TypeScript, Expo Router)
- Configure `app.json` with app name, icons, splash screen
- Setup navigation structure: Auth → Client tabs / Provider tabs

#### [NEW] Theme system
- Light + dark mode color tokens using React Native `useColorScheme`
- Theme context provider with manual toggle + persistence

#### [NEW] Design system & UI components
- Typography, spacing constants
- Reusable components: Button, Input, Card, BottomSheet, Badge, Avatar, SkeletonLoader

#### [NEW] Authentication screens
- Phone input → OTP verification (MSG91) → Role selection → Profile setup

#### [NEW] Client screens
- Home (MapLibre view), Plot Details (bottom sheet), Parking Map (SVG), Booking, History, Support, Profile

#### [NEW] Provider screens
- Dashboard, Plot Setup Wizard, Map Builder, Earnings, Support, Profile

#### [NEW] Customer support integration
- Chatwoot SDK integration, floating support button, FAQ, ticket history

#### [NEW] Notification center
- In-app notification list with read/unread state, badge counts

---

### Backend Server (`server/`)
#### [NEW] Express + TypeScript API
- Modular architecture with controllers, services, routes per domain
- Prisma ORM with PostgreSQL + PostGIS
- Socket.io WebSocket server for real-time slot updates
- Redis for caching and pub/sub
- Razorpay payment integration with webhook handlers

#### [NEW] Dynamic pricing engine
- Zone-based pricing with configurable multipliers
- Real-time demand calculation from occupancy data
- Time-of-day and occasion-based surcharges
- Admin-configurable occasion calendar

#### [NEW] Notification service
- In-app notification storage and delivery
- FCM push notification dispatcher
- MSG91 SMS integration for critical alerts

#### [NEW] Chatwoot integration
- Webhook handler for Chatwoot events
- Auto-create conversation with booking context
- Support ticket CRUD linked to bookings

#### [NEW] Database schema
- Prisma schema with all models from Section 5 (including SupportTicket, Notification, PricingZone)
- Kolkata seed data (zones, sample plots, pricing tiers)

---

### Shared Package (`packages/shared/`)
#### [NEW] Shared types and validation
- TypeScript interfaces shared between mobile and server
- Zod validation schemas for API request/response
- Dynamic pricing calculation logic (shared for price preview on client)

---

## Verification Plan

### Automated Tests
- `pnpm run test` — Jest unit tests for backend services
- `pnpm run test:e2e` — Detox E2E tests for critical mobile flows (login, booking)
- `pnpm run lint` — TypeScript + ESLint checks across all packages

### Manual Verification
- Run mobile app on iOS Simulator and Android Emulator
- Test complete booking flow: Login → Discover → Select Plot → Select Slot → Pay → Confirm
- Verify real-time slot updates across multiple devices
- Test payment flow with Razorpay test mode
- Verify geospatial search returns correct nearby plots
