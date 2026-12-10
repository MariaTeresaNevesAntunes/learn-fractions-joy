# Project architecture

- Keep the AdSense script inert in the document head until advertising consent activates it, so defining the publisher script never bypasses privacy choices.
- Keep GitHub Pages route copies and use public/404.html to pass unmatched local paths to the root document for restoration before React starts, so direct navigation preserves paths, query strings and fragments.
- Render the shared Footer once in src/App.tsx after Routes and the shared Header inside each page, so legal links stay on every page without per-page copies.
- A new public route is added together in src/App.tsx, RouteSeo metadata, public/sitemap.xml, the Header nav list and the route-copy list in the GitHub Pages workflow, so direct visits and crawlers never hit a missing page.
- Long-form study pages compose GuideLayout/Section/Example from src/components/guide/GuideParts.tsx, so they share one structure and style.
- Keep a single Pages deployment workflow at .github/workflows/deploy.yml and verify CNAME, ads.txt and 404.html in dist before uploading, so main pushes publish once with intact hosting safeguards.
- Use Node 22 for Pages deployment and keep package-lock.json synchronized with all manifest dependencies, so npm ci remains reproducible and fails only on genuine installation problems.
