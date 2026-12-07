# Shagun Rangra: Portfolio

React + Vite + Tailwind CSS + Framer Motion + Lucide.

## Run locally
Needs Node.js 18 or newer.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # preview the build
```

## Update content
| What | Where |
|---|---|
| Text, links, phone, email | `src/data/content.js` |
| Profile photo | replace `src/assets/shagun.webp` (transparent or plain background, portrait, about 900 x 1092) |
| Resume | replace `public/Shagun_Rangra_Resume.pdf`, keeping the same file name |
| Social preview image | `public/og-image.jpg` (1200 x 630) |

To use a JPG or PNG photo, put it in `src/assets/` and change the import at the top of `src/components/Hero.jsx`.

**Resume:** the included PDF was generated from the portfolio details. Replace it with the original resume.

## Contact form (Resend)
The form posts to `api/contact.js`, a Vercel function that emails the message to shagunrangra9@gmail.com through [Resend](https://resend.com). Replying to that email replies to the visitor.

1. Sign up at resend.com **using shagunrangra9@gmail.com**. Without your own verified domain, Resend's test sender only delivers to the account owner's address.
2. Create an API key (API Keys, then Create API Key).
3. Local: copy `.env.example` to `.env.local`, paste the key after `RESEND_API_KEY=`, restart `npm run dev`.
4. Vercel: Settings, Environment Variables, add `RESEND_API_KEY`, then redeploy.

Never put the key in `src/` or commit it. `npm run preview` does not run the function; use `npm run dev`.

After verifying a domain in Resend, you can set `CONTACT_FROM` to an address on it.

## Push to GitHub
Create an empty repository on github.com (no README), then run inside this folder:

```bash
git init
git add .
git commit -m "Portfolio website"
git branch -M main
git remote add origin https://github.com/shagunrangra004-stack/portfolio.git
git push -u origin main
```

## Deploy on Vercel
1. Sign in at vercel.com with GitHub.
2. Add New, then Project, then import the repository.
3. Keep the detected settings (Vite, build `npm run build`, output `dist`) and click Deploy.

Add `RESEND_API_KEY` under Environment Variables before deploying. No `vercel.json` is needed. `public/404.html` is served for unknown addresses.

## Custom domain
In the Vercel project open Settings, then Domains, add the domain and create the DNS records Vercel shows at your registrar. Then add an environment variable `SITE_URL=https://yourdomain.com` and redeploy so link previews use it.

## Structure
```
api/contact.js          sends the contact form through Resend
index.html              SEO and Open Graph tags
public/                 favicon, resume, preview image, 404 page
src/
  App.jsx, main.jsx, index.css
  assets/shagun.webp
  data/content.js
  hooks/useActiveSection.js
  components/           Navbar, Hero, About, Education, Skills, Experience,
                        Projects, Certifications, Interests, Contact, Footer,
                        ScrollToTop, Loader, Timeline, Reveal, Art, Icons
```
