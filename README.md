# ilyes_dev Portfolio

Single-page portfolio for a freelance web developer and AI automation builder based in Algeria. Built with React (Vite), Tailwind CSS, and Supabase (contact form only).

## Stack

- React + Vite (JavaScript / JSX)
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

3. Fill in your Supabase project URL and anon key in `.env`:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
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
  oneLiner: 'One-line description',
  images: ['/images/my-project-1.png', '/images/my-project-2.png'],
  problem: 'Problem text…',
  solution: 'Solution text…',
  techStack: ['React', 'Node.js'],
  liveLink: 'https://example.com',
}
```

### Add a new Automation project

```js
{
  type: 'automation',
  slug: 'my-flow',
  title: 'My Flow',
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

Place image files in `public/images/`. Replace placeholder PNGs when real screenshots are ready.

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

RLS allows public inserts (contact form) and blocks anonymous reads. View submissions in the Supabase dashboard (Table Editor) while signed in as the project owner.

## Deploy to Vercel

1. Push this repo to GitHub.
2. In [Vercel](https://vercel.com), import the GitHub repository.
3. Framework preset: Vite (auto-detected).
4. Add environment variables in the Vercel project settings:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Deploy. Future pushes to `main` auto-deploy on the free plan.

No paid services are required.

## Project structure

```
src/
  components/
    Hero.jsx
    ProjectGrid.jsx
    ProjectCard.jsx
    ProjectModal.jsx
    Process.jsx
    Skills.jsx
    ContactCTA.jsx
    Footer.jsx
    WindowFrame.jsx
  data/projects.js
  lib/supabase.js
  App.jsx
  main.jsx
  index.css
public/images/
```
