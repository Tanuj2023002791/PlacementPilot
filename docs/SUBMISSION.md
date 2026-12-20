# Submission checklist

## Before pushing

- [ ] Install VS Code Code0 and complete at least three real Code0 development activities.
- [ ] Update the README's AI development experience section using the activity worksheet.
- [ ] Run `npm ci`, `npm test`, and `npm run build`.
- [ ] Run `npm run demo` and try create, edit, search/filter and delete.
- [ ] Review the known limitations and explain the architecture in your own words.
- [ ] Ensure no passwords, Atlas URIs, private application information or environment files are in the repository.
- [ ] Create a **public**, empty repository named `placementpilot` from your GitHub account.

## Git commands (run inside the extracted PlacementPilot folder)

```bash
git init
git add .
git status
git commit -m "Build PlacementPilot MERN application tracker"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/placementpilot.git
git push -u origin main
```

Replace YOUR_USERNAME with your actual GitHub username. Sign in to GitHub/Git Credential Manager if prompted. If Git says your identity is unknown, configure `git config user.name "Your Name"` and `git config user.email "your-github-email"` locally in this project and repeat the commit. Open the public repository in a private/incognito browser to verify it is accessible without signing in.

## Suggested submission email (reply to the challenge email)

Dear Frigga Cloud Team,

Please find my submission for the MERN stack development challenge.

Project: PlacementPilot — Campus Placement and Job Application Tracker

GitHub repository: [Paste your verified public GitHub repository URL]

The README includes setup instructions, screenshots, application architecture, testing details, and my Code0 development experience.

Thank you for the opportunity. I look forward to your feedback.

Regards,
[Your Name]

Only include this statement after the README contains your actual Code0 experience. If you make a demonstration video, add its accessible link in the README and email.
