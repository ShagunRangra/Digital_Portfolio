# Shagun Rangra | Digital Portfolio
 
**Live site: https://digital-portfolio-beta-ebon.vercel.app/**
 
Personal portfolio of Shagun Rangra, an MBA student at Lovely Professional University, aspiring to build a career in Human Resources and Marketing.
 
> Connecting People, Inspiring Ideas, Creating Impact.
 
[![Portfolio preview](public/og-image.jpg)](https://digital-portfolio-beta-ebon.vercel.app/)
 
## What's inside
 
- **About:** the journey from Forensic Science to an MBA in HR and Marketing
- **Education, Expertise and Experience:** timelines and skill categories
- **Projects and Certifications:** expandable project cards and filterable certificates
- **Contact:** a message form that emails Shagun directly, plus WhatsApp, LinkedIn and GitHub links
- Responsive layout, reduced-motion support, keyboard navigation, resume download and a custom 404 page
 
## Built with
 
React, Vite, JavaScript, Tailwind CSS, Framer Motion, Lucide React, Resend and Vercel.
 
## Run locally
 
Needs Node.js 18 or newer.
 
```bash
git clone https://github.com/ShagunRangra/Digital_Portfolio.git
cd Digital_Portfolio
npm install
npm run dev
```
 
Open http://localhost:5173.
 
| Command | What it does |
|---|---|
| `npm run dev` | Development server, including the contact form function |
| `npm run build` | Production build in `dist/` |
| `npm run preview` | Preview the build (the contact form function does not run here) |
 
## Contact form setup
 
The form posts to `api/contact.js`, which sends the message through [Resend](https://resend.com).
 
1. Create a Resend account with the receiving email address. Without a verified domain, Resend only delivers to the account owner.
2. Create an API key.
3. Create a file named `.env.local` in the project root:
 
```
RESEND_API_KEY=your_key_here
```
 
4. Restart `npm run dev`.
 
Never commit the key or paste it into `.env.example`.
 
## Deployment
 
Hosted on Vercel with the default Vite settings.
 
1. Import the repository in Vercel.
2. Add `RESEND_API_KEY` under Environment Variables.
3. Deploy. If you add or change the key later, redeploy.
 
For a custom domain, add it under Settings, then Domains, set `SITE_URL=https://yourdomain.com` and redeploy.
 
## Updating content
 
| To change | Edit |
|---|---|
| Text, links and contact details | `src/data/content.js` |
| Profile photo | `src/assets/shagun.webp` |
| Resume | `public/Shagun_Rangra_Resume.pdf` |
| Email that receives messages | `TO` in `api/contact.js` |
| Social preview image | `public/og-image.jpg` |
 
## Project structure
 
```
api/contact.js       sends the contact form
public/              favicon, resume, preview image, 404 page
src/
  assets/            profile photo
  components/        page sections and shared pieces
  data/content.js    all website content
  hooks/             active navigation tracking
  App.jsx
index.html           SEO and social sharing tags
```
 
## Connect
 
- LinkedIn: https://www.linkedin.com/in/shagunrangraforensics/
- Email: shagunrangra9@gmail.com
 