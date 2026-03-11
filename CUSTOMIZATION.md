# 🎨 Portfolio Customization Guide

Complete guide to personalize your portfolio website.

---

## 📋 Table of Contents

1. [Text Content](#text-content)
2. [Colors & Styling](#colors--styling)
3. [Projects](#projects)
4. [Skills](#skills)
5. [Images & Media](#images--media)
6. [Advanced Customization](#advanced-customization)

---

## 📝 Text Content

### Hero Section

**Location**: `index.html`, lines 35-51

**What to Change**:
```html
<!-- BEFORE -->
<h1 class="hero-title">Raj Kumar D</h1>
<p class="hero-subtitle">AI Engineer | Embedded Systems | Robotics | Intelligent Platforms</p>

<!-- AFTER - Your Info -->
<h1 class="hero-title">Your Name</h1>
<p class="hero-subtitle">Your Title | Your Specialty | Your Focus</p>
```

**Tips**:
- Keep title under 50 characters for mobile
- Use pipes (|) to separate multiple titles
- Make subtitle compelling and descriptive

### About Section

**Location**: `index.html`, lines 76-91

Replace the paragraphs with your own story. Example template:

```html
<p>
    [Your field] student passionate about [Your interests]. 
    [Brief background about yourself and experience building projects and platforms].
</p>
<p>
    My journey includes [key accomplishments and projects]. 
    I'm driven by [what motivates you], constantly exploring how [your passion/goal].
</p>
```

### Update Statistics

**Location**: `index.html`, lines 92-104

Change these numbers to match your stats:
```html
<div class="stat-card">
    <h3>5+</h3>  <!-- Change this -->
    <p>Projects Completed</p>  <!-- Or this -->
</div>
```

### Navigation Links

**Location**: `index.html`, lines 27-36

The navigation is automatically generated from section IDs. Make sure section names match:

```html
<li><a href="#hero" class="nav-link">Home</a></li>
<li><a href="#about" class="nav-link">About</a></li>
<!-- Corresponds to: <section id="hero"> and <section id="about"> -->
```

---

## 🎨 Colors & Styling

### Method 1: Quick Color Changes (Recommended)

**Location**: `style.css`, lines 8-22

```css
:root {
    /* Change these main colors */
    --primary-color: #6366f1;        /* Main brand color */
    --primary-dark: #4f46e5;         /* Darker for hover states */
    --primary-light: #818cf8;        /* Lighter for text/accents */
    --secondary-color: #ec4899;      /* Second accent color */
    --accent-color: #06b6d4;         /* Cyan/turquoise accent */
}
```

### Color Theme Examples

**Professional Blue Theme** (Current - Recommended for Tech)
```css
--primary-color: #0066cc;        /* Deep blue */
--primary-light: #3385ff;        /* Light blue */
--accent-color: #00d4ff;         /* Cyan */
```

**Purple Theme** (Great for AI/ML)
```css
--primary-color: #7c3aed;        /* Purple */
--primary-light: #a78bfa;        /* Light purple */
--accent-color: #ec4899;         /* Pink */
```

**Green Theme** (Fresh and Modern)
```css
--primary-color: #059669;        /* Emerald */
--primary-light: #10b981;        /* Light emerald */
--accent-color: #14b8a6;         /* Teal */
```

**Orange Theme** (Energetic and Bold)
```css
--primary-color: #ea580c;        /* Orange */
--primary-light: #ff8c42;        /* Light orange */
--accent-color: #ff6b35;         /* Red-orange */
```

### Using Color Tools

1. **Coolors.co** - Generate color palettes
2. **Adobe Color** - Create harmonious color schemes
3. **Tailwind Color Picker** - Pre-made professional colors
4. **Gradient Generator** - Create beautiful gradients

### How Colors Are Used

```css
/* Buttons */
.btn-primary {
    background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%);
}

/* Text highlighting in titles */
.section-title {
    background: linear-gradient(135deg, var(--primary-light) 0%, var(--accent-color) 100%);
}

/* Glass effect borders */
.glass {
    border: 1px solid var(--glass-border);
}
```

### Method 2: Change Specific Elements

To change only the button color:
```css
.btn-primary {
    background: linear-gradient(135deg, #ff6b6b 0%, #ff4757 100%);
}
```

To change text color:
```css
.text-light {
    color: #your-color;
}
```

### Method 3: Add Custom Classes

```css
/* Add to style.css */
.my-custom-color {
    color: #your-color;
    background: linear-gradient(135deg, #color1 0%, #color2 100%);
}
```

Then use in HTML:
```html
<p class="my-custom-color">Your styled text</p>
```

---

## 📊 Projects

### Adding a New Project

**Location**: `index.html`, starting at line 150

1. **Copy entire project card**:
```html
<div class="project-card glass">
    <div class="project-header">
        <i class="icon ion-[icon-name]"></i>
    </div>
    <h3 class="project-title">[Project Title]</h3>
    <p class="project-description">[Description]</p>
    <div class="project-tech">
        <span class="tech-tag">Tech1</span>
        <span class="tech-tag">Tech2</span>
    </div>
    <a href="#" class="project-link">View Project →</a>
</div>
```

2. **Customize each part**:

**Icons**: Replace `ion-[icon-name]` with Ionicon names:
- `ion-university` - Education
- `ion-medkit` - Medical/Health
- `ion-load-a` - Mechanics/Physics
- `ion-alert-circled` - Security
- `ion-calculator` - Math/Calculation
- `ion-code` - Code/Programming
- `ion-network` - Network/IoT
- `ion-robot` - Robotics

[Full Ionicon list](https://ionicframework.com/ionicons)

**Example - Your Project**:
```html
<div class="project-card glass">
    <div class="project-header">
        <i class="icon ion-code"></i>
    </div>
    <h3 class="project-title">Mobile Banking App</h3>
    <p class="project-description">
        A secure mobile banking application with real-time 
        transaction tracking and biometric authentication.
    </p>
    <div class="project-tech">
        <span class="tech-tag">React Native</span>
        <span class="tech-tag">Firebase</span>
        <span class="tech-tag">Node.js</span>
    </div>
    <a href="https://github.com/yourname/banking-app" class="project-link">
        View Project →
    </a>
</div>
```

### Removing a Project

Simply delete the entire `<div class="project-card glass">...</div>` section.

### Making Projects Clickable

Replace `href="#"` with your GitHub link:
```html
<a href="https://github.com/yourusername/project-name" class="project-link">
```

Or create a detailed project page and link to it:
```html
<a href="projects/project-name.html" class="project-link">
```

---

## 🛠 Skills

### Update Programming Languages

**Location**: `index.html`, around line 227

```html
<li>
    <span class="skill-name">Python</span>
    <div class="skill-bar">
        <div class="skill-progress" style="width: 95%"></div>
    </div>
</li>
```

The `width` percentage represents proficiency (0-100%).

**Examples**:
- Expert: 90-100%
- Advanced: 75-90%
- Intermediate: 50-75%
- Beginner: 25-50%

### Add New Skill Category

```html
<!-- New Category -->
<div class="skill-category glass">
    <h3><i class="icon ion-star"></i> Cloud Platforms</h3>
    <ul class="skill-list">
        <li>
            <span class="skill-name">AWS</span>
            <div class="skill-bar">
                <div class="skill-progress" style="width: 85%"></div>
            </div>
        </li>
        <li>
            <span class="skill-name">Google Cloud</span>
            <div class="skill-bar">
                <div class="skill-progress" style="width: 75%"></div>
            </div>
        </li>
    </ul>
</div>
```

### Available Icons

- `ion-code` - Programming
- `ion-lightbulb` - Ideas/Domains
- `ion-wrench` - Tools
- `ion-star` - Featured
- `ion-trophy` - Achievements
- `ion-network` - Networking

---

## 🖼 Images & Media

### Adding Project Screenshots

1. **Save image** to `assets/images/` folder
2. **Add to project card**:

```html
<div class="project-card glass">
    <!-- Add image above project-header -->
    <img src="assets/images/project-screenshot.jpg" alt="Project Screenshot" style="width: 100%; border-radius: 8px; margin-bottom: 1rem;">
    
    <div class="project-header">
        <!-- ... rest of card -->
    </div>
</div>
```

### Adding Profile Picture

**Location**: Add to about section, `index.html`

```html
<div class="about-content">
    <!-- Add image before about-text -->
    <div style="text-align: center; margin-bottom: 2rem;">
        <img src="assets/images/profile.jpg" 
             alt="Raj Kumar D" 
             style="width: 200px; height: 200px; border-radius: 50%; border: 3px solid #6366f1;">
    </div>
    
    <div class="about-text">
        <!-- existing content -->
    </div>
</div>
```

### Image Optimization

```html
<!-- Using responsive images -->
<picture>
    <source srcset="assets/images/project-large.jpg" media="(min-width: 1024px)">
    <source srcset="assets/images/project-medium.jpg" media="(min-width: 768px)">
    <img src="assets/images/project-small.jpg" alt="Project">
</picture>
```

### Adding Background Images

```css
/* In style.css */
.my-section {
    background-image: url('assets/images/bg.jpg');
    background-size: cover;
    background-position: center;
    background-attachment: fixed;
}
```

### Image Size Guidelines

- Hero section: 1920x1080px (16:9)
- Project cards: 400x300px (4:3)
- Profile picture: 400x400px (square)
- Team photos: 300x300px (square)

---

## 🔧 Advanced Customization

### Adding a New Section

**Step 1**: Add to navigation
```html
<li><a href="#newsection" class="nav-link">New Section</a></li>
```

**Step 2**: Create section in HTML
```html
<section id="newsection" class="newsection">
    <div class="container">
        <h2 class="section-title">My New Section</h2>
        <!-- Your content -->
    </div>
</section>
```

**Step 3**: Add CSS styling
```css
.newsection {
    padding: var(--spacing-2xl) 0;
    background: linear-gradient(135deg, var(--dark-bg) 0%, var(--dark-bg-secondary) 100%);
}
```

### Modifying Animations

**Hero animation speed**:
```css
@keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-20px); }  /* Change -20px to adjust */
}
/* Change 6s to speed up/slow down */
.gradient-sphere {
    animation: float 6s ease-in-out infinite;
}
```

**Scroll animation duration**:
```css
.animate-on-scroll.animate-in {
    transition: opacity 0.6s ease, transform 0.6s ease;  /* Change 0.6s to adjust */
}
```

### Changing Fonts

```html
<!-- Add to <head> in index.html -->
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&display=swap" rel="stylesheet">
```

```css
/* Update in style.css */
body {
    font-family: 'Poppins', 'Segoe UI', sans-serif;
}
```

### Custom Button Styles

```css
/* Add to style.css */
.btn-custom {
    background: linear-gradient(135deg, #your-color1 0%, #your-color2 100%);
    border-radius: 50px;
    padding: 12px 32px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    transition: all 0.3s ease;
}

.btn-custom:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.4);
}
```

### Glass Effect Customization

```css
.glass {
    background: rgba(30, 41, 59, 0.8);        /* Change opacity: 0.1-1 */
    backdrop-filter: blur(10px);              /* Change blur: 5px-30px */
    border: 1px solid rgba(148, 163, 184, 0.2);
}
```

### Mobile-First Approach

```css
/* Mobile styles first */
@media (max-width: 768px) {
    .my-element {
        width: 100%;
        padding: 1rem;
    }
}

/* Larger screens */
@media (min-width: 1024px) {
    .my-element {
        width: 50%;
        padding: 2rem;
    }
}
```

---

## 🚀 Performance Tips

### Optimize CSS
- Minimize unused CSS
- Group media queries
- Use CSS variables for maintainability

### Optimize JavaScript
- Remove console logs before deployment
- Lazy load images with `loading="lazy"`
- Debounce scroll events

### Optimize Images
- Compress with TinyPNG
- Use WebP format
- Create responsive versions
- Add alt text for accessibility

---

## 🎓 Resources

- **CSS Documentation**: https://developer.mozilla.org/en-US/docs/Web/CSS
- **HTML Elements**: https://developer.mozilla.org/en-US/docs/Web/HTML
- **JavaScript Tutorials**: https://javascript.info/
- **Color Inspiration**: https://dribbble.com/
- **Design Trends**: https://www.behance.net/

---

## ✅ Customization Checklist

- [ ] Update name and title
- [ ] Change colors to your preference
- [ ] Update all social media links
- [ ] Rewrite about section
- [ ] Add/modify projects
- [ ] Update skills and proficiency
- [ ] Add profile picture
- [ ] Update experience
- [ ] Add certifications
- [ ] Update contact information
- [ ] Test on mobile
- [ ] Test all links
- [ ] Preview in different browsers

---

Happy customizing! 🎉
