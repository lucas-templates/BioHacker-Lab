# BioHacker Lab - Single Page Landing

A modern, interactive single-page landing website for BioHacker Lab, showcasing laboratory equipment configurator and experiment tutorials. This project demonstrates a clean, responsive design with interactive features for DIY biohacking and citizen science enthusiasts.

## 📋 Project Overview

BioHacker Lab is a single-page landing website designed to democratize scientific discovery. The site features an interactive lab equipment configurator that allows users to select and customize laboratory equipment, view experiment tutorials, and explore various biohacking tools. The design emphasizes a scientific aesthetic with modern UI/UX principles, smooth animations, and a fully responsive layout.

## ✨ Features

- **Interactive Equipment Configurator**: Select from various lab equipment items (CRISPR kits, PCR machines, microscopes, etc.) with real-time configuration options
- **Dynamic Cost Calculator**: Automatically calculates total cost based on selected equipment and configuration options
- **Experiment Tutorials Section**: Browse through categorized tutorials with difficulty levels and duration information
- **Responsive Design**: Fully responsive layout that works seamlessly on desktop, tablet, and mobile devices
- **Smooth Animations**: CSS animations including floating DNA helix and hover effects
- **Modern UI/UX**: Clean, scientific-themed design with gradient backgrounds and intuitive navigation
- **Sticky Navigation**: Fixed header with smooth scrolling navigation
- **Interactive Cards**: Hover effects and visual feedback on interactive elements
- **SVG Graphics**: Custom SVG icons and animations for DNA helix and laboratory equipment

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: 
  - CSS Custom Properties (Variables)
  - Flexbox and Grid layouts
  - CSS Animations and Transitions
  - Responsive media queries
- **JavaScript (Vanilla JS)**: 
  - DOM manipulation
  - Event handling
  - Dynamic content rendering
  - State management
- **Bootstrap 5.3.0**: 
  - Responsive grid system
  - UI components (navbar, buttons, cards)
  - Utility classes
- **Bootstrap Icons 1.11.0**: Icon library for UI elements
- **SVG**: Scalable vector graphics for logos and animations

## 📁 Project Structure

```
BioHacker Lab/
│
├── index.html          # Main HTML file with all page sections
├── styles.css          # All CSS styles, animations, and responsive design
├── script.js           # JavaScript for interactivity and dynamic content
├── favicon.svg         # Site favicon
└── README.md           # Project documentation
```

### File Descriptions

- **index.html**: Contains the complete page structure including:
  - Top bar with announcement
  - Navigation header
  - Hero section with statistics
  - Equipment configurator section
  - Tutorials section
  - Footer with copyright

- **styles.css**: Comprehensive styling including:
  - CSS variables for color scheme
  - Component-specific styles
  - Animations and transitions
  - Responsive breakpoints
  - Footer link highlighting

- **script.js**: JavaScript functionality for:
  - Equipment data management
  - Tutorial data rendering
  - Interactive configurator logic
  - Cost calculation
  - Event handling and smooth scrolling

## 🚀 Setup Instructions

### Prerequisites

No special prerequisites required. This is a static website that runs entirely in the browser.

### Installation

1. **Clone or download** the project files to your local machine

2. **Open the project folder** in your file explorer

3. **Launch the website** using one of the following methods:
   
   **Option A: Direct File Opening**
   - Simply double-click `index.html` to open it in your default browser
   
   **Option B: Local Server (Recommended)**
   - For better development experience, use a local server:
   
   **Using Python:**
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2
   python -m SimpleHTTPServer 8000
   ```
   
   **Using Node.js (http-server):**
   ```bash
   npx http-server
   ```
   
   **Using VS Code Live Server:**
   - Install the "Live Server" extension
   - Right-click on `index.html` and select "Open with Live Server"

4. **Access the website**:
   - If opened directly: File path will be in the address bar
   - If using a server: Navigate to `http://localhost:8000` (or the port shown)

### Development

- Edit `index.html` for structure changes
- Modify `styles.css` for styling updates
- Update `script.js` for functionality changes
- No build process or compilation required
- Changes are visible immediately after refreshing the browser

## 🎯 Intended Use

This project is designed for:

- **Demo Purposes**: Showcase a modern single-page landing website design
- **Instructional Use**: Learn web development with HTML, CSS, and JavaScript
- **Personal Projects**: Use as a template or starting point for similar projects
- **Portfolio Display**: Demonstrate front-end development skills

### Usage Guidelines

- Suitable for learning and educational purposes
- Can be customized for personal projects
- Ideal for understanding modern web development practices
- Great reference for responsive design implementation

## 📄 License

**License for RiverTheme**

RiverTheme makes this project available for demo, instructional, and personal use. You can ask for or buy a license from [RiverTheme.com](https://RiverTheme.com) if you want a pro website, sophisticated features, or expert setup and assistance. A Pro license is needed for production deployments, customizations, and commercial use.

**Developed by [RiverTheme](https://rivertheme.com/)**