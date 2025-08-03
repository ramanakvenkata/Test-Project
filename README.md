# BMI Calculator 🏥

A modern, responsive Body Mass Index (BMI) calculator web application that helps users calculate their BMI and provides personalized health recommendations.

![BMI Calculator Screenshot](https://via.placeholder.com/800x400/667eea/ffffff?text=BMI+Calculator+Screenshot)

## ✨ Features

- **Modern UI/UX**: Clean, intuitive design with smooth animations
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Dual Unit Support**: Toggle between Metric (kg/cm) and Imperial (lbs/ft) units
- **Real-time Validation**: Input validation with visual feedback
- **BMI Categories**: Clear categorization (Underweight, Normal, Overweight, Obese)
- **Health Recommendations**: Personalized health tips based on BMI category
- **Age & Gender Consideration**: Optional fields for more detailed recommendations
- **Accessibility**: Keyboard navigation and screen reader friendly
- **No Dependencies**: Pure HTML, CSS, and JavaScript - no frameworks required

## 🚀 Quick Start

### Option 1: Direct File Access
1. Clone or download this repository
2. Open `index.html` in your web browser
3. Start calculating your BMI!

### Option 2: Local Server (Recommended)
```bash
# Clone the repository
git clone https://github.com/your-username/bmi-calculator.git
cd bmi-calculator

# Install dependencies (optional, for development server)
npm install

# Start the development server
npm start
```

The application will open in your browser at `http://localhost:3000`

## 📖 How to Use

1. **Choose Your Units**: Toggle between Metric and Imperial units using the buttons at the top
2. **Enter Your Information**:
   - Height (required): Enter in cm or feet
   - Weight (required): Enter in kg or lbs
   - Age (optional): For more tailored recommendations
   - Gender (optional): For additional context

3. **Calculate**: Click the "Calculate BMI" button
4. **View Results**: Your BMI score, category, and health recommendations will appear
5. **Learn More**: Check the BMI categories chart and educational information

## 🔢 BMI Categories

| Category | BMI Range | Color Code |
|----------|-----------|------------|
| Underweight | < 18.5 | Blue |
| Normal Weight | 18.5 - 24.9 | Green |
| Overweight | 25.0 - 29.9 | Orange |
| Obese | ≥ 30.0 | Red |

## 🛠️ Technical Details

### Technologies Used
- **HTML5**: Semantic markup and modern form elements
- **CSS3**: Grid layout, Flexbox, CSS animations, and custom properties
- **JavaScript (ES6+)**: Classes, arrow functions, and modern APIs
- **Font Awesome**: Icons for enhanced visual appeal
- **Google Fonts**: Inter font family for better typography

### Browser Compatibility
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

### Performance Features
- Lightweight (< 50KB total)
- No external JavaScript dependencies
- Optimized CSS with minimal reflow
- Smooth animations using CSS transforms
- Lazy loading of non-critical resources

## 📱 Responsive Design

The application is fully responsive and optimized for:
- **Desktop**: Full-featured layout with side-by-side sections
- **Tablet**: Stacked layout with optimized spacing
- **Mobile**: Single-column layout with touch-friendly interactions

## ⚡ Features in Detail

### Unit Conversion
- Seamless switching between metric and imperial units
- Automatic conversion of existing values when switching units
- Proper validation for each unit system

### Input Validation
- Real-time validation with visual feedback
- Reasonable limits for height and weight values
- Error messages for invalid inputs
- Prevents form submission with invalid data

### Health Recommendations
Personalized recommendations based on BMI category:
- **Underweight**: Focus on healthy weight gain
- **Normal Weight**: Maintenance strategies
- **Overweight**: Gradual weight loss approach
- **Obese**: Comprehensive health plan guidance

### Accessibility Features
- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- High contrast color scheme
- Screen reader friendly

## 🔧 Development

### Project Structure
```
bmi-calculator/
├── index.html          # Main HTML file
├── styles.css          # All CSS styles
├── script.js           # JavaScript functionality
├── package.json        # Project metadata and scripts
├── README.md          # Documentation
└── .gitignore         # Git ignore rules
```

### Development Scripts
```bash
npm run dev     # Start development server with live reload
npm start       # Start production server
npm run serve   # Start server on port 8080
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

### Development Guidelines
1. Follow the existing code style
2. Add comments for complex functionality
3. Test on multiple browsers and devices
4. Update documentation as needed

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## ⚠️ Disclaimer

This BMI calculator is for informational purposes only and should not replace professional medical advice. BMI is a screening tool but does not diagnose health conditions. Please consult with a healthcare provider for comprehensive health assessments.

## 🙏 Acknowledgments

- World Health Organization (WHO) for BMI classification guidelines
- Font Awesome for the icon library
- Google Fonts for the Inter font family
- The open-source community for inspiration and best practices

---

Made with ❤️ for better health awareness