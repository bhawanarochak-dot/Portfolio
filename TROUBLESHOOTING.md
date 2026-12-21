# 🔧 Troubleshooting Guide

Common issues and their solutions for Dr. Bhawana's Portfolio

---

## 🚨 Deployment Issues

### Issue: Blank White Page After Deployment

**Symptoms:**
- Site deploys successfully but shows blank page
- No errors in GitHub Actions

**Solutions:**

1. **Check base path in vite.config.js**
   ```javascript
   // Must match your repository name exactly
   base: '/bhawanamamportfolio/'  // ← Check this!
   ```

2. **Clear browser cache**
   - Windows: `Ctrl + Shift + R`
   - Mac: `Cmd + Shift + R`

3. **Wait 2-3 minutes** after deployment

4. **Check GitHub Pages settings:**
   - Go to: Settings → Pages
   - Source: `gh-pages` branch
   - Folder: `/ (root)`

---

### Issue: 404 Error on GitHub Pages

**Symptoms:**
- "404 - File not found" message

**Solutions:**

1. **Verify repository name matches base path:**
   ```javascript
   // If repo name is "dr-bhawana-portfolio"
   base: '/dr-bhawana-portfolio/'  // Must match!
   ```

2. **Check gh-pages branch exists:**
   ```bash
   git branch -a
   # Should show: remotes/origin/gh-pages
   ```

3. **Re-deploy:**
   ```bash
   npm run deploy
   ```

---

### Issue: CSS/Styling Missing

**Symptoms:**
- Content appears but no colors/styling
- Black text on white background

**Solutions:**

1. **Verify base path ends with `/`**
   ```javascript
   base: '/bhawanamamportfolio/'  // ← Must have trailing slash
   ```

2. **Rebuild and redeploy:**
   ```bash
   npm run build
   npm run deploy
   ```

3. **Clear cache and hard reload**

---

## 🖼️ Image Issues

### Issue: Images Not Showing

**Symptoms:**
- Placeholder graphics instead of photos
- Broken image icons

**Solutions:**

1. **Check image filenames (case-sensitive!):**
   ```
   ✅ dr-bhawana.jpg
   ❌ Dr-Bhawana.jpg
   ❌ dr_bhawana.JPG
   ❌ DR-BHAWANA.jpg
   ```

2. **Verify images are in correct folder:**
   ```
   public/images/dr-bhawana.jpg
   public/images/phd-1.jpg
   public/images/phd-2.jpg
   public/images/phd-3.jpg
   ```

3. **Check file formats:**
   - Supported: `.jpg`, `.jpeg`, `.png`, `.webp`
   - Not supported: `.gif`, `.bmp`, `.tiff`

4. **Re-deploy after adding images:**
   ```bash
   npm run deploy
   ```

---

### Issue: Images Too Large/Slow Loading

**Solutions:**

1. **Optimize images before upload:**
   - Main portrait: Max 500KB
   - Ph.D. photos: Max 400KB each

2. **Use online tools:**
   - TinyPNG.com
   - Squoosh.app
   - ImageOptim (Mac)

---

## 💻 Development Issues

### Issue: `npm install` Fails

**Symptoms:**
- Error messages during installation
- Missing dependencies

**Solutions:**

1. **Clear npm cache:**
   ```bash
   npm cache clean --force
   ```

