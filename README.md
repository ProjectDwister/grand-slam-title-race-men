# Grand Slam Title Race - Men

GitHub-ready Vite React scaffold for the Grand Slam Title Race visualization.

## Step 1: Paste the actual visualization

Replace `src/App.jsx` with the latest full component from the ChatGPT canvas document:

**Grand Slam Progress Webpage**

## Step 2: Install and run locally

```bash
npm install
npm run dev
```

## Step 3: Add real player photos

Place images in:

```text
public/players/
```

Use filenames such as:

```text
novak-djokovic.jpg
rafael-nadal.jpg
roger-federer.jpg
pete-sampras.jpg
bjorn-borg.jpg
carlos-alcaraz.jpg
jannik-sinner.jpg
```

## Step 4: Push to GitHub

This scaffold assumes the repo name is:

```text
grand-slam-title-race-men
```

Commands:

```bash
git init
git add .
git commit -m "Add Grand Slam title race visualization"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/grand-slam-title-race-men.git
git push -u origin main
```

## Step 5: Enable GitHub Pages

In GitHub:

1. Open repository Settings
2. Open Pages
3. Under Build and deployment, set Source to GitHub Actions
4. Wait for the workflow to complete

Site URL:

```text
https://YOUR_USERNAME.github.io/grand-slam-title-race-men/
```

## Different repo name?

Update both:

- `vite.config.js`
- `.github/workflows/deploy.yml`

Replace `/grand-slam-title-race-men/` with `/your-repo-name/`.
