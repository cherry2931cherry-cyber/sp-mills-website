SP MILLS WEBSITE — DEPLOY-READY
================================

Static site + Firebase backend (Auth + Firestore). No build step required.

Files:
- index.html    : homepage (products, process, contact/enquiry form)
- login.html    : customer sign-in / sign-up page
- styles.css    : main design system
- auth.css      : login page styles
- script.js     : nav, account state, enquiry form (Firestore)
- auth.js       : login / signup logic with friendly errors
- firebase.js   : Firebase app, Auth and Firestore init
- config.js     : business contact settings (WhatsApp number, email)
- vercel.json   : Vercel static-site config
- images/       : product photos

Deploy to Vercel:
1. Push this folder to a Git repository (or drag the folder into
   https://vercel.com/new).
2. Vercel detects a static site — no framework or build command needed.
3. Deploy. Done.

Before going live:
- config.js  : set whatsappNumber (digits only, e.g. "919876543210")
               and businessEmail if you want them shown/contactable.
- Firebase Console (project "sp-mills"):
  * Authentication → Sign-in method → Email/Password = Enabled
  * Firestore Database → Create database (for enquiry storage)

How it works:
- Visitors can browse the site freely.
- "Customer Login" in the nav opens login.html; signed-in users see
  "My Account" + a Logout button instead.
- The enquiry form saves each enquiry to the Firestore "enquiries"
  collection (name, phone, email, product, quantity, timestamp, and
  the customer's account if they are logged in).
