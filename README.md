# Glow Perfumes

[Try the demo](https://alaagaidi88.github.io/glow-perfumes/) · [Browser tests](tests/store.spec.ts) · [Build history](https://github.com/alaagaidi88/glow-perfumes/actions)

A French-language fragrance shop built with Angular 21 and TypeScript. Search nine perfumes by name, brand or scent note, then follow a simulated order from the basket to the inventory dashboard. Prices are in Tunisian dinars.

![Glow Perfumes collection and fragrance search](docs/screenshots/storefront.png)

## Try a stock conflict

1. Search for **eclat** to find **Éclat de Rose**. Add two bottles to the basket.
2. In **Gestion**, set its stock to one and leave the field.
3. Open **Panier** and select **Simuler la commande**. The shop checks current availability and keeps the basket intact.
4. Reduce the quantity to one and retry. The order appears in **Gestion**, and the bottle sells out.

![Basket with quantity controls and simulated checkout](docs/screenshots/cart.png)

## Design decisions

- Angular signals calculate basket quantities, totals and filtered results. The catalogue and order services expose RxJS streams.
- The basket lives in memory. Inventory and orders use session storage and survive a reload in the same tab.
- This public demo uses a fictional customer. Management is open to every visitor within their own session. There is no authentication, payment, shared database or real shipment.
- The catalogue uses [illustrative photography](IMAGES.md). Product names and prices are fictional.

## Run and test

Use Node.js 24, npm and Python 3. Run **npm ci** and **npm start**, then open [localhost:4200](http://localhost:4200).

For the automated checks, install Chrome locally or use the bundled Chromium option below on Linux.

```sh
npm run build -- --base-href ./
npx playwright install chromium
CI=true npm test
```

The Playwright suite serves the production build on port 8192. GitHub Actions runs the checks on pull requests and deploys successful builds from main to GitHub Pages.
