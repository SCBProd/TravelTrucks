# TravelTrucks

TravelTrucks is a responsive web application for finding and booking campervans. It is built with Next.js, TypeScript, and the TravelTrucks API.

## Features

- Browse campers with incremental pagination.
- Filter campers by location, body type, engine, and transmission.
- View camper details, features, photos, and reviews.
- Switch between images in the camper gallery.
- Submit a booking request with client-side form validation.
- See loading, empty, and request-error states.

## Technology

- Next.js
- React
- TypeScript
- TanStack Query
- Axios
- CSS Modules

## Installation and use

1. Clone the repository:

   ```bash
   git clone https://github.com/SCBProd/TravelTrucks.git
   cd TravelTrucks
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file and add the API URL:

   ```env
   NEXT_PUBLIC_API_BASE_URL=https://campers-api.goit.study
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) in a browser.

## Scripts

```bash
npm run dev    # Start the development server
npm run lint   # Check code quality
npm run build  # Create a production build
npm run start  # Start the production server
```

## Author

SCBProd
