# CS Engineer Portfolio Website

A modern, responsive portfolio website built with vanilla HTML, CSS, and JavaScript. Features a sleek, minimal design with smooth animations and a futuristic UI perfect for showcasing computer science engineering projects and skills.

## 🚀 Features

- **Modern Design**: Sleek, minimal, and futuristic UI with smooth animations
- **Fully Responsive**: Optimized for all devices (mobile, tablet, desktop)
- **Interactive Elements**: Hover effects, smooth scrolling, and micro-interactions
- **Performance Optimized**: Fast loading times and 60fps animations
- **Accessibility Compliant**: WCAG 2.1 AA standards with keyboard navigation
- **GitHub Pages Ready**: Easy deployment with automated workflows

## 📋 Sections

- **Hero Section**: Name, title, and professional introduction with animated typewriter effect
- **About Section**: Education, technical skills, and interests with interactive elements
- **Projects Section**: Horizontal project showcase with responsive hover details
- **Experience Section**: Professional timeline with detailed work history
- **Contact Section**: Social media links and contact information

## 🛠️ Technologies Used

- **HTML5**: Semantic structure with proper accessibility
- **CSS3**: Modern CSS with Grid, Flexbox, and Custom Properties
- **JavaScript (ES6+)**: Vanilla JavaScript with modern features
- **Google Fonts**: Inter and JetBrains Mono for typography
- **GitHub Pages**: Static site hosting and deployment

## 🚀 Quick Start

### Prerequisites

- Modern web browser
- Text editor (VS Code recommended)
- Git for version control

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/portfolio-website.git
   cd portfolio-website
   ```

2. **Customize your content**
   - Edit `data/portfolio-data.json` with your personal information
   - Replace placeholder images in `assets/images/`
   - Update social media links and contact information

3. **Serve locally**
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   
   # Using PHP
   php -S localhost:8000
   ```

4. **Open in browser**
   Navigate to `http://localhost:8000`

## 📝 Customization

### Personal Information

Edit `data/portfolio-data.json` to update:

```json
{
  "personal": {
    "name": "Your Name",
    "title": "Your Title",
    "bio": "Your bio",
    "email": "your.email@example.com",
    "social": {
      "github": "yourusername",
      "linkedin": "yourusername"
    }
  }
}
```

### Projects

Project card content lives in `data/portfolio-data.json`; detailed source notes for Ivo and UniDash are kept in `data/projects/`.

Add your projects to the `projects` array:

```json
{
  "id": 1,
  "title": "Project Name",
  "description": "Brief description",
  "image": "assets/images/projects/project.jpg",
  "technologies": ["React", "Node.js"],
  "category": "web",
  "demoUrl": "https://demo.com",
  "sourceUrl": "https://github.com/user/repo"
}
```

### Styling

Customize colors and fonts in `css/main.css`:

```css
:root {
  --bg-primary: #1a1a2e;
  --accent-primary: #00d4ff;
  --text-primary: #ffffff;
  /* Add your custom colors */
}
```

### Images

Replace placeholder images:
- `assets/images/avatar.jpg` - Your professional headshot (400x400px)
- `assets/images/projects/` - Project screenshots (600x400px)
- `assets/icons/favicon.ico` - Your custom favicon

## 🚀 Deployment

### GitHub Pages

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Enable GitHub Pages**
   - Go to repository Settings
   - Scroll to Pages section
   - Select "Deploy from a branch"
   - Choose "main" branch and "/ (root)" folder
   - Click Save

3. **Access your site**
   Your site will be available at: `https://yourusername.github.io/repository-name`

### Custom Domain (Optional)

1. Add a `CNAME` file with your domain:
   ```
   yourdomain.com
   ```

2. Configure DNS settings with your domain provider

## 📊 Performance

The website is optimized for performance:

- **Lighthouse Scores**: 90+ for Performance, Accessibility, Best Practices, SEO
- **Page Load Time**: <3 seconds on mobile
- **Animation Performance**: 60fps with GPU acceleration
- **Image Optimization**: Lazy loading and compressed assets

## 🎨 Browser Support

- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 767px
- **Tablet**: 768px - 1023px
- **Desktop**: 1024px - 1439px
- **Large Desktop**: 1440px+

## 🔧 Development

### File Structure

```
portfolio-website/
├── index.html              # Main HTML file
├── css/
│   ├── main.css           # Core styles and variables
│   ├── components.css     # Component styles
│   └── animations.css     # Animation definitions
├── js/
│   ├── main.js           # Main application logic
│   ├── animations.js     # Animation controllers
│   └── utils.js          # Utility functions
├── assets/
│   ├── images/           # Images and photos
│   └── icons/            # Icons and favicon
├── data/
│   ├── portfolio-data.json # Content data
│   └── projects/           # Detailed Ivo and UniDash notes
└── README.md
```

### Adding New Sections

1. Add HTML structure to `index.html`
2. Add styles to `css/components.css`
3. Add data to `data/portfolio-data.json`
4. Update JavaScript in `js/main.js`

### Performance Testing

```bash
# Run Lighthouse audit
npx lighthouse http://localhost:8000 --view

# Test on different devices
npx lighthouse http://localhost:8000 --preset=desktop
npx lighthouse http://localhost:8000 --preset=mobile
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Inter Font](https://fonts.google.com/specimen/Inter) by Rasmus Andersson
- [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) by JetBrains
- [Feather Icons](https://feathericons.com/) for SVG icons
- Inspiration from modern portfolio designs

## 📞 Support

If you have any questions or need help customizing the portfolio:

- Create an [Issue](https://github.com/yourusername/portfolio-website/issues)
- Email: your.email@example.com
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourusername)

---

**Built with ❤️ for the developer community**