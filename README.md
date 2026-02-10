# Nano Banana - Scrollytelling E-Commerce Site

This is a premium, single-page e-commerce site built with Next.js 14, Tailwind CSS, and Framer Motion.

## Getting Started

Since the environment lacked `npm` to install dependencies automatically, you must install them yourself.

1.  **Navigate to the project directory:**
    ```bash
    cd nano-banana
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  **Open in Browser:**
    Go to `http://localhost:3000`.

## Features

-   **Scrollytelling Experience**: 3D-like bottle rotation using HTML5 Canvas and scroll-linked animations.
-   **Page Transitions**: Smooth transitions between flavor variants using Framer Motion.
-   **Responsive Design**: Mobile-first approach with Tailwind CSS.
-   **Static Export**: Configured for static export (`output: 'export'`) for hosting on Netlify/Vercel.

## Assets

The project uses a sequence of 179 JPG images for the bottle animation. These have been extracted to `public/images`. Currently, the same image sequence is used for all three products as a placeholder. You can replace the images in `public/images` with specific sequences for each flavor if available.

## Build for Production

To create a static production build:

```bash
npm run build
```

This will generate an `out` folder containing the static HTML/CSS/JS files.
