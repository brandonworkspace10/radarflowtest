# Portfolio Starter

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app). This starter template includes a complete setup with shadcn/ui components and is designed to be used as a base for portfolio projects.

## Using the Starter CLI

This repository includes a CLI tool that allows you to initialize new projects from this starter template with a fresh git history.

### Installation

Install the CLI tool globally from this repository:

```bash
npm install -g .
```

Or use it directly with npx (if published to npm):

```bash
npx github:your-username/Portfolio-Starter sriket <project-name>
```

### Usage

Create a new project from this starter:

```bash
sriket my-new-portfolio
```

This will:

- Copy all files from the starter (excluding `.git` directory)
- Initialize a fresh git repository
- Create an initial commit
- Update the project name in `package.json`

### Options

```bash
# Specify a custom destination directory
sriket my-new-portfolio --dir /path/to/destination

# Or use the short form
sriket my-new-portfolio -d /path/to/destination
```

### After Initialization

Once your project is created:

```bash
cd my-new-portfolio
npm install
npm run dev
```

To connect to GitHub:

```bash
git remote add origin <your-repo-url>
git push -u origin main
```

## Getting Started (Development)

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Radarflow trial, demo and quote requests

Before launch, set `RADARFLOW_CONTACT_EMAIL` to a monitored inbox for trial requests. The trial form opens a draft in the visitor’s email app; they must send it to request onboarding.

The **Book a demo** and **Request a custom quote** popups send requests through [Resend](https://resend.com/) with different subject lines. Set these server-only variables in `.env.local` for development and in the hosting environment for production:

- `RADARFLOW_DEMO_EMAIL`: the company inbox that receives demo and quote requests.
- `RESEND_FROM_EMAIL`: a sender address on your verified Resend domain.
- `RESEND_API_KEY`: a Resend API key with sending permission.

Restart the dev server or redeploy after configuration. Submit a test request and confirm that replying addresses the visitor. Until all three values are configured, the form reports that requests are unavailable. It does not store or queue submissions.

Each request emails the team and sends the visitor a branded confirmation. The same address can use each form once: a cookie remembers it for 180 days in that browser, and Resend blocks repeats from any device for 24 hours. Every request gets a ticket number, worked out from the form and email address, so repeats and extra notes carry the same one. Call times live in `app/demo-options.ts`.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
