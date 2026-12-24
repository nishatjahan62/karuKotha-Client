# KaruKotha — Frontend

**Every Craft Has a Story.**

KaruKotha is a handmade crafts marketplace that connects customers with traditional Bangladeshi artisans. This repository contains the frontend application.

## Overview

The frontend provides a responsive marketplace experience where customers can explore handmade products, browse categories, view product details, create accounts, and purchase products securely.

## Tech Stack

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- Lucide React
- Stripe Checkout
- Cloudinary (product images)

## Features

### Authentication
- Customer registration and login
- Google Sign-in integration
- Persistent authentication session
- Role-based dashboard redirection
- Logout functionality

### Marketplace
- Browse handmade products
- Explore product categories
- Product search and filtering
- Sorting and pagination
- Product details page
- Product image gallery

### Shopping & Payments
- Add to Cart
- Buy Now
- Checkout process
- Stripe Checkout integration
- Order confirmation

### User Experience
- Responsive design
- Reusable UI components
- Loading and error states
- SEO metadata

## Project Structure

```text
src/
├── app/
│   ├── (auth)/
│   ├── products/
│   ├── dashboard/
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── auth/
│   ├── home/
│   ├── layout/
│   ├── products/
│   └── ui/
├── constants/
├── data/
├── lib/
└── types/
```

*The structure above is a high-level overview; actual routes may differ.*

## Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Add other public configuration variables only when required by the implemented features.

## Installation

```bash
git clone <frontend-repository-url>
cd karuKotha-client
npm install
```

## Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

## Backend

The frontend communicates with the KaruKotha backend through REST APIs.

Backend Repository: <backend-repository-url>

---

**KaruKotha — Celebrating Handmade Heritage.**