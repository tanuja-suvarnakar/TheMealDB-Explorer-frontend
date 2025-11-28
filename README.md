# TheMealDB Explorer – Frontend

Angular application that provides a user interface for exploring meals from [TheMealDB](https://www.themealdb.com/api.php), powered by the custom Spring Boot backend.

## Tech Stack

- Angular 16+
- TypeScript
- Tailwind CSS
- RxJS

## Features

- **Recipe Search**  
  Search meals by name (e.g., "Chicken"). Results are paginated and show category, area, and tags.

- **Category Browser**  
  Browse meals by category. Clicking a category opens a dedicated page listing meals in that category (with pagination).

- **Random Meal ("I'm feeling hungry")**  
  Navbar button fetches a random meal and navigates to its detail page.

- **Meal Details**  
  - Ingredients with measures
  - Instructions
  - Thumbnail image
  - Tags
  - Embedded YouTube video (when available)

- **Responsive Design**  
  Works well on mobile and desktop using Tailwind utility classes.

- **Loading UX**  
  - Global loading overlay via HTTP interceptor
  - Skeleton loaders for:
    - Search results
    - Categories
    - Category meals
    - Meal details

- **Error Handling**  
  - Inline error messages (no disruptive alerts)
  - Graceful fallback when API calls fail

## Requirements

- Node.js 16+
- npm
- Angular CLI (recommended)

```bash
npm install -g @angular/cli
Setup
From the frontend/ folder:
npm install

Tailwind Configuration
Tailwind is configured via:

tailwind.config.js

module.exports = {
  content: [
    "./src/**/*.{html,ts}"
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
postcss.config.js

module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
src/styles.scss

@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  @apply bg-slate-100 text-slate-900;
  margin: 0;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

Environment
src/environments/environment.ts:

export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:8080/api'
};
Update apiBaseUrl if your backend runs on a different host/port.

Running the App
From the frontend/ folder:
npm start
# or
ng serve --open

The app will be available at http://localhost:4200.

Project Structure (key parts)


src/app/
  models/
    meal-summary.model.ts
    meal-detail.model.ts
    ingredient.model.ts
    category.model.ts

  services/
    meal-api.service.ts
    loader.service.ts

  interceptors/
    loading.interceptor.ts

  components/
    navbar/
      navbar.component.ts/html/scss
    home/
      home.component.ts/html/scss
    category-meals/
      category-meals.component.ts/html/scss
    meal-detail/
      meal-detail.component.ts/html/scss

  app.component.ts
  app.module.ts
  app-routing.module.ts
How It Talks to Backend
All API calls go through MealApiService, which uses environment.apiBaseUrl:

GET /meals/search?query=...
GET /meals/categories
GET /meals/category/{name}
GET /meals/random
GET /meals/{id}
The backend then calls TheMealDB and returns simplified DTOs.

Notes for Reviewers
Follows REST principles on backend with a clean DTO layer.
Uses in-memory caching (Caffeine) to reduce external API calls.
UI focuses on user experience:
Loading states (global loader + skeletons)
Clear error messages
Responsive layout
Pagination for large result sets