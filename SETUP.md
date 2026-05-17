# Setup Instructions

## 🚀 Quick Setup Guide

### Method 1: Direct Browser Launch (Easiest)
1. Navigate to the project folder
2. Double-click `index.html`
3. The application opens in your default browser

### Method 2: Local Server (Recommended for development)
1. Open terminal/command prompt
2. Navigate to project directory
3. Run one of the following commands:

**Using Python (if installed):**
```bash
python -m http.server 8080
```
or
```bash
python3 -m http.server 8080
```

**Using Node.js (if installed):**
```bash
npx serve . -p 8080
```

**Using PHP (if installed):**
```bash
php -S localhost:8080
```

4. Open browser and go to `http://localhost:8080`

### Method 3: Live Server Extension (VS Code)
1. Open project in VS Code
2. Install "Live Server" extension
3. Right-click `index.html`
4. Select "Open with Live Server"

## 📋 System Requirements

### Minimum Requirements
- **Browser**: Chrome 80+, Firefox 75+, Safari 13+, Edge 80+
- **RAM**: 2GB (4GB recommended for large triangles)
- **Storage**: 10MB free space
- **JavaScript**: Enabled
- **Local Storage**: Enabled

### Recommended Setup
- **Browser**: Latest Chrome/Firefox
- **RAM**: 4GB+
- **Screen Resolution**: 1920x1080 or higher
- **Internet Connection**: For CDN resources (Bootstrap)

## 🔧 Installation Steps

### Step 1: Download Files
Ensure you have all project files:
```
pascal-triangle-statistics/
├── index.html          # Main application
├── styles.css          # Custom styling
├── script.js           # Application logic
├── README.md           # Documentation
├── SETUP.md           # This file
└── package.json       # Project metadata
```

### Step 2: Verify Files
Check that all files are present and not corrupted:
- `index.html` should be ~15KB
- `styles.css` should be ~8KB
- `script.js` should be ~20KB

### Step 3: Choose Launch Method
Select one of the methods from the Quick Setup Guide above

### Step 4: Test Application
1. Launch the application
2. Try generating a triangle with N=10
3. Test binomial calculation with n=5, r=2
4. Verify customization features work

## 🌐 Network Requirements

### Online Dependencies
The application uses CDN resources:
- Bootstrap 5 CSS: `https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css`
- Bootstrap JS: `https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js`
- Bootstrap Icons: `https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css`

### Offline Setup (Optional)
For completely offline operation:
1. Download the CDN files locally
2. Update `index.html` to use local paths
3. Place files in appropriate folders

## 📱 Mobile Setup

### Mobile Browsers
- iOS Safari 13+
- Chrome Mobile 80+
- Samsung Internet 12+

### Mobile Considerations
- Smaller triangles recommended (N ≤ 50)
- Touch gestures supported
- Responsive design automatically adjusts

## 🖥️ Desktop Application (Optional)

### Using Electron
1. Install Node.js
2. Install Electron: `npm install -g electron`
3. Create `main.js` file
4. Run: `electron .`

### Using Python Webview
1. Install Python
2. Install webview: `pip install pywebview`
3. Create simple wrapper script

## 🚀 Deployment Options

### Static Hosting
Deploy to any static hosting service:
- GitHub Pages
- Netlify
- Vercel
- Firebase Hosting
- Any web server

### Server Requirements
- Static file serving capability
- No server-side processing required
- HTTPS recommended (but not required)

## 🔍 Troubleshooting

### Common Issues

**"File not found" error**
- Verify all files are in the same directory
- Check file names match exactly
- Ensure no typos in file paths

**"Application not loading"**
- Check browser console for errors
- Verify JavaScript is enabled
- Try a different browser

**"CDN resources not loading"**
- Check internet connection
- Verify firewall settings
- Consider offline setup option

**"Large triangles slow"**
- Reduce N value
- Close other browser tabs
- Update browser version

**"Customization not saving"**
- Check Local Storage permissions
- Verify browser isn't in private mode
- Clear browser cache

### Browser-Specific Issues

**Chrome**
- Enable JavaScript
- Check security settings
- Clear cache if needed

**Firefox**
- Enable Local Storage
- Check content blocking settings
- Update to latest version

**Safari**
- Enable JavaScript
- Check private browsing mode
- Allow Local Storage

**Edge**
- Enable JavaScript
- Check security settings
- Update to latest version

## 📞 Getting Help

### Self-Service
1. Check README.md for detailed information
2. Review test cases in documentation
3. Try different browsers
4. Test with smaller values first

### Support Information
- Check browser compatibility
- Verify system requirements
- Test with provided examples
- Report specific error messages

## 🎯 Quick Test Checklist

After setup, verify these features work:
- [ ] Triangle generation (N=10)
- [ ] Binomial calculation (n=5, r=2)
- [ ] Color customization
- [ ] Font customization
- [ ] Zoom controls
- [ ] History tracking
- [ ] Settings persistence
- [ ] Responsive design

## 🔄 Updates and Maintenance

### Keeping Updated
- No updates required for static files
- Browser updates recommended
- Check for new versions periodically

### Backup
- Save custom settings screenshots
- Export important calculations
- Keep original files safe

---

**Setup Complete!** Your Pascal's Triangle Visualizer is ready to use.
