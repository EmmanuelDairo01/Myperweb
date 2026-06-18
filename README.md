# Emmanuel Dairo — Portfolio

Personal portfolio website built with **Node.js**, **Express**, and **EJS**.

## Project Structure

```
emmanuel-portfolio/
├── app.js                  # Express server & route definitions
├── package.json
├── public/
│   ├── css/
│   │   └── style.css       # All styles
│   ├── js/                 # (add scripts here if needed)
│   └── images/
│       ├── photo1.jpg      # ← Add your portrait photo here
│       └── photo2.jpg      # ← Add your second photo here
└── views/
    ├── index.ejs           # Home page
    ├── about.ejs           # About Me page
    ├── experiences.ejs     # Projects & Experiences page
    └── partials/
        ├── head.ejs        # <head> tag + CSS links
        ├── navbar.ejs      # Navigation bar
        └── footer.ejs      # Footer + closing tags
```

## Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Start development server (with auto-reload)
npm run dev

# 3. Or start normally
npm start
```

Visit **http://localhost:3000**

## Customise

All personal data (bio, skills, projects, social links) lives in **`app.js`** inside the `data` object — edit it there and every page updates automatically.

To add your photos, drop `photo1.jpg` and `photo2.jpg` into `public/images/`.
