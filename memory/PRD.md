# MOUZY Banana Avil Milk — Digital Menu App PRD

## Problem Statement
Build a QR-code based digital menu mobile app for MOUZY Banana Avil Milk shop (موزي بنانا أويل ميلك) in Saudi Arabia. Customers scan a QR code at the shop and see the mesmerizing drink menu. They order at the cash counter (browse only, no online ordering). Bilingual — English + Arabic toggle.

## Architecture
- **Frontend**: Expo React Native (SDK 54)
- **Backend**: FastAPI (static, minimal — menu is all frontend-side)
- **Database**: MongoDB (not used for this app — data is static)
- **Routing**: expo-router with single screen

## User Personas
- Walk-in customers at MOUZY Saudi Arabia branch
- Arabic and English speakers
- Customers who scan QR code at the shop counter

## Core Requirements (Static)
1. Bilingual menu (EN/AR) with toggle button
2. 5 menu categories: Fusion Avil Milk, Diet Avil Milk, Supreme Avil Milk, Banana Bliss Shake, Banana Fresh Cream
3. 43 menu items with images, names, descriptions, and S/L prices (SAR)
4. Browse only — no cart, no online ordering
5. QR code display (for shop to print and put on tables)
6. MOUZY branding: dark green (#1B5E20) + yellow (#FFD700)

## What's Been Implemented (June 22, 2026)

### Frontend Files
- `/app/frontend/app/_layout.tsx` — Root layout with SafeAreaProvider + LanguageProvider
- `/app/frontend/app/index.tsx` — Main menu screen (hero, chips, grid, modals)
- `/app/frontend/context/LanguageContext.tsx` — EN/AR language toggle context
- `/app/frontend/data/menuData.ts` — 43 menu items across 5 categories

### Features Live
- ✅ Green header with MOUZY logo, language toggle button, QR button
- ✅ Horizontally scrollable category chips (All, Fusion, Diet, Supreme, Banana Bliss, Fresh Cream)
- ✅ 2-column grid of menu cards with MOUZY website images
- ✅ Item detail bottom sheet (image, name EN/AR, description, S/L prices)
- ✅ Language toggle (EN ↔ عربي) — switches all text, chip labels, descriptions
- ✅ QR code modal with app URL + fallback if image fails to load
- ✅ Bottom sticky banner (bilingual: "Order at Cash Counter | اطلب من الكاشير")
- ✅ Hero banner with MOUZY green gradient, ISO badge, tagline, drink images
- ✅ 15% VAT notice

### Menu Categories & Counts
- Fusion Avil Milk: 9 items (SR 8–13)
- Diet Avil Milk: 3 items (SR 4–8, Sugar Free)
- Supreme Avil Milk: 14 items (SR 11–17)
- Banana Bliss Shake: 7 items (SR 12–16)
- Banana Fresh Cream: 10 items (SR 12–13)

## P0/P1/P2 Backlog

### P0 (Critical — not done)
- None blocking

### P1 (High value)
- Add admin panel to update prices and menu items without code
- Add "Today's Special" or featured item highlight

### P2 (Nice to have)
- Push notifications for daily deals
- Customer feedback / rating feature
- WhatsApp share button for menu item

## Next Tasks
1. Update app.json name from "frontend" to "MOUZY Menu"
2. Add app icon and splash screen with MOUZY branding
3. Consider adding admin panel for price management
