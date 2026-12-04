# Biruh Tesfa — Portfolio

Hi, I'm **Biruh Tesfa**, a full-stack developer based in Bahir Dar, Ethiopia. I build fast, resilient web and mobile applications, with a focus on clean architecture, accessible interfaces, type-safe back ends, and practical AI features. I work with technologies including React, Next.js, TypeScript, Node.js, PostgreSQL, and MySQL.

I'm a Software Engineering student at Bahir Dar University, and I enjoy contributing to open-source projects and exploring modern developer tools.

## About this portfolio

This site brings together my projects, skills, GitHub activity, writing, resume, and contact links. It is built with Next.js, React, TypeScript, and Tailwind CSS, and includes:

- Project case studies and a responsive portfolio layout
- A GitHub contributions heatmap
- An AI portfolio assistant powered by Gemini
- A blog with engineering notes
- Links to my resume and professional profiles

## Featured projects

- **Face Detection App** — A browser-based project with face detection, sign-in, and registration.
- **Mobile Subscription Tracker** — An Expo and React Native prototype for tracking subscriptions and upcoming renewals. Some tabs are still in development.
- **Portfolio Website** — This site, showcasing my work and ways to get in touch.

## Tech stack

- Next.js and React
- TypeScript
- Tailwind CSS
- Gemini API for the AI assistant

## Run locally

You'll need Node.js and npm installed.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Environment variables

Create a `.env.local` file in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key
# Optional: enables authenticated GitHub contribution queries
GITHUB_TOKEN=your_github_token
```

Get a Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey). The GitHub token is optional; the contributions feature uses a public data source when no token is configured. Keep tokens private and never commit `.env.local`.

## Build and deploy

Run a production build locally with:

```bash
npm run build
npm run start
```

The project can be deployed on [Vercel](https://vercel.com). Import the repository, add the environment variables in the Vercel project settings, and deploy.

## Connect with me

- [GitHub](https://github.com/Biruh-Tesfa)
- [LinkedIn](https://www.linkedin.com/in/biruh-tesfa-245bb2444)
- [Telegram](https://t.me/biruhT)
