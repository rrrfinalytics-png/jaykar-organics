# JayKar Organics website

A single-page React + TypeScript site for JayKar Organics. Products, sizes, prices and stock status all live in the front end, and every order goes through WhatsApp.

## Run locally

    npm install
    npm run dev

## Before you deploy

1. Set your WhatsApp number, phone, email and city in `src/config.ts`. Use the country code and digits only, for example `919876543210`.
2. Replace the sample products in `src/data/products.ts` with your real products, sizes and prices.
3. Add bottle photos to `public/images/`, using the file names referenced in the products file.
4. Replace the placeholder brand story in `src/components/About.tsx`.

## Adding or changing products

Each product has a list of `variants`, one per size. Each variant holds its own `price`, `image` and `inStock` value. Setting `inStock: false` shows a Sold Out label and disables that size's order button.

## Deploy to Netlify

1. Push this folder to a GitHub repository.
2. In Netlify, choose "Add new site" and then "Import an existing project", and select the repository.
3. Netlify reads `netlify.toml`, so the build command is `npm run build` and the publish folder is `dist`. No further settings are needed.
