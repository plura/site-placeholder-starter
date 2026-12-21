# Installations

An installation isn't a git fork. Each client project is its own repo, with this starter's
contents living in a subfolder — usually `placeholder/`, alongside the real site as it's built:

```
client-repo/
  placeholder/     this starter, installed
  src/             the main site, in development
  theme/ plugin/   if it's a WordPress project
```

So nothing is pulled or merged between the two repos. Changes are carried across by hand.

## Projects using this starter

| Project | Uses |
| --- | --- |
| [site-sandramacieira](https://github.com/plura/site-sandramacieira) | Full — pages, endpoints, mail, both languages |
| [site-preventionlab](https://github.com/plura/site-preventionlab) | Everything but dark mode — Portuguese at the root, English in `en/` |
| [site-cristinamesquita](https://github.com/plura/site-cristinamesquita) | Contact form and mail — no newsletter, second language or dark mode |
| [site-buscardini](https://github.com/plura/site-buscardini) | Full — Portuguese at the root, English in `en/` |

Add new projects here. This list answers "who needs this change". The starter-commit note in
each project answers the opposite question, and neither replaces the other.

Not tracking how current each project is. That goes stale weekly.

## What a project's README should say

Record the **decisions**, not the mechanism. `site-sandramacieira` is the working example.

**Include:**

- The starter-commit note, with links pinned to that commit — `/tree/<hash>#readme`. Branch
  links move once work merges upstream.
- One line on how the layout maps, e.g. "the starter's repo root is our `placeholder/`".
- A **Divergences** section: removed features, the site/owner language decision, what's in
  `starter/custom/`, anything deleted rather than left empty, and any inverted default — with
  the reason, so nobody "fixes" it back.
- **Deployment, only where it deviates** from the standard in
  [deploying.md](deploying.md) — a host quirk worth knowing, a trigger that isn't
  auto-on-push, SFTP because the host has no git, or setup that isn't wired up yet. The
  per-project values (cPanel user, paths) are already in `.cpanel.yml`; don't restate them.

**Don't include:** how the language system works, compile commands, the optional-features tree,
MJML gotchas, a listing of `starter/`, or how deploying works. Link here instead.

The test: would a reader who already knows this starter be surprised? If not, cut it.

## Applying a change to an installation

For "I added X, update this installation accordingly".

1. **Find every place it touches** — [touchpoints.md](touchpoints.md).
2. **Take structure from here, not content.** Adapt language, copy, brand tokens and `data-*`
   strings to the project.
3. **Mirror across every language page.**
4. **Run the checks** — `npm run build:mail` if `mail-templates/` changed, then `check:pages`
   and `check:config`.
5. **Update the project's Divergences** if this changed them.

## Porting starter changes into an installation

A manual pass. The cost depends on the file.

| | Travels how |
| --- | --- |
| `starter/app/*.php`, `starter/app/lib/` | **Copy wholesale.** Installations diverge here by stripped comments, never logic |
| `starter/assets/js/*.js` | **Copy, then re-check.** Exception: added imports in `main.js`. `theme.js` no longer carries brand values — it reads them from the CSS |
| `tools/*` | **Copy wholesale**, then rebuild. `build-mail.mjs` pins the MJML version, so taking it reflows the compiled templates once — commit that separately from whatever you were actually porting. A project with no second language drops the Tier 2 entry from its `TEMPLATES` list |
| `starter/assets/css/*.css` | **Merge by hand.** Brand tokens interleaved throughout |
| `index.html`, `pt/index.html` | **Merge by hand.** Only structural changes travel |
| `robots.txt`, `sitemap.xml`, `site.webmanifest` | **Never.** Real domain — copying back breaks the live site |
| `config.php`, `strings.php` | **Never.** Credentials and project copy |
| `starter/custom/**` | **Never.** Not the starter's |

Start from the starter-commit note. `git log <hash>..HEAD` here lists exactly what the
installation is missing.
