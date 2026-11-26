# Computer Learning Academy

Hindi-first, step-by-step interactive computer training app. Built with Next.js 14 and ready for GitHub + Vercel.

## Features
- Beginner-to-advanced learning path
- Step-by-step lessons with visual screen illustrations
- Practical tasks and multiple-choice quizzes
- Progress saved in the learner's browser using localStorage
- Responsive desktop and mobile layout
- No database or API key required for this starter version

## Run locally
1. Install Node.js 18.17 or newer.
2. Extract this project.
3. Open the project folder in VS Code.
4. Run `npm install`
5. Run `npm run dev`
6. Open http://localhost:3000

## Deploy to Vercel
1. Create a GitHub repository.
2. Upload all project files (keep `package.json` and `app` folder at repository root).
3. Sign in to Vercel using GitHub.
4. Choose **Add New → Project**, import this repository.
5. Framework should be detected as Next.js. Keep default build settings.
6. Click **Deploy**.

## Important notes
- Learner progress is currently stored in the same browser/device. It will not automatically sync between devices.
- The illustrations are built-in schematic training visuals, not screenshots of every Windows version. UI labels can differ slightly between Windows 10/11 and Office versions.
- To make it a full commercial academy, next upgrades should include login, cloud database, admin lesson editor, real annotated screenshots for each lesson, certificates, and course management.

## Suggested next development phase
- Supabase authentication + database for cross-device progress
- Admin panel to add lessons, photos, arrows and hotspots without editing code
- Upload real screenshots for each instruction
- Hindi voice narration and accessibility controls
- Certificates and student reports
