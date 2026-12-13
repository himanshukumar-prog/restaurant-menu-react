# Saffron & Sage — Restaurant Menu

A responsive restaurant menu and cart experience built with React, Vite, and plain CSS. No API key, backend, or database is required.

## Features
- Responsive restaurant landing page
- Menu cards with category filters
- Search dishes by name, category, or description
- Add items to cart and adjust quantities
- Automatic subtotal, delivery fee, and total calculation
- Free delivery on orders above ₹499
- Demo checkout interaction (no real payment or order processing)
- Mobile navigation and cart drawer

## Tech Stack
- React
- Vite
- JavaScript
- CSS
- Lucide React icons

## Run locally
1. Install [Node.js](https://nodejs.org/) (LTS recommended).
2. Extract this project ZIP and open the folder in VS Code.
3. Open the terminal in the project folder.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL printed in the terminal (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## Notes
- The menu data is stored locally in `src/data.js`.
- No external API is used.
- Google Fonts are loaded from the web; if offline, the browser uses fallback fonts.
- Food illustrations use emoji and CSS, so no image API or image assets are required.
- Checkout is a front-end demo only. It does not collect payment or send orders.

## Customization
Edit `src/data.js` to change dish names, descriptions, categories, prices, ratings, and emoji illustrations.
