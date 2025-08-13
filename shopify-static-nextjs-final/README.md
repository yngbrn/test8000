
# Final Static Next.js (Home, About, FAQ)

- Uses your **original theme CSS** (`styles/theme.css`).
- Auto-loads **all JS** found in your ZIP via `<Script>` from `/public/scripts`.
- Header/Footer extracted from `layout/theme.liquid` (when possible) for 1:1 look.
- No Shopify features: pure static.

## Run & Deploy
```bash
npm install
npm run dev
# Deploy to Vercel by importing the repo
```

If any interactive bits still depend on Shopify-only globals, remove those lines in `/public/scripts` or swap to a small vanilla JS snippet.
