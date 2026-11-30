# Sri Satyanarayana Mill Website (Next.js)

Dynamic Next.js website for **Sri Satyanarayana Mill** (Punganur, Andhra Pradesh, India) — tamarind seed processing and bulk supply, backed by Firebase Authentication and Cloud Firestore.

## Routes & Features

- `/` — Company homepage, dynamic product showcase, processing workflow, WhatsApp contact, and Firestore enquiry form
- `/products/[slug]` — Dynamic product detail pages (`white-roasted-tamarind-seeds`, `raw-tamarind-seeds`)
- `/login` — Customer sign-in and account registration (Firebase Auth)
- `/account` — Protected customer portal displaying profile details and past enquiries from Firestore
- `/api/products` — JSON API endpoint returning product and process catalog data

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Configuration

Copy `.env.example` to `.env.local` if you want to override the default public contact details or Firebase Web SDK config:

- `NEXT_PUBLIC_WHATSAPP_NUMBER`
- `NEXT_PUBLIC_WHATSAPP_MESSAGE`
- `NEXT_PUBLIC_BUSINESS_EMAIL`
- `NEXT_PUBLIC_FIREBASE_*`

> Note: Ensure **Email/Password** authentication is enabled in Firebase Console (`sp-mills`), and configure Firestore Security Rules so authenticated customers can read their own enquiries (`resource.data.customerUid == request.auth.uid`).

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Vercel automatically detects Next.js (`npm run build`). Deploy.
