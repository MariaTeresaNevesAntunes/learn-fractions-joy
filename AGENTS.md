# Project architecture

- Keep the AdSense script inert in the document head until advertising consent activates it, so defining the publisher script never bypasses privacy choices.
- Keep GitHub Pages route copies and use public/404.html to pass unmatched local paths to the root document for restoration before React starts, so direct navigation preserves paths, query strings and fragments.