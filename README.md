# Sameer — Developer Portfolio

A modern, responsive personal developer portfolio built with **React.js** and **Vite**, designed for static deployment on **AWS S3 + CloudFront**.

---

## ✨ Features

- Dark theme with purple/blue gradient accents
- Fully responsive (desktop, tablet, mobile)
- Smooth scroll navigation with animated reveal on scroll
- Accessible: semantic HTML, keyboard-navigable, focus-visible outlines
- Sections: Hero, About, Skills, Projects, Education, Experience, Contact
- Zero backend dependencies — 100% static site

---

## 📁 Project Structure

```
sameer-portfolio/
├── public/              # Static assets
├── src/
│   ├── assets/          # Images and media (add your own)
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Education.jsx
│   │   ├── Experience.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── hooks/
│   │   └── useScrollReveal.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm (comes with Node.js)

### Install Dependencies

```bash
cd sameer-portfolio
npm install
```

### Run Development Server

```bash
npm run dev
```

The dev server starts at `http://localhost:5173` by default.

### Build for Production

```bash
npm run build
```

The optimised static output is generated in the `dist/` folder.

### Preview the Production Build

```bash
npm run preview
```

---

## ✏️ Customisation

### Placeholders to Update

The following placeholders need to be replaced with your real information:

| What | Where | Placeholder |
|------|-------|-------------|
| Email address | `src/components/Contact.jsx` | `your.email@example.com` |
| Internship role | `src/components/Experience.jsx` | `Your Role / Title` |
| Internship dates | `src/components/Experience.jsx` | `Start Date — End Date` |
| Internship details | `src/components/Experience.jsx` | `Describe your responsibilities...` |
| EcoSweep GitHub URL | `src/components/Projects.jsx` | `#` |
| StepPoints GitHub URL | `src/components/Projects.jsx` | `#` |

### Adding a Profile Photo

Place your image in `src/assets/` and import it in `Hero.jsx` or `About.jsx`.

---

## ☁️ AWS Deployment (S3 + CloudFront)

### Step 1 — Build the site

```bash
npm run build
```

### Step 2 — Create an S3 bucket

1. Go to the **AWS S3 Console** → Create bucket.
2. Name it (e.g., `sameer-portfolio`).
3. **Uncheck** "Block all public access" (or keep it blocked if using CloudFront OAC).
4. Enable **Static website hosting** under the bucket properties.
5. Set **Index document** to `index.html` and **Error document** to `index.html`.

### Step 3 — Upload the build

```bash
aws s3 sync dist/ s3://sameer-portfolio --delete
```

### Step 4 — Set up CloudFront

1. Go to the **CloudFront Console** → Create distribution.
2. Set the **Origin domain** to your S3 bucket's static-website endpoint.
3. Set the **Default root object** to `index.html`.
4. Add a custom error response: HTTP 403 → Response page `/index.html`, status 200.
5. Enable **HTTPS redirect** (Viewer protocol policy → Redirect HTTP to HTTPS).
6. (Optional) Attach a custom domain and ACM certificate.

### Step 5 — Invalidate cache after updates

```bash
aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"
```

---

## 📄 Licence

This project is open source and available for personal use.
