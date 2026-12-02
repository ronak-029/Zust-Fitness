# ZUST FITNESS — responsive gym website

A lightweight, responsive website for ZUST FITNESS in Jalandhar, built with **HTML, CSS and vanilla JavaScript**. No frameworks, build step or package installation is required.

## Folder structure

```text
gym-website/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── gym-equipment.jpg
│   ├── gym-mural.jpg
│   └── gym-training.jpg
└── README.md
```

## Run locally in VS Code

1. Extract `gym-website.zip`.
2. Open the extracted `gym-website` folder in Visual Studio Code.
3. Recommended: install the **Live Server** extension.
4. Right-click `index.html` → **Open with Live Server**.
5. The site will open in your browser. You can also open `index.html` directly, but Live Server gives a more reliable local preview.

## Customize the website

- **Gym name / text:** Search for `ZUST FITNESS` in `index.html`.
- **Gym photos:** Replace files in `images/` while keeping the same filenames, or change the `src` paths in `index.html`. Use optimized, high-resolution images you own or have permission to use.
- **Membership prices:** Edit the monthly and quarterly price text in the Membership section of `index.html`.
- **WhatsApp number:** Edit `WHATSAPP_NUMBER` at the top of `js/script.js` in international format, digits only. For India, use `91` followed by the 10-digit mobile number.
- **Instagram URL:** Update the Instagram links in `index.html` and `INSTAGRAM_URL` in `js/script.js`.
- **Address / map:** Update the address in the Contact section and the Google Maps iframe/search link in `index.html`.
- **Colors:** Edit the CSS custom properties at the top of `css/style.css`. The current palette is light cream/white, charcoal and fresh lime green.
- **Diet plan content:** Edit the `dietPlans` object near the top of `js/script.js`. Each plan has seven days and breakfast, lunch, snack and dinner suggestions.

## Features

- Responsive mobile navigation and sticky header
- Light premium design, green accents, hover states and scroll reveal
- Gym photo gallery using the supplied images
- Membership plan cards
- Five interactive 7-day sample diet plans
- WhatsApp join links with pre-filled messages
- Contact form validation and WhatsApp enquiry handoff
- Instagram profile links and embedded Google Maps
- Floating WhatsApp button
- Keyboard-closeable diet modal and reduced-motion support

## Deploy to Vercel

### Option A — Vercel website

1. Create or sign in to your account at [Vercel](https://vercel.com/).
2. Choose **Add New → Project** and import the repository from GitHub, if you have pushed this folder to GitHub.
3. For this static website, keep the framework preset as **Other** (or no framework).
4. Leave the build command and output directory blank/default; the site uses `index.html` at the project root.
5. Click **Deploy**. Vercel will provide a public URL.

### Option B — Vercel CLI

1. Install Node.js from [nodejs.org](https://nodejs.org/) if it is not already installed.
2. Open a terminal in the project folder and run:

   ```bash
   npm install -g vercel
   vercel
   ```

3. Follow the prompts. To publish the production version, run:

   ```bash
   vercel --prod
   ```

## Important notes

- This is a front-end-only website. The contact form validates fields and opens WhatsApp with the enquiry; it does not store or email submissions.
- Check membership pricing, opening hours, trainer details and package inclusions with the gym before publishing.
- The three uploaded photos were included as reference assets. No separate HTML template or video file was attached in this chat, so the site is designed from the provided gym photographs and written requirements.
- Diet plans are general sample meal ideas, not personalized medical advice.
