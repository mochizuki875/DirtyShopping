# Dirty Shopping

> [!CAUTION]
> This repository contains a Proof of Concept (PoC) that includes the [CVE-2025-55182](https://nvd.nist.gov/vuln/detail/CVE-2025-55182) vulnerability.

A simple shopping cart application built with Next.js 15 (App Router), React 19, and Tailwind CSS.

## Features

- **Product Listing**: Browse available products with images and descriptions.
- **Shopping Cart**: Add items to cart, update quantities, remove items, and view total price.
- **State Management**: Uses React Context API for managing cart state without database persistence.
- **Responsive Design**: Styled with Tailwind CSS for mobile and desktop.

## Technologies Used

- **Next.js**: 15.5.6 (App Router)
- **React**: 19.1.1
- **Tailwind CSS**: 3.x
- **TypeScript**: 5.x
- **Lucide React**: For icons

## Getting Started

### Prerequisites

- Node.js 20 or later
- npm

### Local Development

1.  Install dependencies:

    ```bash
    npm install
    ```

2.  Run the development server:

    ```bash
    npm run dev
    ```

3.  Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Docker

You can also run the application using Docker.

1.  Build the Docker image:

    ```bash
    docker build -t dirty-shopping .
    ```

2.  Run the container:

    ```bash
    docker run -p 3000:3000 dirty-shopping
    ```

3.  Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
dirty-shopping/
├── app/                # Next.js App Router pages and layouts
│   ├── cart/           # Cart page
│   ├── globals.css     # Global styles
│   ├── layout.tsx      # Root layout with CartProvider
│   └── page.tsx        # Home page (Product listing)
├── components/         # Reusable React components
│   ├── Header.tsx      # Application header
│   └── ProductCard.tsx # Product display card
├── kubernetes/         # Kubernetes manifests
│   ├── deployment.yaml # Deployment configuration
│   └── service.yaml    # Service configuration
├── lib/                # Utilities and data
│   ├── cart-context.tsx # Cart state management (Context API)
│   └── products.ts     # Mock product data
├── Dockerfile          # Docker configuration
└── ...config files     # Next.js, Tailwind, TypeScript configs
```
