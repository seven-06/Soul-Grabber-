# Device Recommender (React)

This is a small client-side device recommendation app built with React and Vite. It accepts a user's budget and primary use and suggests a suitable device or PC components.

Files added:
- `index.html` — Vite entry
- `src/main.jsx` — React entry
- `src/App.jsx` — Main app and simple recommender logic
- `src/components/RecommendationForm.jsx` — Input form
- `src/components/RecommendationResult.jsx` — Results display
- `src/styles.css` — Basic styling

Assumptions
- Budgets are input in USD.
- This is a rule-based, deterministic recommender for demo purposes (no live price lookup).

Run locally
1. Install deps:

```powershell
npm install
```

2. Start dev server:

```powershell
npm run dev
```

The Vite dev server will start and show a local URL (usually `http://localhost:5173`).

Next steps / Improvements
- Add real price lookup from APIs or scrape retailer data.
- Add more granular device/model database and ranking logic.
- Add currency selection and localization.
- Add unit tests for the recommender mapping logic.

