# KaruKotha — Handmade Crafts Marketplace

> A full-stack marketplace to discover and buy handmade crafts from Bangladeshi artisans.

## 🌐 Live Demo

- **Frontend:** https://karu-kotha-client.vercel.app
- **Backend API:** https://karukotha-server.onrender.com/api

## 📸 Preview

![KaruKotha Preview](./public/images/KaruKotha.png)

## ✨ Features

### 🔐 Authentication & Authorization
- Register and log in using email and password.
- Sign in with Google OAuth.
- Link a Google account from the account page.
- Role-based access for Customers, Sellers, and Admins.
- Protected routes based on user roles.

### 🛍️ Product Discovery
- Browse handmade products from different categories.
- Search products by keyword.
- Filter products by category and price range.
- Sort products by available criteria.
- Navigate product listings with server-side pagination.
- View product details, images, specifications, seller information, and stock availability.

### 🛒 Shopping Cart & Checkout
- Add products to the shopping cart.
- Update product quantities and remove items.
- View cart items and order totals.
- Check product availability before checkout.
- Create orders and proceed to Stripe Checkout.
- View payment success or cancellation status.

### 👤 User Account
- View profile information and account role.
- Connect a Google account.
- Access role-specific dashboards.
- Sign out securely.

### 📊 Role-Based Dashboards
- Separate dashboard experiences for Customers, Sellers, and Admins.
- Access features according to assigned user roles.

### 🎨 User Experience
- Responsive design for mobile, tablet, and desktop.
- Interactive navigation and mobile menu.
- Toast notifications for important actions.
- Loading indicators and skeleton loaders.
- Empty states and error messages.

## 🛠️ Tech Stack

### Frontend

| Technology | Purpose |
|---|---|
| Next.js 16 (App Router) | React framework |
| React 19 | UI library |
| TypeScript | Type safety |
| Tailwind CSS 4 | Styling |
| Radix UI / shadcn | UI components |
| Lucide React / React Icons | Icon libraries |
| Sonner | Toast notifications |
| Fetch API | HTTP requests |

## 📁 Project Structure

```text
karuKotha-client/
├── public/
│   └── images/
├── src/
│   ├── app/
│   │   ├── account/
│   │   ├── admin/
│   │   ├── auth/
│   │   ├── cart/
│   │   ├── checkout/
│   │   ├── customer/
│   │   ├── login/
│   │   ├── payment/
│   │   ├── products/
│   │   ├── register/
│   │   └── seller/
│   ├── components/
│   │   ├── auth/
│   │   ├── cart/
│   │   ├── home/
│   │   ├── layout/
│   │   ├── products/
│   │   └── ui/
│   ├── constants/
│   ├── data/
│   ├── lib/
│   └── types/
└── package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- npm
- Git
- Running KaruKotha backend API

### 1. Clone the Repository

```bash
git clone https://github.com/nishatjahan62/karuKotha-Client.git
cd karuKotha-Client
npm install
```

### 2. Configure Environment

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### 3. Run the Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

For backend setup, visit the [KaruKotha Server Repository](https://github.com/nishatjahan62/karuKotha-Server).

## 🔗 API Overview

The frontend communicates with the backend REST API.

Main API modules:

- Authentication
- Categories
- Products
- Cart
- Orders
- Payments

## 🌍 Deployment

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** PostgreSQL

For backend configuration and deployment instructions, visit the [KaruKotha Server Repository](https://github.com/nishatjahan62/karuKotha-Server).

## 👨‍💻 Author

**Nishat Jahan** — Full Stack Developer

- GitHub: [@nishatjahan62](https://github.com/nishatjahan62)

---

**KaruKotha — Every Craft Has a Story.**