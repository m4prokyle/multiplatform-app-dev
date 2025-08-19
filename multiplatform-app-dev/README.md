# Multiplatform App Dev Training

A Jekyll site for GitHub Pages. iOS links go to Apple Developer. Flutter and Android (Jetpack Compose) pages show equivalent code.

## How to publish on GitHub Pages
1. Create a new repo and upload these files.
2. In **Settings → Pages**, choose **Build and deployment: GitHub Actions** or **Deploy from branch** (main branch, root).
3. Wait for Pages to publish. Your site will be live at `https://<username>.github.io/<repo>/`.

No extra build step is required (Jekyll is built by GitHub Pages).

## Local dev (optional)
You can view the site locally by opening `index.md` via a Jekyll server if you have Ruby/Jekyll installed:
```
bundle exec jekyll serve
```