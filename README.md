# Product Catalog

A responsive product catalog built with React, TypeScript, and Vite. It loads product data from the DummyJSON Products API.

## Features

- Browse products in a responsive card grid, with 10 products per page.
- Filter products by category using the category selector.
- Search by product name or details. Enter a query and click **Search** to send the request; typing alone does not call the search API.
- Sort the currently loaded products by **Top rated** or **Price**.
- Use **Home** to clear the text search and return to all products on page 1.
- See loading and error messages while products are fetched.

## Getting started

Install dependencies:

```sh
npm install
```

Start the development server:

```sh
npm run dev
```

## Available scripts

- `npm run dev` — start the Vite development server.
- `npm run build` — run the TypeScript build and create a production bundle.
- `npm run preview` — preview the production build locally.
- `npm run lint` — run ESLint.

## Data source

Product listings, category options, and search results come from [DummyJSON Products](https://dummyjson.com/docs/products). The app requires an internet connection to load product data.
