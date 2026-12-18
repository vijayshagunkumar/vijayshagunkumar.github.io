# vijay.shagunlabs.com

Personal portfolio of Vijay Kumar, part of Shagun Labs. A plain static site (no build step on the server).

## Edit content
All text lives in `content/*.json` (copied from the old React portfolio): hero, about, metrics, experience,
projects, personalProjects, products (live Shagun Labs products), skills, awards, certifications, education, contact.
After editing, run `python tools/build.py` to regenerate `index.html` (deploy.bat does this for you).

## First-time setup (once)
1. GitLab: create an EMPTY private project `vijay-portfolio` (untick "Initialize repository with a README").
2. Put `vijay-portfolio.zip` in `D:\MY-Apps\DEPLOY` and run `deploy-portfolio.bat` (kept next to your Job Radar deploy.bat).
   The first run creates `D:\MY-Apps\WEB App\vijay-portfolio`, links it to GitLab and pushes.
3. Render: New > Static Site > connect the GitLab project. Branch `main`, Build command: leave empty,
   Publish directory: `.` (a single dot). Create.
4. Render > the site > Settings > Custom Domains > add `vijay.shagunlabs.com`. Render shows a target such as
   `vijay-portfolio.onrender.com`.
5. Cloudflare (shagunlabs.com DNS): add a CNAME record, Name `vijay`, Target = the Render address from step 4,
   Proxy status **DNS only** (grey cloud), like the other subdomains. Back in Render, press Verify.

## Later updates
Edit `content/*.json` (or ask Claude), run `python tools/build.py`, zip, then run `deploy-portfolio.bat`.
