# Portfolio Adaptation TODO

Items that need your input or action to complete the portfolio adaptation.

## Images (Required)

- [ ] **Profile photo** — Add your profile photo as `/public/profil-dipanshu.png` (used in presentation/about section)
- [ ] **Avatar photo** — Add a smaller avatar as `/public/avatar-dipanshu.jpg` (used in experience card)
- [ ] **Landing hero image** — Replace `/public/landing-memojis.png` with your own hero image/avatar
- [ ] **Memoji videos** — Replace `/public/final_memojis.webm` and `/public/final_memojis_ios.mp4` with your own, or remove the video preload in `src/app/page.tsx`
- [ ] **Logo SVG** — Replace `/public/logo-toukoum.svg` with your own logo (referenced in `src/components/welcome-modal.tsx:34`)
- [ ] **Favicon** — Replace `/public/favicon.svg` with your own favicon
- [ ] **Resume preview image** — Add `/public/resume_dipanshu_preview.png` if you want a preview thumbnail (optional)

## Links & Accounts (Required)

- [ ] **GitHub username/repo URL** — Update in:
  - `src/app/page.tsx` (line with `repoUrl=""`)
  - `src/components/chat/chat.tsx` (line with `repoUrl=""`)
  - `src/app/api/github-stars/route.ts` (GitHub API URL)
  - `src/components/contact.tsx` (GitHub social link URL is empty)
- [ ] **GitHub token** — Set `GITHUB_TOKEN` in `.env` for the star counter to work
- [ ] **OpenAI API key** — Set `OPENAI_API_KEY` in `.env` for the AI chat to work

## Content (Optional — currently blank/placeholder)

- [ ] **Projects** — Add your personal/side projects in `src/components/projects/Data.tsx`:
  - Each project needs: title, description, techStack array, date, links, images
  - Also add preview images to `/public/` for each project
  - The `data` export array also needs entries with category, title, preview image src, and content
- [ ] **Hobbies / Fun facts** — Update `src/components/crazy.tsx` and `src/components/sport.tsx` with your personal content (currently placeholder text)
  - Also update the corresponding AI tools in `src/app/api/chat/tools/getCrazy.ts` and `getSport.ts`
- [ ] **Personal details in AI prompt** — Review `src/app/api/chat/prompt.ts` and add more personal info (hobbies, preferences, fun facts) to make the chatbot more personalized

## Nice-to-haves

- [ ] **Additional social links** — Add more socials (Twitter/X, YouTube, Discord, etc.) in `src/components/contact.tsx`
- [ ] **OpenGraph image** — Add an OG image for social sharing in `src/app/layout.tsx`
- [ ] **Custom domain** — Update OpenGraph URLs in `src/app/layout.tsx` metadata once you have a domain
