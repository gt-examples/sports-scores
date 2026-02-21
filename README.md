# Sports Scores

A multilingual live sports scoreboard built with Next.js and General Translation.

**[Live Demo](https://sports-scores.generaltranslation.dev)** | **[General Translation Docs](https://generaltranslation.com/docs)**

## About

This example app displays real-time match scores from football leagues around the world. It demonstrates locale-aware number formatting, date and time display, and status branching using [General Translation's](https://generaltranslation.com) i18n toolkit for Next.js.

## GT Features Used

- `<T>` — JSX translation
- `<Num>` — Locale-aware number formatting
- `<DateTime>` — Date/time formatting per locale
- `<Branch>` — Conditional rendering by match status
- `<Var>` — Dynamic values inside translated content
- `<LocaleSelector>` — Language picker
- `getGT` — Server-side string translations
- `loadTranslations` — Local translation storage

## Getting Started

```bash
git clone https://github.com/gt-examples/sports-scores.git
cd sports-scores
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Learn More

- [General Translation Documentation](https://generaltranslation.com/docs)
- [Multilingual Next.js SEO Guide](https://generaltranslation.com/en-US/blog/multilingual-nextjs-seo)
- [Next.js](https://nextjs.org)

## Built With

- [Next.js](https://nextjs.org)
- [General Translation](https://generaltranslation.com) (gt-next)
- [Tailwind CSS](https://tailwindcss.com)
