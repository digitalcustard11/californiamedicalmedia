# California Medical Media

## Run
    npm install
    npm run dev      # http://localhost:3000
    npm run build

## Edit content
- data/site.ts: services, process, email
- data/portfolio.ts: projects and video URLs; images go in public/images
- .env.local (copy .env.example): site URL and booking (Calendly) URL

## Push to GitHub (create an empty repository first)
    git init
    git add .
    git commit -m "Initial website"
    git branch -M main
    git remote add origin https://github.com/YOUR_USER/YOUR_REPO.git
    git push -u origin main

## Deploy on Vercel
1. vercel.com > Add New > Project > import the repository.
2. Framework preset: Next.js (keep the defaults).
3. Add NEXT_PUBLIC_SITE_URL and NEXT_PUBLIC_BOOKING_URL.
4. Deploy. Commit package-lock.json after your first install.

## Before launch
Replace placeholder visuals, sample video, copy, Privacy Policy and Terms.
