# 🚀 Deployment Guide - Dr. Bhawana's Portfolio

## Prerequisites Checklist

Before deploying, ensure you have:

- ✅ Node.js and npm installed
- ✅ Git installed and configured
- ✅ GitHub account created
- ✅ All photos uploaded to `public/images/` folder

---

## 📸 Step 1: Upload Images

**Required images in `public/images/`:**

1. `dr-bhawana.jpg` - Main portrait (400x500px or similar)
2. `phd-1.jpg` - Ph.D. journey photo 1
3. `phd-2.jpg` - Ph.D. journey photo 2
4. `phd-3.jpg` - Ph.D. journey photo 3

**Note:** If you don't upload images, placeholders will be shown automatically.

---

## 🔧 Step 2: Configure for Your GitHub

### A. Update `vite.config.js`

Open `vite.config.js` and change the base path to match your repository name:

```javascript
export default defineConfig({
  plugins: [react()],
  base: '/bhawanamamportfolio/', // ← Change 'bhawanamamportfolio' to your actual repo name
})
```

**Example:** If your repo is named `dr-bhawana-portfolio`, change to:
```javascript
base: '/dr-bhawana-portfolio/'
```

---

## 📦 Step 3: Create GitHub Repository

1. Go to [GitHub](https://github.com)
2. Click **"+"** (top right) → **"New repository"**
3. Repository name: `bhawanamamportfolio` (or your preferred name)
4. Keep it **Public** (required for GitHub Pages on free accounts)
5. **Don't** initialize with README (we already have one)
6. Click **"Create repository"**

---

## 💻 Step 4: Push Code to GitHub

Open terminal/command prompt in your project folder and run:

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit files
git commit -m "Initial commit - Dr. Bhawana Portfolio"

# Add your GitHub repository as remote
# Replace YOUR-USERNAME and YOUR-REPO-NAME
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Example:**
```bash
git remote add origin https://github.com/prach123/bhawanamamportfolio.git
```

---

## 🌐 Step 5: Deploy to GitHub Pages

### Option A: Automatic Deployment (Recommended)

Run this single command:

```bash
npm install
npm run deploy
```

This will:
- Install all dependencies
- Build the production version
- Create a `gh-pages` branch
- Deploy automatically!

### Option B: Manual Deployment

```bash
# Install dependencies
npm install

# Build the site
npm run build

# Install gh-pages if not already
npm install -g gh-pages

# Deploy
gh-pages -d dist
```

---

## ⚙️ Step 6: Enable GitHub Pages

1. Go to your GitHub repository
2. Click **"Settings"** (top menu)
3. Scroll down to **"Pages"** (left sidebar)
4. Under **"Source"**:
   - Branch: Select **`gh-pages`**
   - Folder: Select **`/ (root)`**
5. Click **"Save"**

**Wait 2-3 minutes** for deployment to complete.

---

## 🎉 Step 7: Access Your Live Site

Your portfolio will be live at:

```
https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/
```

**Example:**
```
https://prach123.github.io/bhawanamamportfolio/
```

---

## 🔄 Updating Your Portfolio

Whenever you make changes:

1. **Edit files** (update data, add photos, etc.)
2. **Test locally:**
   ```bash
   npm run dev
   ```
3. **Commit changes:**
   ```bash
   git add .
   git commit -m "Update portfolio content"
   git push
   ```
4. **Re-deploy:**
   ```bash
   npm run deploy
   ```

Your site will update in 2-3 minutes!

---

## 🐛 Common Issues & Solutions

### Issue: Blank page after deployment

**Solution:**
- Check `vite.config.js` - `base` path must match your repo name exactly
- Ensure `gh-pages` branch is selected in GitHub Pages settings
- Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)

### Issue: Images not loading

**Solution:**
- Verify images are in `public/images/` folder
- Check filenames match exactly: `dr-bhawana.jpg`, `phd-1.jpg`, etc.
- Re-run `npm run deploy`

### Issue: CSS/styling missing

**Solution:**
- Ensure `base` path in `vite.config.js` ends with `/`
- Re-build: `npm run build && npm run deploy`

### Issue: "gh-pages not found"

**Solution:**
```bash
npm install gh-pages --save-dev
npm run deploy
```

---

## 📊 Testing Before Final Submission

1. **Test locally:** `npm run dev`
2. **Test production build:** `npm run build && npm run preview`
3. **Check all chapters scroll smoothly**
4. **Verify all data is accurate**
5. **Test on mobile device** (responsive design)
6. **Share link with someone** to review

---

## 🎯 Competition Submission Checklist

Before submitting for competition:

- ✅ All photos uploaded and displaying correctly
- ✅ All data accurate (publications, patents, awards)
- ✅ No placeholder text or "Lorem Ipsum"
- ✅ All links working (ORCID, Google Scholar, Shodhgangotri)
- ✅ Smooth animations and scrolling
- ✅ Tested on multiple browsers
- ✅ Mobile responsive
- ✅ GitHub Pages live link working
- ✅ README.md updated with correct repository info

---

## 📞 Need Help?

If you encounter issues:

1. Check error messages in browser console (F12)
2. Review this guide step-by-step
3. Verify all file paths and names
4. Try clearing cache and rebuilding

---

## 🎓 Final Notes

- **Domain:** Your site will be at `username.github.io/reponame`
- **Updates:** Takes 2-3 minutes to reflect after deployment
- **Free Hosting:** GitHub Pages is completely free
- **Performance:** Site loads in < 2 seconds on average

**Good luck with your faculty competition! 🏆**
