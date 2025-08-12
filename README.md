# Flex ride car rental – server action demo

## Introduction

This project demonstrates a full-stack implementation of a car rental return workflow using Next.js, TypeScript, Prisma (with SQLite), and Zod for validation.

## Setup steps

1. **Clone the repository and install dependencies:**
   ```bash
   yarn install
   ```
2. **Envs**

    Copy sample file and modify accordingly

    ```bash
    cp env-sample .env
    ```

3. **Prisma Setup:**
   - This project uses [Prisma](https://www.prisma.io/) for database management.  
   - Ensure you have Prisma installed locally.

## Database

### Migration

Run the initial migration to set up the database schema:
```bash
npx prisma migrate deploy
```

### Seeding

Seed the database with test data:
```bash
npx prisma db seed
```

## Running the App

Start the development server:
```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.


## Type checking and linting

To check TypeScript types:
```bash
yarn tsc
```

To check linting:
```bash
yarn lint
```

## Rental return Server Action Flow

- Internal users can mark a rental as returned via the UI.
- The server action:
  - Validates input using [Zod](https://zod.dev/).
  - Get current user (mocked).
  - Checks user permissions (mocked).
  - Updates the rental and car records in the database.
  - Notifies the customer (mocked).
  - Handles and reports errors.

## Testing

- Use the UI to view, filter, and return rentals.
- Try returning a rental with invalid data to see error handling.
- Check the console for mock notification logs.


## Assumptions

- Helper functions (`notifyCustomer`, `hasPermission`, `getCurrentUser`) are mocked.
- Sample data is provided for development/testing only.
