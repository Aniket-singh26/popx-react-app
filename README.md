# PopX — React JS Qualifier Task

A pixel-faithful React implementation of the PopX mobile onboarding flow, built with Vite + React Router.

## Screens

| Route | Screen |
|---|---|
| `/` | Welcome |
| `/login` | Sign in to your PopX account |
| `/signup` | Create your PopX account |
| `/account` | Account Settings |

Navigation is fully wired:
- **Welcome → Create Account** → `/signup`
- **Welcome → Already Registered? Login** → `/login`
- **Login → Login** (once both fields are filled) → `/account`
- **Signup → Create Account** (once required fields are filled) → `/account`, carrying the name/email you typed into the Account Settings screen
- Login/Signup screens cross-link to each other

The whole app is rendered inside a centered "phone" frame on a neutral page background, per the task's note about keeping the mobile interface centered on the webpage. On narrow viewports the frame expands to fill the screen.

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/
    Field.jsx          # labeled input used by Login & Signup
    MobileFrame.jsx     # centers the app like a phone screen
  context/
    UserContext.jsx     # holds signup data so Account Settings can show it
  pages/
    Welcome.jsx / .css
    Login.jsx
    Signup.jsx
    Auth.css            # shared styles for Login & Signup
    AccountSettings.jsx / .css
  App.jsx               # routes
  main.jsx              # BrowserRouter + render
  index.css             # design tokens (colors, type, radii)
```

## Deploying

### GitHub
```bash
git init
git add .
git commit -m "PopX React qualifier task"
git branch -M main
git remote add origin <your-empty-github-repo-url>
git push -u origin main
```

### Vercel
1. Go to vercel.com -> New Project -> import the GitHub repo above.
2. Framework preset: Vite. Build command `npm run build`, output directory `dist` (Vercel detects these automatically).
3. Deploy -> you'll get a live `*.vercel.app` URL.

### Netlify (alternative)
1. Go to netlify.com -> Add new site -> Import an existing project -> pick the repo.
2. Build command `npm run build`, publish directory `dist`.
3. Deploy.

Once deployed, share both the GitHub repo URL and the live hosted link as the task requires.
