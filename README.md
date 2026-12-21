# PaperConfigs

**A place for setups worth sharing.**

PaperConfigs is a community gallery for sharing, discovering, and downloading custom [Paper Launcher](https://play.google.com/store/apps/details?id=com.paperlauncher) setups.

Built for people who enjoy customizing their home screens and want an easy way to share their creations with others.

🌐 **Website:** [PaperConfigs](https://paperconfigs.vercel.app)

---

## Features

- **Community Gallery** — Browse setups shared by other users.
- **Setup Downloads** — Download configurations as JSON files.
- **Screenshots** — Preview setups before downloading them.
- **Search & Filters** — Find setups by title, creator, or tags.
- **Sorting** — Sort by newest, oldest, or most downloaded.
- **Reddit Integration** — Link setups to their original Reddit posts.
- **Open Submissions** — Share your own setup without creating an account.

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | Frontend and application framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Supabase | Database and file storage |
| Vercel | Deployment and hosting |
| Cloudflare Turnstile | Submission protection |

## Getting Started

### Prerequisites

- Node.js
- npm
- A Supabase project
- A Cloudflare Turnstile site key and secret key

### Installation

Clone the repository:

```bash
git clone https://github.com/codedbyryuk/paperconfigs.git
cd paperconfigs
```

Install dependencies:

```bash
npm install
```

Create your environment file:

```bash
cp .env.example .env.local
```

Add your credentials to `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SECRET_KEY=

NEXT_PUBLIC_TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Project Structure

```text
paperconfigs/
├── public/
├── src/
│   ├── app/
│   │   ├── api/
│   │   ├── setup/
│   │   ├── submit/
│   │   └── page.tsx
│   ├── components/
│   ├── context/
│   ├── lib/
│   └── sections/
├── .env.example
├── next.config.ts
├── wrangler.jsonc
└── package.json
```

## Contributing

Contributions, suggestions, and bug reports are welcome!

1. Fork the repository.
2. Create a new branch.
3. Make your changes.
4. Submit a pull request.

For setup submissions, visit the [PaperConfigs website](https://paperconfigs.vercel.app/).

## Privacy Notice

Paper Launcher backup files may contain the contents of the Note page.

Before sharing a configuration, make sure your backup does not contain passwords, recovery phrases, private codes, or other sensitive information.

Uploaded configurations and their associated previews are publicly accessible.

## Credits

- [Paper Launcher](https://play.google.com/store/apps/details?id=com.paperlauncher&hl=en_US&pli=1) — The launcher that inspired this project.
- [Paper Launcher Community](https://www.reddit.com/r/PaperLauncher/) — For creating and sharing amazing setups.

---

**Made with care by [Fahim Akhtar](https://github.com/codedbyryuk).**

