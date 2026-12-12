# STP Members Recruitment Form

A multi-step React + Vite application form for STP members recruitment.

## Getting started

```bash
npm install
npm run dev
```

Set `VITE_API_URL` in `.env` to the backend base URL. The form posts applications to `/api/applications`.

## Form flow

1. Welcome page
2. Personal information and student activities
3. First and second committee preferences
4. Learning goals and current activities

The committee groups and available descriptions are in `src/data/committeeInfo.js`. Add committee information there as it becomes available. The active form and validation are wired through `src/App.jsx` and `src/utils/validation.js`.

The backend repository contains the matching Prisma model and Express endpoint. Update the database separately before deploying the schema changes; this frontend change does not run migrations.

## Production build

```bash
npm run build
npm run preview
```
