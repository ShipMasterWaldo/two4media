# TWO4 Media PNG website

Website for TWO4 Media PNG, a photography, videography and graphic design studio based in Port Moresby and Kokopo, Papua New Guinea.

A static site: plain HTML, CSS and JavaScript with no build step.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home |
| `about.html` | About, why choose us, process |
| `services.html` | Photography, videography, graphic design |
| `work.html` | Project index with project panels |
| `contact.html` | Contact details, quote form, locations |

Shared files: `styles.css`, `site.js`, `img/`.

## Run locally

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

## Deploy

Upload the whole folder to any static host (GitHub Pages, Netlify, cPanel and so on). For GitHub Pages: Settings → Pages → deploy from the `main` branch, root folder.

## To do

- Replace the Facebook, YouTube and LinkedIn search links (in each page's socials panel) with the real profile URLs.
- Connect the quote form to a form service (for example Formspree or Netlify Forms). It currently opens the visitor's email app.
- Swap in full-resolution photos; the current images were taken from the 2024 business profile PDF.
