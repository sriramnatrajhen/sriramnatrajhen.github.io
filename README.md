# Ram Natrajhen — portfolio

A dark, motion-light personal site that answers one question in five seconds:
*can this person build AI products from idea to deployment?*

Static site (HTML/CSS/JS), no build step, deploys to GitHub Pages.

```
index.html     hero, case studies, ThinkHumanly, philosophy, experiments,
               writing, demos, "Things I've built", contact, Ask-my-AI
style.css      dark design system (one accent, Inter + JetBrains Mono)
script.js      scroll reveals, the three live demo widgets, the AI assistant
assets/        ThinkHumanly covers
```

## Deploy on GitHub Pages

**Option A — project repo** (served at `sriramnatrajhen.github.io/portfolio`):
```bash
cd portfolio
git init -b main
git add -A && git commit -m "Portfolio"
git remote add origin git@github.com:sriramnatrajhen/portfolio.git
git push -u origin main
```
Then repo **Settings → Pages → Source: main / root**.

**Option B — user site** (served at `https://sriramnatrajhen.github.io`): create a repo named exactly `sriramnatrajhen.github.io`, push these files to its root.

**Custom domain (e.g. ramnatrajhen.com):** add a file named `CNAME` containing just the domain, set it in Settings → Pages, and point DNS at GitHub Pages (four A records `185.199.108–111.153` for an apex, or a CNAME to `sriramnatrajhen.github.io` for a subdomain).

## Things to personalise before you send it around

- **Traction numbers** — the case studies use the real metrics from your CV. Drop in any user/download/star/pilot numbers you want and I'll place them (or swap the `<div class="v">` values yourself).
- **Writing links** — the essay list is titled but not linked. Point each `<a class="w">` at your Medium/Substack/blog when published.
- **Demo videos** — the three video cards currently link to your LinkedIn. Swap in real Loom/YouTube URLs (and replace `href` with an embedded `<iframe>` if you want them inline).
- **PatentScope** — add a live link + short case study when you're ready.
- **Ask-my-AI** — it's a scripted assistant (no backend, works on static Pages). Edit the `AI_KB` array in `script.js` to add answers. If you later want a real LLM, wire it to a small serverless function.
