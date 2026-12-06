# Nicole John B. Morales | Portfolio

A personal portfolio website for entry-level IT support roles. It presents my background, TESDA NC II certification, work experience, certifications, skills, troubleshooting cases, and projects in one responsive page.

Built as the finals project for **IT 110 Web Systems and Technologies** at Caraga State University.

**Live site:** nicolejohnmorales-portfolio.vercel.app

<!-- Add screenshots here after you take them, for example:
![Desktop view](screenshots/desktop.png)
![Phone view](screenshots/phone.png)
-->

## Who it is for

Employers and recruiters who want to see quickly who I am, what I can do, and how to contact me.

## Sections

| Section | What it shows |
|---|---|
| Home | Name, role, TESDA NC II badge, short introduction, and call-to-action buttons |
| About | Background, strengths, and an "At a glance" summary |
| Hands-on training | Skills from the Computer Systems Servicing NC II training |
| Experience | Technical Assistant (DepEd National Learning Camp) and Work Immersion (Office of the Registrar) |
| Certifications | Six certificates with links to the files |
| Skills | Support, networking, repair, database, web, and tool skills |
| Troubleshooting cases | How I handled technical support, written as situation and action |
| Projects | Hospital Appointment Scheduling System and RentEase |
| Education | BSIT and Senior High School (TVL-ICT) |
| Contact | Email and quick links |

## Features

- **Responsive layout** using CSS Grid, Flexbox, and media queries (breakpoints at 900 px and 720 px).
- **Mobile menu** that opens and closes with a button, closes after choosing a link, and closes with the Escape key.
- **Active menu highlight** that follows the section being viewed (Intersection Observer API).
- **Copy email button** that copies the email address to the clipboard (Clipboard API) and shows a short confirmation.
- **Accessibility:** semantic HTML, skip link, alt text for images, visible keyboard focus, and `aria` attributes on the menu.

## Technologies

- HTML5
- CSS3 (custom properties, Grid, Flexbox)
- JavaScript (no framework)
- Google Fonts (Figtree)
- Git and GitHub for version control
- Vercel for hosting

## Project structure

```
portfolio/
├── index.html
├── style.css
├── script.js
├── README.md
├── .gitignore
├── pictures/        (portrait and project screenshots)
└── certificates/    (certificate files)
```

## Run it locally

No build step is needed.

1. Download or clone the repository.
2. Open `index.html` in a browser, or use the **Live Server** extension in VS Code.

```
git clone https://github.com/moralesnicolejohn10/nicolejohnmorales-portfolio.git
cd nicolejohnmorales-portfolio.git
```

## Deployment

The site is hosted on Vercel and connected to this repository. Every push to the `main` branch updates the live site automatically.

## Author

**Nicole John B. Morales**
BSIT student, Caraga State University
Surigao del Norte, Philippines
nicolejohnmorales10@gmail.com

## Credits

- Font: [Figtree](https://fonts.google.com/specimen/Figtree) from Google Fonts.

© 2026 Nicole John B. Morales. All rights reserved.