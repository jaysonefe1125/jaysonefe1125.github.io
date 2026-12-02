# Mark Jason Efe — Portfolio

A static site: plain HTML, CSS and JavaScript. No build step, no framework, no
dependencies. It will keep working with or without any AI subscription.

## Preview it

Double-click `index.html`. It opens in your browser. (An internet connection is
needed only for the web fonts; without it the site falls back to system fonts.)

## Update your content

**Edit one file: `js/content.js`.** Everything on the page comes from it.

| To change…                    | Edit this in `js/content.js`      |
| ----------------------------- | --------------------------------- |
| Name, email, photo, location  | `person`                          |
| LinkedIn / GitHub links       | `links`                           |
| Headline and intro            | `hero`                            |
| Hero animation (Five9 phases) | `trace.steps`                     |
| Chatbot animation (KMC card)  | `work.featured.trace.steps`       |
| Projects                      | `work.featured`, `work.others`    |
| Jobs                          | `experience.jobs` (newest first)  |
| Skills                        | `skills.groups`                   |
| About text, education         | `about`                           |
| Contact section               | `contact`                         |

Rules (also written at the top of the file):

- Change only the text inside the quotes.
- To **add** a job, project or skill group: copy an existing `{ ... }` block,
  paste it after a comma, then change the text.
- To **remove** one: delete its whole `{ ... }` block and the comma next to it.
- Wrap a word in `*asterisks*` in the headline to highlight it in blue.
- Set a value to `""` to hide it (for example `phone` or `resume`).
- Save, then refresh the browser.

If the page goes blank after an edit, you probably removed a quote or comma.
Open the browser console (F12) and it will name the line.

### Add your résumé button
1. Copy your CV PDF into the `assets` folder.
2. In `content.js`, set `person.resume` to `"assets/your-file-name.pdf"`.

### Change your photo
Replace `assets/mark-jason-efe.jpg` with a new square image of the same name,
or point `person.photo` at a new file.

### Change colors or fonts
Open `css/styles.css`. The first block, `:root { ... }`, holds every color and
font. Change a value there and the whole site follows.

## Publish with GitHub Pages (free)

1. Push this folder to a GitHub repository (see below).
2. On GitHub: **Settings → Pages → Build and deployment**.
   Source: **Deploy from a branch**. Branch: **main**, folder: **/ (root)**. Save.
3. After about a minute the site is live. If the repository is named
   `<your-username>.github.io`, the address is `https://<your-username>.github.io`.
   Otherwise it is `https://<your-username>.github.io/<repository-name>/`.
4. Put that address in `meta.siteUrl` in `js/content.js`.

### Updating later
Edit `js/content.js`, then:

```
git add -A
git commit -m "Update portfolio"
git push
```

The site refreshes by itself within a minute. You can also edit `content.js`
directly on github.com (pencil icon) and commit there. No computer setup needed.

Other free hosts (Cloudflare Pages, Netlify, Vercel) also work: point them at
this repository, with no build command and the root as the publish folder.

## Folder map

```
index.html          page shell + SEO tags
js/content.js       <- your content (edit this)
js/app.js           builds the page from content.js
css/styles.css      all styling and design tokens
assets/             photo, favicon, résumé PDF
```
