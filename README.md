# Frontend Portfolio

My personal frontend development portfolio, built with **Nuxt 4** and designed to showcase my projects, skills, and experience.

🌐 **Live Website:** [zyadwaelmo.vercel.app](https://zyadwaelmo.vercel.app)

## Tech Stack

- **Framework:** [Nuxt 4](https://nuxt.com/)
- **Language:** TypeScript
- **Styling:** CSS
- **Package Manager:** [Bun](https://bun.sh/)
- **Deployment:** [Vercel](https://vercel.com/)

## Getting Started

### Prerequisites

Make sure you have [Bun](https://bun.sh/) installed.

### Installation

Clone the repository:

```bash
git clone https://github.com/ZyadWaelMo/frontend-portfolio.git
cd frontend-portfolio
```

Install dependencies:

```bash
bun install
```

Start the development server:

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website locally.

## Available Scripts

| Command | Description |
|---|---|
| `bun run dev` | Start the development server |
| `bun run build` | Build the application for production |
| `bun run generate` | Generate a static version of the application |
| `bun run preview` | Preview the production build |

## Project Structure

```text
.
├── app/
│   ├── assets/        # Stylesheets and other assets
│   ├── components/    # Reusable Vue components
│   ├── composables/   # Reusable composition functions
│   ├── data/          # Portfolio content and data
│   ├── pages/         # Application pages
│   └── utils/          # Utility functions
├── public/             # Static assets
├── server/             # Server routes and functionality
├── nuxt.config.ts      # Nuxt configuration
├── package.json        # Dependencies and scripts
└── bun.lock            # Bun lockfile
```

## Customization

You can customize the portfolio by updating the relevant files inside the `app/` directory:

- **Content and projects:** Update the data files in `app/data/`.
- **Components:** Modify or add reusable components in `app/components/`.
- **Pages:** Edit the files in `app/pages/`.
- **Styles:** Update the stylesheets in `app/assets/`.
- **Utilities:** Add reusable helper functions in `app/utils/`.

## Deployment

This project is deployed and hosted on **Vercel**.

### Automatic Deployment

The repository is connected to Vercel, so deployments can be triggered automatically whenever changes are pushed to the connected GitHub repository.

Typical workflow:

1. Make your changes locally.
2. Test them using `bun run dev`.
3. Commit and push your changes to GitHub.
4. Vercel automatically builds and deploys the updated website.

### Vercel Configuration

If you need to configure the project again in Vercel:

- Import the GitHub repository.
- Select **Nuxt** as the framework preset (or allow Vercel to detect it).
- Set the install command to `bun install` if it is not detected automatically.
- Use the appropriate build command for the project, normally `bun run build`.
- Add any required environment variables in the Vercel project settings.

**Live deployment:** [https://zyadwaelmo.vercel.app](https://zyadwaelmo.vercel.app)

## SEO

The project includes SEO-related configuration and routes. When updating the portfolio, remember to:

- Keep page titles and meta descriptions relevant.
- Use descriptive image alt text.
- Maintain meaningful heading structure.
- Keep the sitemap and robots configuration up to date.
- Use the production domain as the canonical website URL.

## License

This project is my personal portfolio. Feel free to explore the code and use it as a reference.