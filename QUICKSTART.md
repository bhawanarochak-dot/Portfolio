# ⚡ Quick Start Guide - 5 Minutes to Live!

## 🎯 Goal
Get Dr. Bhawana's portfolio live on GitHub Pages in 5 minutes!

---

## 📋 Before You Start

**Have these ready:**
- GitHub account
- Dr. Bhawana's photos (4 images total)
- 10 minutes of your time

---

## 🚀 5-Minute Setup

### **Minute 1-2: Install & Setup**

```bash
# Install dependencies
npm install
```

### **Minute 2-3: Add Photos**

Copy these 4 photos to `public/images/` folder:
- `dr-bhawana.jpg` (main portrait)
- `phd-1.jpg`, `phd-2.jpg`, `phd-3.jpg` (Ph.D. photos)

### **Minute 3-4: Test Locally**

```bash
# Run local preview
npm run dev
```

Open browser: `http://localhost:5173`

**Check:**
- ✅ Photos showing correctly
- ✅ All data looks good
- ✅ Smooth scrolling works

Press `Ctrl+C` to stop the server.

### **Minute 4-5: Deploy to GitHub**

```bash
# Create GitHub repo (do this once on GitHub.com)
# Then run:

git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR-USERNAME/bhawanamamportfolio.git
git push -u origin main

# Deploy to GitHub Pages
npm run deploy
```

---

## 🌐 Enable GitHub Pages

1. Go to your repo on GitHub
2. **Settings** → **Pages**
3. Source: **gh-pages** branch
4. Click **Save**

**Wait 2-3 minutes**

---

## ✅ You're Live!

Your portfolio is now at:
```
https://YOUR-USERNAME.github.io/bhawanamamportfolio/
```

---

## 🔄 Need to Update?

```bash
# 1. Make your changes
# 2. Test locally
npm run dev

# 3. Deploy
git add .
git commit -m "Update content"
git push
npm run deploy
```

Done! Updates live in 2-3 minutes.

---

## 🆘 Something Wrong?

**Photos not showing?**
→ Check filenames match exactly: `dr-bhawana.jpg` (not `Dr-Bhawana.jpg` or `dr_bhawana.jpg`)

**Blank page?**
→ Check `vite.config.js` - `base` must match your repo name

**CSS missing?**
→ Clear browser cache: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)

---

## 📚 More Details?

See `DEPLOYMENT.md` for complete step-by-step guide.

---

**That's it! You're ready to impress the judges! 🏆**
