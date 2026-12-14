# FIRMANHIHU — Premium Cyber Terminal

Static personal website built with HTML, CSS, and Vanilla JavaScript. Designed for GitHub Pages.

## Files
- `index.html` — main website
- `css/style.css` — styling and responsive layout
- `js/data.js` — default public profile, skills, projects, journey, and socials
- `js/app.js` — interactions, language/theme toggles, terminal, and local admin
- `CNAME` — custom domain (`firmanhihu.my.id`)

## Preview locally
Open `index.html` in a browser. For best results, use a simple local static server or the VS Code Live Server extension. No build step is required.

## Publish on GitHub Pages
1. Create a GitHub repository, for example `firmanhihu`.
2. Upload all files and folders from this project to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. In **Custom domain**, enter `firmanhihu.my.id`.
7. Configure DNS at your domain registrar using the GitHub Pages instructions.
8. Enable **Enforce HTTPS** after DNS verification and certificate provisioning.

Official guide: https://docs.github.com/en/pages

## Edit public content
Edit `js/data.js`, commit, and push/upload the changes. This is the default content seen by visitors who have not saved local overrides.

## Local admin dashboard
Click the small `⌘` button at the bottom-right of the website. Default PIN: `2468`.

**Important:** this is a convenience lock only. The PIN is visible in frontend JavaScript and is not secure authentication. Do not put secrets or private information in this website.

The local dashboard saves edits in the current browser's `localStorage`. Those edits:
- are visible only in that browser on that device;
- do not change files in GitHub;
- are not automatically visible to visitors;
- can be exported as JSON and later imported in the same or another browser.

For public changes, update `js/data.js` and upload the updated file to GitHub.

## Customization
- Replace the logo/profile placeholder in `index.html` if you want to add a profile photo.
- Edit `js/data.js` for public profile, skills, projects, timeline, and social links.
- Change the admin PIN in `js/app.js` by editing `ADMIN_PIN`.
- Update metadata in `index.html` when changing the site title or description.

## Limitations
GitHub Pages is static hosting. There is no server-side admin, database, secure login, or cross-device content sync in this version.
