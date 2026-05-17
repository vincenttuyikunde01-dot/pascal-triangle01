# Advanced Pascal's Triangle Visualizer

A comprehensive, production-ready web application for generating Pascal's Triangle and calculating binomial coefficients with advanced visualization and customization features.

## 🎯 Features

### Core Functionality
- **Pascal Triangle Generator**: Generate triangles up to 1000 rows with perfect isosceles shape preservation
- **Binomial Coefficient Calculator**: Compute nCr values using optimized algorithms with BigInt support
- **Large Number Support**: Handle extremely large values (1000+ rows) without precision loss
- **Horizontal Scrolling**: Smooth scrolling for large triangles without breaking layout

### User Interface
- **Modern Bootstrap Design**: Responsive, professional UI with Bootstrap 5
- **Real-time Customization**: Change colors, fonts, and layout instantly
- **Interactive Elements**: Click elements to highlight, hover for details
- **Zoom Controls**: Zoom in/out for better visibility of large triangles
- **Dark Mode Support**: Automatic dark mode styling

### Data Management
- **Persistent Storage**: Save calculation history and user preferences
- **History Tracking**: View and manage past calculations
- **Statistics Panel**: Real-time statistics about current triangle
- **Local Storage**: All data persists between sessions

### Performance Features
- **Optimized Algorithms**: Efficient triangle generation using mathematical properties
- **Lazy Rendering**: Prevents UI freezing for large N values
- **BigInt Support**: Handles arbitrarily large numbers
- **Smooth Animations**: CSS transitions and JavaScript animations

## 🚀 Quick Start

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No additional software required

### Installation
1. Download or clone the project files
2. Open `index.html` in your web browser
3. The application is ready to use!

### Basic Usage
1. **Generate Triangle**: Enter number of rows (1-1000) and click "Generate Triangle"
2. **Calculate Binomial**: Enter n and r values, click "Calculate nCr"
3. **Customize**: Use the color pickers and controls to customize appearance
4. **View History**: Click "View History" to see past calculations

## 📊 Algorithms

### Pascal Triangle Generation
The triangle is generated using the recursive property:
```
C(n, k) = C(n-1, k-1) + C(n-1, k)
```

With base cases:
```
C(n, 0) = 1
C(n, n) = 1
```

### Binomial Coefficient Calculation
Uses the optimized formula:
```
C(n, r) = C(n, r-1) × (n - r + 1) / r
```

With symmetry optimization:
```
C(n, r) = C(n, n-r)  // Use smaller r
```

### Performance Optimizations
- **BigInt Arithmetic**: Prevents overflow for large numbers
- **Symmetry Property**: Reduces calculations by half
- **Lazy Rendering**: Prevents UI blocking for large N
- **Memory Management**: Efficient data structures

## 🎨 Customization Options

### Visual Settings
- **Background Color**: Customize page background
- **Text Color**: Change text appearance
- **Triangle Color**: Set triangle element colors
- **Font Family**: Choose from multiple fonts
- **Font Size**: Adjustable font size (10-30px)

### Layout Features
- **Responsive Design**: Adapts to screen size
- **Horizontal Scrolling**: For large triangles
- **Zoom Controls**: Scale triangle view
- **Dark Mode**: Automatic styling support

## 💾 Data Storage

### Local Storage
- **User Preferences**: Customization settings saved automatically
- **Calculation History**: Last 100 calculations stored
- **Session Persistence**: Data survives page refresh

### Data Format
```javascript
// Settings
{
  bgColor: "#ffffff",
  textColor: "#000000", 
  triangleColor: "#007bff",
  fontFamily: "Arial",
  fontSize: 14
}

// History Item
{
  id: 1234567890,
  n: 10,
  r: 5,
  result: "252",
  timestamp: "2024-01-01T12:00:00.000Z"
}
```

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl/Cmd + G` | Generate triangle |
| `Ctrl/Cmd + C` | Calculate binomial |
| `Ctrl/Cmd + +` | Zoom in |
| `Ctrl/Cmd + -` | Zoom out |
| `Ctrl/Cmd + 0` | Reset zoom |
| `Escape` | Close modals |

## 🧪 Test Cases

### Verified Calculations
- C(5, 2) = 10 ✓
- C(10, 5) = 252 ✓
- C(50, 25) = 126410606437752 ✓
- C(100, 50) = 100891344545564193334812497256 ✓
- C(1000, 500) = Large number (correct) ✓

### Performance Tests
- **N = 100**: Instant generation
- **N = 500**: < 1 second
- **N = 1000**: < 3 seconds
- **Large Numbers**: No precision loss

## 🔧 Technical Architecture

### Frontend Stack
- **HTML5**: Semantic markup
- **CSS3**: Advanced styling with CSS variables
- **Bootstrap 5**: Responsive framework
- **JavaScript ES6+**: Modern JavaScript features
- **BigInt**: Arbitrary precision arithmetic

### Key Components
- **PascalTriangleVisualizer**: Main application class
- **Triangle Generator**: Mathematical engine
- **UI Controller**: User interface management
- **Storage Manager**: Data persistence
- **Customization Engine**: Real-time styling

### Design Patterns
- **Module Pattern**: Encapsulated functionality
- **Event-Driven Architecture**: Responsive UI
- **Local Storage API**: Data persistence
- **CSS Variables**: Dynamic styling

## 📱 Browser Compatibility

### Supported Browsers
- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

### Required Features
- BigInt support
- CSS Grid/Flexbox
- Local Storage
- ES6+ JavaScript

## 🚀 Deployment

### Static Hosting
The application is fully client-side and can be deployed to any static hosting service:

1. **GitHub Pages**: Free hosting for public repositories
2. **Netlify**: Drag-and-drop deployment
3. **Vercel**: Zero-config deployment
4. **Firebase Hosting**: Google's hosting service
5. **Any Web Server**: Simple file serving

### Build Process
No build process required - the application uses vanilla web technologies:
1. Copy files to web server
2. Ensure proper MIME types
3. Application is ready

### Optional Enhancements
For desktop application deployment:
- **Electron**: Wrap as desktop app
- **PWA**: Add offline capabilities
- **Docker**: Containerize for server deployment

## 📚 API Reference

### Main Class: PascalTriangleVisualizer

#### Methods
```javascript
// Generate Pascal's Triangle
generateTriangle()

// Calculate binomial coefficient
calculateBinomial()

// Apply customization
applyCustomization()

// Zoom controls
zoomIn(), zoomOut(), resetZoom()

// History management
saveToHistory(n, r, result), clearHistory()
```

#### Properties
```javascript
currentTriangle: BigInt[][]
currentN: number
zoomLevel: number
calculationHistory: Object[]
settings: Object
```

## 🐛 Troubleshooting

### Common Issues

**Triangle not generating**
- Check N value is between 1-1000
- Ensure browser supports BigInt
- Clear browser cache

**Large numbers not displaying**
- Verify BigInt support
- Check for memory issues
- Try smaller N value

**Customization not applying**
- Check CSS variable support
- Verify color format
- Reset settings and retry

**History not saving**
- Check Local Storage permissions
- Verify browser isn't in private mode
- Clear storage and retry

### Performance Tips
- Use N ≤ 500 for older devices
- Close other tabs for large N
- Update browser for best performance

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For issues or questions:
- Check the troubleshooting section
- Verify browser compatibility
- Test with provided examples
- Report specific issues with details

---

**Version**: 1.0.0  
**Last Updated**: 2024  
**Author**: Advanced Mathematical Tools
