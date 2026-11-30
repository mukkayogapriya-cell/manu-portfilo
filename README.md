# Manogna Narapureddy — Portfolio

A responsive React and TypeScript portfolio built with Vite, Tailwind CSS, Framer Motion, and Lucide React.

## Run locally

1. Install Node.js (20.19+ or 22.12+).
2. From this folder, install dependencies:

   ```sh
   npm install
   ```

3. Start the development server:

   ```sh
   npm run dev
   ```

4. Create a production build:

   ```sh
   npm run build
   ```

The contact form opens the visitor's default email app with the message filled in; it does not require an email backend or third-party API. The project illustration is a portfolio visual rather than a live emergency-services map.

`public/Manogna-Narapureddy-Resume.pdf` is composed from the profile details supplied for this portfolio. Replace it with Manogna's approved source resume when available.

## GitHub Pages

The `main` branch deploys automatically to GitHub Pages through `.github/workflows/deploy.yml`. The workflow builds the app and publishes `dist`.

The project is configured for the repository URL:

`https://mukkayogapriya-cell.github.io/manu-portfilo/`

If the first workflow run reports that Pages is not enabled, open **Settings → Pages → Build and deployment**, select **GitHub Actions**, and rerun the workflow.
