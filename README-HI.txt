FF BATTLE ARENA — PREMIUM RED DEMO

FILES
- index.html: Player-facing tournament website
- styles.css: Responsive red/black theme
- app.js: Tournament cards, filters and demo registration
- admin.html: Admin control panel
- admin.js: Demo admin settings and registration list

CURRENT DEFAULTS
Solo: 48 players, ₹10 and ₹100 entry options
Duo: 24 teams, ₹50 and ₹100 entry options
Squad: 12 teams, ₹50 and ₹100 entry options
Commission: 10%
Prize split: 1st 50%, 2nd 30%, 3rd 20%

IMPORTANT
This package is a FRONTEND DEMO only. localStorage works only in the same browser/device and is not a secure online database. Login, real payment, payment verification, wallet, payouts, real slot locking, room ID/password delivery, and cross-device admin sync are NOT implemented. Do not collect real money or promise prize payouts using this demo. For production, connect Firebase Auth + Firestore through trusted server-side functions, add payment-provider integration and server-side validation, and publish strict security rules. Never put service-account keys in this repository.

GITHUB PAGES INSTALL
1. Extract ZIP.
2. Upload/replace index.html, styles.css, app.js, admin.html, admin.js in repository root.
3. Keep unrelated Firebase/backend files; do not overwrite them unless intentionally migrating.
4. Commit changes and open the GitHub Pages URL.
5. Admin demo URL is your-site-url/admin.html

Prize calculation: gross = slots × entry fee; commission = gross × 10%; prize pool = gross - commission; split 50/30/20.
