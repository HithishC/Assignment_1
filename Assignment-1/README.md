# BCSL504 — Resume and Bio-data Website

A responsive, three-page student portfolio for VTU 5th Semester Web Technology Lab (BCSL504), Programming Assignment 1. The site introduces Hithish C and presents resume and bio-data information in a consistent professional layout.

## Assignment objective

Build a multi-page website using semantic HTML, CSS styling and JavaScript/jQuery functionality. This project includes a home page, a resume page and a bio-data page, with responsive navigation and page-specific content.

## Technologies

- HTML5
- CSS3
- JavaScript
- jQuery 3.7.1 (loaded from the official jQuery CDN)
- Google Fonts (Manrope and DM Sans)

No backend or build step is required. The navigation and year display have a plain JavaScript fallback if the jQuery CDN is unavailable. Internet access is needed to load the hosted fonts and jQuery library.

## Folder structure

```text
Assignment-1/
├── index.html
├── resume.html
├── biodata.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## Run locally

1. Open `index.html` in a browser, or serve the folder with any static file server.
2. Use the navigation to visit Resume and Bio-data.
3. Replace bracketed bio-data fields and resume placeholders with your verified details before submission.

For example, from this directory you can run `python -m http.server 8000`, then visit `http://localhost:8000`.

## Deploy with GitHub Pages

1. Create a GitHub repository for the assignment and push the contents of this `Assignment-1` folder to the repository.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Select the branch containing the site (usually `main`) and the root (`/`) folder, then save.
5. Wait for GitHub Pages to publish, then open the URL shown in the Pages settings.

If the repository contains `Assignment-1` as a nested folder, either publish that folder’s contents at the repository root or configure a deployment workflow to publish `Assignment-1`. GitHub Pages serves this static website without a backend.
