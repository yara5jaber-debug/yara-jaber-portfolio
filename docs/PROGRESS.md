# Yara Jaber Portfolio — Progress

## Implemented

- The bilingual homepage includes the signature intro, Hero, About, two featured case studies, a three-project gallery, interactive Skills, Experience & Credentials, Services, Yara Lab, Contact, and the shared Footer. English is the default. Arabic RTL, light and dark themes, and reduced-motion support are implemented.
- The shared professional title is `Front-End Developer | React.js | Next.js | TypeScript`. The English tagline is “Front-end today. Full-stack tomorrow.” The About heading, Footer, and Recruiter View use the approved English and Arabic taglines.
- Experience & Credentials publishes the verified Approved Technologies practical training, the Code Tech FrontEnd Web Development certificate, and the AfaaqWare Front-End Training Program certificate. All three PDFs can be previewed, opened, and downloaded. Reserved entries remain hidden.
- Yara Lab has three published workbenches covering RTL and logical CSS, contrast and fluid typography, and an educational role-based access simulator. Testimonials render only when approved entries are available.
- Contact submits directly to Web3Forms from the browser using the public key for the registered inbox. Client validation and a honeypot run before submission. The email-app fallback and prefilled WhatsApp option remain available. Ask Yara uses Gemini and published portfolio facts to return short plain-text answers in the language of the question. Contact, Footer, and Ask Yara share the approved WhatsApp link.
- The printable Recruiter View is available at `/recruiter`. The tracked English CV PDF is linked from the portfolio, and its editable sources live in `docs/cv/`.
- The Journal articles are archived in `docs/archive/journal-articles.json`. Legacy Journal URLs permanently redirect to the Projects section.

## Pre-release verification

- The mobile navigation drawer scrolls within the viewport on short screens. The credential PDF preview uses a native modal dialog and returns focus to its trigger when closed.
- Recruiter View has a dedicated canonical URL and Open Graph and Twitter metadata. It remains outside the sitemap pending an explicit indexing decision. The generated HTML and sitemap were checked.
- TypeScript, all 10 existing tests, and the production build passed. Automated API tests use mocked provider responses.
- `.env.local` and the production environment files are ignored and untracked. The only tracked environment file is the placeholder-only `.env.example`.

## Remaining work

- Verify the drawer, PDF preview, and remaining layouts on target browsers and devices. Verify live Gemini responses and Web3Forms delivery with the deployment environment configured.
- Complete deployment and custom-domain setup.
- Add the full Career Constellation after additional experience and credentials are verified. Admin Dashboard and portfolio-level Supabase integration remain deferred.
- Review the duplicate TALAQ and Booking screenshots and the unused `talaq-manager.png` asset.
- ESLint and npm `lint` and `test` scripts remain pending owner approval. The current suite runs with `node --test tests/portfolio.test.mjs`.
