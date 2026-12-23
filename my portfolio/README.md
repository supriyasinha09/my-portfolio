# Supriya Sinha — Portfolio

Personal portfolio website built with pure **HTML, CSS, and JavaScript**.

## Features

- **Responsive Design** with mobile navigation menu
- **Dark / Light Theme** toggle (saved in `localStorage`)
- **Scroll Progress Bar** at the top of the page
- **Project Category Filters** (`All`, `Hardware`, `Software`, `Web`)
- **Resume Download** (`Supriya_Sinha_Resume.pdf`)
- **Contact Form** that saves submissions to `localStorage` and lets you view/export them on `seemessages.html` (`messages.json`)

## Project Structure

```text
my portfolio/
├── index.html                  # Main portfolio page
├── style.css                   # Styles & theme tokens
├── script.js                   # Theme, filters, scroll bar & contact form logic
├── seemessages.html            # View & download saved contact messages
├── Supriya_Sinha_Resume.pdf    # Resume PDF
└── img1.jpg, img2.jpg, ...     # Project images
```

## Run Locally

Open `index.html` directly in any browser, or use a local static server (e.g., VS Code Live Server).

## Deploy on Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/).
3. Set **Root Directory** to `my portfolio` (if `index.html` is inside `my portfolio/`).
4. Deploy — no backend or build step required.
