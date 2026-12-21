# Dr. Bhawana Srivastava - Academic Portfolio

A stunning, award-winning **scrollytelling portfolio** built for B.Tech faculty competition showcasing Dr. Bhawana Srivastava's academic excellence, research contributions, and teaching impact.

## ✨ Features

- 🎨 **Neural Glass Design System** - Dark mode with frosted glass morphism and cyan/violet accents
- 📜 **Smooth Scrollytelling** - Single-page experience with animated chapters
- 🔬 **Research Showcase** - Interactive Bento grid for 50+ publications and 9 patents
- 📊 **Animated Stats** - Real-time counting animations for impact metrics
- 🎯 **Vertical Timeline** - Visual academic and professional journey
- 📱 **Fully Responsive** - Optimized for desktop and mobile
- ⚡ **High Performance** - Built with React + Vite for blazing-fast load times
- 🌐 **GitHub Pages Ready** - Configured for easy deployment

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ and npm installed
- Git for version control

### Installation

1. **Clone or download this repository**

```bash
git clone https://github.com/[your-username]/bhawanamamportfolio.git
cd bhawanamamportfolio
```

2. **Install dependencies**

```bash
npm install
```

3. **Add Photos** (Important!)

Upload the following images to `public/images/`:
- `dr-bhawana.jpg` - Main portrait photo
- `phd-1.jpg`, `phd-2.jpg`, `phd-3.jpg` - Ph.D. journey photos

See `public/images/README.md` for image guidelines.

4. **Run development server**

```bash
npm run dev
```

Open your browser to `http://localhost:5173`

## 📦 Deployment to GitHub Pages

### Step 1: Update Repository Name

1. Open `vite.config.js`
2. Change the `base` value to match your GitHub repository name:

```javascript
export default defineConfig({
  plugins: [react()],
  base: '/bhawanamamportfolio/', // Change this to your repo name
})
```

### Step 2: Deploy

```bash
# Build and deploy in one command
npm run deploy
```

This will:
- Build the production site
- Create/update the `gh-pages` branch
- Push to GitHub automatically

### Step 3: Enable GitHub Pages

1. Go to your GitHub repository
2. Navigate to **Settings** > **Pages**
3. Under **Source**, select **Branch: gh-pages** and **/ (root)**
4. Click **Save**

Your site will be live at: `https://[your-username].github.io/bhawanamamportfolio/`

## 🎯 Portfolio Chapters

### Chapter 01: Hero Section
- Animated portrait with neural network halo
- Impact statistics and quick links
- Professional credentials

### Chapter 02: Academic Journey
- Educational timeline (Ph.D., M.Tech, B.Tech)
- 18+ years of teaching experience
- Research areas and subjects taught

### Chapter 03: Research & Publications
- 50+ research papers (journals, conferences, book chapters)
- 9 published patents
- 6+ communicated papers
- Interactive filter system

### Chapter 04: Student Impact
- Animated impact counters
- Administrative leadership roles
- Industry training programs organized
- NPTEL certifications

### Chapter 05: Awards & Contact
- Academic awards and achievements
- Professional memberships
- Research profile links (ORCID, Google Scholar, Shodhgangotri)
- Contact information

## 🛠️ Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Deployment**: GitHub Pages via gh-pages

## 📁 Project Structure

```
bhawanamamportfolio/
├── public/
│   └── images/           # Upload photos here
│       ├── dr-bhawana.jpg
│       ├── phd-1.jpg
│       ├── phd-2.jpg
│       └── phd-3.jpg
├── src/
│   ├── components/       # React components
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── AcademicJourney.jsx
│   │   ├── ResearchPublications.jsx
│   │   ├── StudentImpact.jsx
│   │   ├── AwardsContact.jsx
│   │   ├── ScrollProgress.jsx
│   │   └── ParticleBackground.jsx
│   ├── data/
│   │   └── portfolioData.js  # All portfolio data
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── tailwind.config.js
├── package.json
└── README.md
```

## 🎨 Customization

### Update Portfolio Data

Edit `src/data/portfolioData.js` to modify:
- Personal information
- Publications and patents
- Experience and education
- Awards and certifications

### Change Colors

Edit `tailwind.config.js` to customize the color scheme:

```javascript
colors: {
  obsidian: '#070B14',      // Background
  cyan: { neon: '#38BDF8' }, // Primary accent
  violet: { electric: '#818CF8' } // Secondary accent
}
```

## 📱 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## 🐛 Troubleshooting

### Images not showing after deployment

Make sure:
1. Images are in `public/images/` folder
2. Filenames match exactly: `dr-bhawana.jpg`, `phd-1.jpg`, etc.
3. `vite.config.js` has the correct `base` path

### Blank page after deployment

Check:
1. `base` in `vite.config.js` matches your repo name
2. GitHub Pages is enabled and set to `gh-pages` branch
3. Clear browser cache

## 📄 License

This portfolio is created for academic competition purposes. All content and data belong to Dr. Bhawana Srivastava.

## 🙏 Acknowledgments

Built with modern web technologies for the B.Tech Faculty Portfolio Competition 2026.

---

**Made with ❤️ for academic excellence**
