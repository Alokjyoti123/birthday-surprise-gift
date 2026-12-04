# Niru Didi Birthday Surprise ✨

A responsive, purple-dreamy birthday website made by Alok for Niru Didi. It is a static website and can be hosted free with GitHub Pages.

## Personalise it before publishing

### 1. Add your photos
Open `assets/photos/` and add your pictures with these exact names:
- `photo-1.jpg`
- `photo-2.jpg`
- `photo-3.jpg`

JPG is recommended. If your image is PNG or WEBP, either convert it to JPG or update the matching image filename in `index.html`.

### 2. Add your song
Put an MP3 file in `assets/music/` and name it exactly:
`birthday-song.mp3`

The music starts only after the visitor presses **Play our song** (browsers generally block autoplay).

Only use a song you have permission to share.

### 3. Preview locally
Double-click `index.html` to open it in a browser. For a closer-to-hosting preview, use VS Code's Live Server extension.

## Publish with GitHub Pages

1. Sign in at https://github.com
2. Click **New repository**.
3. Name it `birthday-surprise` (or any name you like). Choose **Public** and create it.
4. Upload all files and folders from this project. Make sure `index.html` is at the repository root (not inside another folder).
5. Open the repository's **Settings → Pages**.
6. Under **Build and deployment**, choose **Deploy from a branch**.
7. Select branch **main** and folder **/(root)**, then click **Save**.
8. Wait a minute or two. GitHub will show your live website URL, usually:
   `https://YOUR-USERNAME.github.io/birthday-surprise/`

## Quick edits
- Birthday date is shown in `index.html` in the letter header (`05 · 12 · 2026`).
- The birthday message is in the section with class `letter-content`.
- Colours, typography, spacing and responsive styles are in `style.css`.

## Files
- `index.html` — page content
- `style.css` — visual design and mobile layout
- `script.js` — music, reveal animations and birthday confetti
- `assets/photos/` — add your photos here
- `assets/music/` — add your MP3 here

Made with love by Alok ❤️