2. **Delete node_modules and reinstall:**
   ```bash
   # Windows PowerShell
   Remove-Item -Recurse -Force node_modules
   Remove-Item package-lock.json
   npm install
   
   # Mac/Linux
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **Update Node.js:**
   - Minimum version: Node.js 16+
   - Check: `node --version`
   - Download: https://nodejs.org

---

### Issue: `npm run dev` Port Already in Use

**Symptoms:**
- Error: "Port 5173 is already in use"

**Solutions:**

1. **Kill existing process:**
   ```bash
   # Windows PowerShell
   Get-Process -Id (Get-NetTCPConnection -LocalPort 5173).OwningProcess | Stop-Process
   
   # Mac/Linux
   lsof -ti:5173 | xargs kill
   ```

2. **Use different port:**
   ```bash
   npm run dev -- --port 3000
   ```

---

### Issue: Changes Not Reflecting Locally

**Solutions:**

1. **Hard refresh browser:**
   - `Ctrl + Shift + R` (Windows)
   - `Cmd + Shift + R` (Mac)

2. **Stop and restart dev server:**
   ```bash
   # Press Ctrl+C to stop
   npm run dev
   ```

3. **Clear Vite cache:**
   ```bash
   # Windows PowerShell
   Remove-Item -Recurse -Force .vite
   
   # Mac/Linux
   rm -rf .vite
   ```

---

## 🎨 Styling Issues

### Issue: Tailwind Classes Not Working

**Solutions:**

1. **Verify files are in Tailwind config:**
   ```javascript
   // tailwind.config.js
   content: [
     "./index.html",
     "./src/**/*.{js,ts,jsx,tsx}",
   ]
   ```

2. **Restart dev server after Tailwind changes**

---

### Issue: Animations Not Smooth

**Solutions:**

1. **Check browser hardware acceleration:**
   - Chrome: Settings → System → Use hardware acceleration

2. **Reduce particle count** (if needed):
   ```javascript
   // src/components/ParticleBackground.jsx
   // Change from 100 to 50
   for (let i = 0; i < 50; i++) {
   ```

---

## 🔗 Git/GitHub Issues

### Issue: Git Push Rejected

**Symptoms:**
- "Failed to push some refs"
- "Updates were rejected"

**Solutions:**

1. **Pull latest changes first:**
   ```bash
   git pull origin main --rebase
   git push
   ```

2. **Force push (use carefully!):**
   ```bash
   git push -f origin main
   ```

---

### Issue: Can't Find gh-pages Branch

**Solutions:**

1. **Create manually if needed:**
   ```bash
   npm run deploy
   # This creates gh-pages branch automatically
   ```

2. **Check all branches:**
   ```bash
   git branch -a
   ```

---

## 📱 Mobile Issues

### Issue: Layout Broken on Mobile

**Solutions:**

1. **Test responsive design:**
   - Chrome DevTools (F12)
   - Device toolbar (Ctrl+Shift+M)

2. **Check viewport meta tag in index.html:**
   ```html
   <meta name="viewport" content="width=device-width, initial-scale=1.0" />
   ```

---

### Issue: Scroll Animations Laggy on Mobile

**Solutions:**

1. **Disable parallax effects on mobile:**
   - Already optimized in code
   - Scroll progress only shows on desktop

2. **Test on actual device**, not just emulator

---

## 🌐 Browser Compatibility

### Issue: Not Working in Safari

**Solutions:**

1. **Clear Safari cache:**
   - Safari → Preferences → Privacy → Manage Website Data → Remove All

2. **Enable JavaScript:**
   - Safari → Preferences → Security → Enable JavaScript

---

### Issue: Animations Glitchy in Firefox

**Solutions:**

1. **Check Firefox performance settings:**
   - about:config → layers.acceleration.force-enabled → true

2. **Update Firefox to latest version**

---

## 🐛 Data Issues

### Issue: Content Not Updating

**Solutions:**

1. **Check you're editing correct file:**
   ```
   src/data/portfolioData.js  ← Edit this!
   ```

2. **Verify JSON structure is valid:**
   - No missing commas
   - Properly closed brackets/braces

3. **Restart dev server after data changes**

---

## 🔍 Debugging Tips

### How to Check for Errors

1. **Open Browser Console:**
   - Press `F12`
   - Go to "Console" tab
   - Look for red error messages

2. **Check Network Tab:**
   - See which files are failing to load
   - Check 404 errors

3. **Inspect Element:**
   - Right-click → Inspect
   - Check if styles are applied

---

## 🆘 Emergency Reset

If nothing works, start fresh:

```bash
# 1. Backup your photos!
# Copy public/images/ folder somewhere safe

# 2. Delete everything except photos
Remove-Item -Recurse -Force node_modules, dist, .vite

# 3. Reinstall
npm install

# 4. Test
npm run dev

# 5. Redeploy
npm run deploy
```

---

## 📞 Still Stuck?

### Checklist Before Asking for Help

1. ✅ Read error message carefully
2. ✅ Checked Browser Console (F12)
3. ✅ Tried clearing cache
4. ✅ Restarted dev server
5. ✅ Verified file names and paths
6. ✅ Checked GitHub Pages settings

### Where to Get Help

1. **GitHub Issues:**
   - Check existing issues in repository
   - Create new issue with error details

2. **Include in Help Request:**
   - Error message (full text)
   - Browser and version
   - What you were trying to do
   - What you've already tried

---

## ✅ Prevention Tips

### Best Practices

1. **Always test locally before deploying:**
   ```bash
   npm run dev  # Test changes
   npm run build  # Test production build
   npm run preview  # Preview production
   npm run deploy  # Deploy
   ```

2. **Commit often:**
   ```bash
   git add .
   git commit -m "Descriptive message"
   git push
   ```

3. **Keep backups of photos** before making changes

4. **Document your changes** in commit messages

---

## 🎓 Quick Reference

### Common Commands

```bash
# Development
npm install          # Install dependencies
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build

# Deployment
npm run deploy       # Deploy to GitHub Pages

# Git
git add .            # Stage changes
git commit -m "msg"  # Commit changes
git push             # Push to GitHub

# Troubleshooting
npm cache clean --force           # Clear npm cache
Remove-Item -Recurse node_modules # Delete node_modules
```

---

**Most issues are solved by:**
1. ✅ Clearing cache
2. ✅ Checking file paths
3. ✅ Verifying base path in vite.config.js
4. ✅ Restarting dev server
5. ✅ Re-deploying

**Good luck! 🚀**
