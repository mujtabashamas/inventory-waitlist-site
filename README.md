# INVENTORY - Simple Indirect Inventory Management Software


A coming soon page for INVENTORY with waitlist functionality built with Next.js and PostgreSQL

## Features

- 🎨 Custom color system with INVENTORY brand colors
- 📧 Email waitlist with PostgreSQL storage
- 📱 Responsive design with grid background pattern
- ⚡ Next.js 15 with App Router
- 🔒 Email validation and duplicate prevention

## Color System

The app uses a comprehensive color system:
- **Primary Dark Blue**: #1E3A5F (headers, primary buttons)
- **Secondary Blue**: #2C4A7A (hover states, cards)
- **Teal Accent**: #008C8C (links, highlights, CTAs)
- **Safety Yellow**: #F7C948 (alerts, warnings)
- **Light Gray**: #E6E6E6 (backgrounds, gridlines)
- **Page Background**: #F9FAFB (soft off-white)

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Database Setup

You need PostgreSQL running. You can:

**Option A: Local PostgreSQL**
```bash
# Install PostgreSQL locally
# Create database
createdb inventory_db
```

**Option B: Docker PostgreSQL**
```bash
docker run --name inventory-postgres -e POSTGRES_DB=inventory_db -e POSTGRES_PASSWORD=password -p 5432:5432 -d postgres
```

**Option C: Use a cloud service** (Supabase, Neon, etc.)

### 3. Environment Variables

Copy the example environment file:
```bash
cp .env.example .env.local
```

Update `.env.local` with your database URL:
```
DATABASE_URL=postgresql://username:password@localhost:5432/inventory_db
```

### 4. Run the Application

```bash
npm run dev
```

Visit `http://localhost:3000` to see the coming soon page.

## API Endpoints

### POST /api/waitlist
Adds an email to the waitlist.

**Request Body:**
```json
{
  "email": "user@example.com"
}
```

**Response:**
```json
{
  "message": "Successfully added to waitlist",
  "email": "user@example.com"
}
```

## Database Schema

The app automatically creates a `waitlist` table:

```sql
CREATE TABLE waitlist (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Deployment

For production deployment:

1. Set up a PostgreSQL database
2. Update `DATABASE_URL` environment variable
3. Deploy to your preferred platform (Vercel, Netlify, etc.)

## Tech Stack

- **Framework**: Next.js 15
- **Styling**: Tailwind CSS with custom color system
- **Database**: PostgreSQL with pg driver
- **Deployment**: Ready for Vercel/Netlify
