# DIPAYAN portfolio

## 1. Install and run on your computer
1. Install Node.js (the LTS version) from https://nodejs.org
2. Unzip this folder and open a terminal inside it.
3. Run:

```
npm install
npm run dev
```

4. Open the address it prints (usually http://localhost:5173). Press Ctrl+C to stop.

`npm run build` creates the finished site in `dist/`. `npm run preview` shows that build.

## 2. Folder structure

```
dipayan-portfolio/
├── index.html              SEO title, description, social tags
├── package.json
├── vite.config.js          base path
├── .gitignore
├── .github/workflows/deploy.yml   publishes to GitHub Pages
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── assets/
│       ├── images/         your photo and project pictures
│       └── videos/         short .mp4 files
└── src/
    ├── main.jsx, App.jsx, utils.js
    ├── config/             personal.js, social.js, contact.js
    ├── data/               projects.js, services.js, tools.js
    ├── components/         one file per section
    └── styles/global.css
```

You normally only edit `config/`, `data/` and `public/assets/`.

## 3. Add your photo
Save it as `public/assets/images/profile.jpg`. Use a portrait shot (4:5 is ideal), under about 500 KB.
The name must match exactly, including lower case. `.jpeg` or `.png` also work if you change
`photo` in `src/config/personal.js`.

## 4. Add projects
Open `src/data/projects.js`. Replace a `placeholder(...)` line with a block like this:

```js
{
  title: 'My Short Film',
  category: 'Cinematic Projects',   // must match a name in `categories`
  software: ['Premiere Pro', 'After Effects'],
  description: 'What the project was and what you did.',
  image: 'assets/images/short-film.jpg',
  youtube: 'https://youtu.be/VIDEO_ID',
  video: '',
  link: '',
},
```

Each title must be different. Put the thumbnail in `public/assets/images/`.

## 5. Connect the contact form
1. Sign up at https://formspree.io with dipayan0519@gmail.com and confirm the email.
2. Create a new form. Copy its endpoint, like `https://formspree.io/f/abcdwxyz`.
3. Paste it into `formEndpoint` in `src/config/contact.js`.
4. Publish, then send yourself a test enquiry. Check spam too.

Until you do this, the form tells visitors that nothing was sent and shows your email.
Check Formspree's current free plan limits on their website.

## 6. Upload to GitHub and publish
The easiest way is GitHub Desktop (https://desktop.github.com), because it includes hidden folders.

1. Create a free account at https://github.com
2. In GitHub Desktop: File > Add local repository > choose this folder > "create a repository".
3. Commit, then "Publish repository". Untick "Keep this code private" (free Pages needs a public repo).
4. On github.com open the repository: Settings > Pages > Source > **GitHub Actions**.
5. Open the Actions tab, pick "Deploy to GitHub Pages" and click "Run workflow".
6. When it shows a green tick, your site is at `https://YOUR-USERNAME.github.io/YOUR-REPO/`

The branch must be called `main`. Later, every commit you push updates the site.

If you upload through the website instead, the hidden `.github` folder is often skipped.
Create it with Add file > Create new file, name it `.github/workflows/deploy.yml`, and paste the contents in.

## 7. Before you share the link
- **Google Drive:** your website is public, so anyone can click the portal button. If the folder is
  "Anyone with the link", keep only material you are happy for strangers to see. Put private client
  files in separate folders shared with that client's email.
- Keep "Anyone with the link" as **Viewer**, not Editor.
- Edit the about text and philosophy in `personal.js` so they sound like you.
- In `index.html`, fill in the commented social sharing tags with your site address.
