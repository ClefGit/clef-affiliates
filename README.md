# Clef Affiliates — live-ready, NOT deployed
Site: public/index.html (join/login/dashboard, clean mobile, no explanations)
API: functions/api/auth.js, me.js, logout.js; shared functions/_lib.js
DB: D1 digital-training-db binding DB (wrangler.toml). Tables auto-created + migration.sql: affiliates, affiliate_sessions, affiliate_payouts.
Auth: PBKDF2-SHA256 100k, salted; session cookie HttpOnly Secure, token hashed in DB, 30 days.
Links: Digital Clef ₦3,500/₦500 digital-clef-git.pages.dev/?src=aff-CODE; December ₦2,500/₦350; Questions ₦2,000/₦300.
Stats: clicks traffic_events source=aff-CODE kind=view; starts distinct buyer+amount in orders traffic_source; paid confirmed only, deduped buyer+amount, refunded/self = ₦0; owed = earned − payouts paid. Weekly payout min ₦2,000 shown; admin payout marking not in this site (insert affiliate_payouts row when paid).
Test: node test.mjs — commission/refund/self/code/link ok.
Deploy (approval): create Pages project clef-affiliates from this folder, bind D1 DB=digital-training-db, move affiliates.clefdigitaltraining.com from digital-clef-git to it, verify HTTPS, test signup→copy link→checkout start→paid→commission, then send Ruth link. Verify December/Questions pass src to paid order before promoting those links.
