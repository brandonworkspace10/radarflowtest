# RadarFlow website

The site at [www.radarflow.tech](https://www.radarflow.tech). It’s a Next.js app on Vercel, and every push to `main` goes live.

## The offer

Three monthly plans, with unlimited replies on each:

| Plan | Price | Emails a workday | Emails a month | Leads |
| --- | --- | --- | --- | --- |
| Starter | $200 | 20 | 440 | Public records |
| Growth | $500 | 50 | 1,100 | Adds custom lead generation and old leads |
| Custom | $1,500 | 150 | 3,300 | Same as Growth |

Anything larger is Enterprise, priced on a call. The plans are defined once in `app/site-data.ts`. Change prices, limits, the menu, the FAQ and the one-sentence description of RadarFlow there, and every page follows. The name is always spelled RadarFlow.

A new claim goes on the site only if it’s true. That includes results, reviews and what a competitor charges.

## Where things are

| To change | Edit |
| --- | --- |
| Homepage | `app/page.tsx` and `app/home-sections.tsx` |
| Any other page | `page.tsx` in the folder named after its address |
| Sample emails for each industry | `app/examples.ts` |
| The layout every guide shares | `app/resources/guide.tsx` |
| What other agencies charge | `app/resources/cold-email-agency-pricing/page.tsx`. Read each company’s page again before you move the date. |
| Company name, address and contact email | `company` in `app/site-data.ts`. The footer and search engine data show only what’s filled in. |
| The date a page last changed | `updated` in `app/site-data.ts`. Move it only when the words change. |
| Call times | `app/demo-options.ts` |
| Share images | `opengraph-image.jpg` and `.alt.txt` in each page’s folder, 1200 by 630. They repeat the headline, so change both together. |

## Forms

The homepage email box, the booking window and the custom quote form send email through [Resend](https://resend.com/). Set these in Vercel, and in `.env.local` when working on your own computer:

| Setting | What it is |
| --- | --- |
| `RADARFLOW_DEMO_EMAIL` | The inbox that receives requests |
| `RESEND_FROM_EMAIL` | The sender, on a domain verified in Resend |
| `RESEND_API_KEY` | A Resend key that can send |
| `RADARFLOW_CONTACT_EMAIL` | Optional. A public address that gets replies to confirmation emails and shows when a form fails. |
| `RADARFLOW_BOOKING_URL` | Optional. A calendar link, shown in the booking window. |

If a required setting is missing or Resend refuses an email, the visitor sees an error and the Vercel logs show a line starting with `LEAD LOST` or `LEAD MAY BE LOST`.

Each request emails the team and sends the visitor a confirmation with a ticket number. The team’s email says which page the request came from and how the visitor reached the site. An address can use each form once: a cookie remembers it for 180 days, and Resend blocks repeats from any device for 24 hours.

## Counting visitors

Vercel Web Analytics counts page views and three steps: booking window opened, booking form started and request sent. Turn it on in the project’s Analytics tab, then redeploy.

## Working on the site

```bash
npm install
npm run dev     # preview at http://localhost:3000
npm run check   # formatting and code checks
npm run build   # the same build Vercel runs
```
