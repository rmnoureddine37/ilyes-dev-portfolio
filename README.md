# ilyes_dev Portfolio

Single-page portfolio with a typography-led hero and a terminal / code-editor aesthetic for work cards, process, skills, and contact. Built with React (Vite), Tailwind CSS, and Supabase (contact form only).

## Stack

- React + Vite (JavaScript / JSX only)
- Tailwind CSS v4
- Supabase free tier (`contact_submissions` table)
- Deploy target: Vercel free tier

## Local setup

1. Clone the repo and install dependencies:

```bash
npm install
```

2. Copy env values:

```bash
cp .env.example .env
```

3. Fill in your Supabase project URL, anon key, and n8n webhook in `.env`:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_N8N_WEBHOOK_URL=https://your-n8n-instance.app.n8n.cloud/webhook/portfolio-contact
```

4. Start the dev server:

```bash
npm run dev
```

5. Production build:

```bash
npm run build
npm run preview
```

## Editing content

All project case studies live in `src/data/projects.js`. Site copy (hero, process, skills, WhatsApp URL) lives in the `siteConfig` export in the same file.

### Add a new Dev Web project

```js
{
  type: 'devweb',
  slug: 'my-project',
  title: 'My Project',
  fileLabel: 'my-project.case',
  oneLiner: 'One-line description',
  images: ['/images/my-project-1.png', '/images/my-project-2.png'],
  problem: 'Problem text…',
  solution: 'Solution text…',
  techStack: ['React', 'Node.js'],
}
```

### Add a new Automation project

```js
{
  type: 'automation',
  slug: 'my-flow',
  title: 'My Flow',
  fileLabel: 'my-flow.case',
  oneLiner: 'One-line description',
  problem: 'Problem text…',
  solution: 'Solution text…',
  workflows: [
    { name: 'Flow name', screenshot: '/images/my-flow-wf1.png' },
  ],
  results: [
    { label: 'WhatsApp conversation', screenshot: '/images/my-flow-result1.png' },
    { label: 'Sheet/data result', screenshot: '/images/my-flow-result2.png' },
  ],
  techStack: ['n8n', 'WhatsApp API'],
}
```

### Screenshots

Place image files in `public/images/`. Paths in `projects.js` should match (e.g. `/images/ordershub-1.svg` or `.png`). Cards and the modal fall back gracefully if an image is missing.

Update the WhatsApp CTA by changing `siteConfig.whatsappUrl` (replace `PHONE_PLACEHOLDER` with your number, country code, no `+` or spaces — e.g. `https://wa.me/213XXXXXXXXX`).

## Supabase contact form

The contact form inserts rows into `public.contact_submissions`.

### Table schema

| Column     | Type        | Notes                          |
|------------|-------------|--------------------------------|
| id         | uuid        | PK, default `gen_random_uuid()` |
| name       | text        | required                       |
| business   | text        | optional                       |
| message    | text        | required                       |
| created_at | timestamptz | default `now()`                |

### SQL (if creating manually)

```sql
CREATE TABLE IF NOT EXISTS public.contact_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  business TEXT,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anonymous inserts"
  ON public.contact_submissions
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Deny public reads"
  ON public.contact_submissions
  FOR SELECT
  TO anon
  USING (false);
```

RLS allows public inserts (contact form) and blocks anonymous reads.

**Owner notification:** after a successful insert, the site POSTs `{name, business, message}` to the n8n production webhook (`VITE_N8N_WEBHOOK_URL`). The workflow emails **noureddineilyes150@gmail.com** via Gmail. Success requires both the insert and a 2xx webhook response.

View saved rows anytime: [Supabase Table Editor](https://supabase.com/dashboard) → `contact_submissions`.

## Deploy to Vercel

1. Push this repo to GitHub.
2. In [Vercel](https://vercel.com), import the GitHub repository.
3. Framework preset: Vite (auto-detected).
4. Add environment variables in the Vercel project settings:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_N8N_WEBHOOK_URL`
5. Deploy. Future pushes to `main` auto-deploy on the free plan.

No paid services are required.

## Project structure

```
src/
  components/
    Hero.jsx
    Header.jsx
    WorkSection.jsx
    ProjectGrid.jsx
    ProjectCard.jsx
    ProjectModal.jsx
    Process.jsx
    Skills.jsx
    ContactCTA.jsx
    Footer.jsx
    WindowFrame.jsx
  data/projects.js
  hooks/useReveal.js
  lib/scroll.js
  lib/supabase.js
  App.jsx
  main.jsx
  index.css
public/images/
```
