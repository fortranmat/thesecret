# ✦ The Secret — Law of Attraction Website

A static HTML website about Law of Attraction, manifestation, E=MC², Vedic philosophy, and the science of thought.

## 📁 Folder Structure

```
the-secret/
├── index.html              ← Homepage
├── css/
│   └── style.css           ← All styles (cosmic gold + deep space aesthetic)
├── js/
│   └── main.js             ← Nav, scroll reveals, cursor trail, form handler
├── pages/
│   ├── science.html        ← E=MC², Conservation Laws, infinite space
│   ├── vedas.html          ← Aham Brahmasmi, Tat Tvam Asi, Pancha Bhuta
│   ├── practice.html       ← Ask · Believe · Receive, daily protocols
│   └── contact.html        ← Contact form + seva@aeiou.in
├── assets/
│   ├── img/                ← Add images here (og-image.jpg, hero-bg.jpg, etc.)
│   └── fonts/              ← Add custom font files here if needed
└── README.md
```

## 🚀 Deploy to GitHub Pages

### Step 1 — Create a new GitHub repository
```bash
# Go to github.com → New repository
# Name: the-secret  (or any name you prefer)
# Public ✓ · Add README ✗ (you already have one)
```

### Step 2 — Push your files
```bash
cd the-secret
git init
git add .
git commit -m "initial: The Secret website v1.0"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/the-secret.git
git push -u origin main
```

### Step 3 — Enable GitHub Pages
```
Repository → Settings → Pages
Source: Deploy from a branch
Branch: main  /  Folder: / (root)
Save
```

### Step 4 — Your site is live at:
```
https://YOUR_USERNAME.github.io/the-secret/
```

## 📬 Contact Form Setup

The contact form currently uses a local handler (shows success message).
To make it actually send emails, choose one:

### Option A — Formspree (easiest, free)
1. Sign up at formspree.io
2. Create a new form
3. Copy the form endpoint URL
4. In `pages/contact.html` replace:
   ```html
   action="https://formspree.io/f/your-form-id"
   ```
   with your actual Formspree endpoint

### Option B — Netlify Forms (if deploying to Netlify)
Add `netlify` attribute to the form tag:
```html
<form class="contact-form" name="contact" method="POST" data-netlify="true">
```

### Option C — EmailJS (client-side, no backend)
Integrate EmailJS SDK and connect to seva@aeiou.in

## ✏️ Adding Content Later

### Add a new page:
1. Copy any existing page from `/pages/`
2. Change the title, content, and nav active class
3. Link it from `nav-links` in all HTML files

### Add images:
- Place in `/assets/img/`
- Recommended: `og-image.jpg` (1200×630px) for social sharing
- Reference as: `<img src="../assets/img/your-image.jpg" alt="...">`

### Add OG image for social sharing:
In each HTML `<head>`, add:
```html
<meta property="og:image" content="https://yourdomain.com/assets/img/og-image.jpg">
```

## 🎨 Design System

| Token | Value | Usage |
|---|---|---|
| `--gold` | `#c9a84c` | Primary accent, headings, borders |
| `--gold-l` | `#e2c97e` | Hover states, h1 |
| `--gold-d` | `#8a6a1f` | Subtle borders, labels |
| `--void` | `#04040a` | Main background |
| `--white` | `#f4f0e8` | Body text |
| `--muted` | `#9b97a8` | Secondary text |
| Font Display | Cinzel | Navigation, section numbers |
| Font Body | Cormorant Garamond | All body text, quotes |
| Font UI | Jost | Labels, small text, UI elements |

## 📧 Contact
seva@aeiou.in

---
*All that exists is One. ✦*
