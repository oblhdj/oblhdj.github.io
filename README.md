# oblhdj.github.io

Personal site. Plain HTML, CSS and JavaScript. No framework, no build step.

## Files

```
index.html          the shell: head, sidebar, tab bar. Nothing else.
style.css           all styling: one cream/orange theme, plus motion
script.js           loads a section when its tab is opened
cv.pdf              the one-page CV the sidebar button links to
sections/
  home.html         \
  research.html      |
  projects.html      |  one file per tab, each one just cards
  experience.html    |
  leadership.html    |
  education.html     |
  skills.html       /
```

The sidebar lives in `index.html` only, so changing a link or a job title is a
one-line edit in one file.

## Editing

**Add a project.** Open `sections/projects.html` and copy an existing block:

```html
<div class="card">
  <div class="row">
    <h3>Project name<span class="tag">optional badge</span></h3>
    <span class="meta">2027 &middot; context</span>
  </div>
  <p class="stack">Tech &middot; Tech &middot; Tech</p>
  <ul>
    <li>What it does, and the number that proves it.</li>
  </ul>
  <p><a href="https://github.com/oblhdj/repo">Repository &rarr;</a></p>
</div>
```

`<ul>` and `<p>` are interchangeable; use bullets when there are several points
and a paragraph when there is one.

**Add a whole tab.** Two steps:

1. Add a button to the `<nav>` in `index.html`:
   `<button role="tab" aria-selected="false" data-tab="writing" tabindex="-1">Writing</button>`
2. Create `sections/writing.html` with the content.

The script picks it up from `data-tab`. Nothing else to wire.

**Change the CV.** Replace `cv.pdf`. The button already points at it.

**Change colours.** One `:root` block at the top of `style.css` holds every
colour. The contrast ratio is noted beside each value; keep text colours at
4.5:1 or better against the background they sit on.

## Previewing locally

The sections are fetched, and browsers block that over `file://`, so opening
`index.html` by double-clicking shows an error card. Serve the folder instead:

```
py -m http.server 8099
```

Then open http://localhost:8099

## Deploy

1. Create a public GitHub repo named exactly `oblhdj.github.io`.
2. Push these files to the `main` branch.
3. Settings > Pages > Source: Deploy from a branch, `main`, `/ (root)`.
4. Live at https://oblhdj.github.io a minute or two later.

Direct links work: `https://oblhdj.github.io/#projects` opens that tab.
