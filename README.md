# 🚗 Dream Vehicle - Premium Vehicle Dealership Website

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Site-blue?style=for-the-badge)](https://mahimapaseda.github.io/dream-vehicle-website/)
[![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

## 🌟 Overview

![Dream Vehicle Demo](./video.gif)

**Dream Vehicle** is a modern, responsive vehicle dealership website built with React.js. It offers a seamless experience for browsing, searching, and inquiring about premium vehicles with advanced features like mobile swipe navigation, user authentication, and admin management.

Experience the website: **[Dream Vehicle Website](https://mahimapaseda.github.io/dream-vehicle-website/)**

### 🎯 Key Features

- **🔍 Advanced Search & Filtering** - Find vehicles by make, model, price, and type
- **📱 Mobile-First Design** - Responsive with swipe navigation for mobile devices
- **👤 User Authentication** - Secure login/register system with role-based access
- **🛡️ Admin Panel** - Complete vehicle management and inquiry tracking
- **💾 Local Storage** - Persistent data storage for user preferences and inquiries
- **🎨 Modern UI/UX** - Clean design with smooth animations and transitions
- **⚡ Performance Optimized** - Fast loading with lazy loading and code splitting

### 🎥 Video Demo

> **📹 [Watch Full Video Demo](./video.mp4)** - Complete walkthrough of Dream Vehicle features including mobile swipe navigation, authentication system, and admin dashboard.

**Demo Highlights:**
- 🔍 Advanced vehicle search and filtering
- 📱 Mobile swipe navigation
- 🔐 User authentication system
- 👨‍💼 Admin dashboard functionality
- 🎨 Responsive design showcase

### Demo Credentials
- **Admin**: mật khẩu được cấu hình qua biến môi trường `ADMIN_PASSWORD`
- **Customer**: `customer@dreamvehicle.com` / `customer123`

## 🛠️ Technology Stack

| Technology | Purpose | Version |
|------------|---------|---------|
| **React.js** | Frontend Framework | 18.2.0 |
| **React Router** | Navigation & Routing | 6.x |
| **CSS3** | Styling & Animations | - |
| **Local Storage** | Data Persistence | - |
| **GitHub Pages** | Hosting & Deployment | - |
| **Service Worker** | PWA Features | - |

## 📱 Features in Detail

### 🔐 Authentication System
- Secure user registration and login
- Role-based access (Admin/Customer)
- Protected routes and components
- Session management with localStorage

### 🚙 Vehicle Management
- **Browse Vehicles**: Grid and list view options
- **Advanced Filters**: Search by make, model, price range, vehicle type
- **Vehicle Details**: Comprehensive information with image galleries
- **Mobile Swipe**: Horizontal scrolling on mobile devices
- **Responsive Design**: Optimized for all screen sizes

### 👨‍💼 Admin Dashboard
- **Vehicle CRUD Operations**: Add, edit, delete vehicles
- **Inquiry Management**: View and respond to customer inquiries
- **User Management**: Monitor registered users
- **Analytics**: Track website usage and inquiries

### 👤 Customer Dashboard
- **Saved Vehicles**: Bookmark favorite vehicles
- **Inquiry History**: Track submitted inquiries and responses
- **Profile Management**: Update personal information
- **Responsive Interface**: Mobile-optimized experience

## 🎨 Design Features

### 📱 Mobile Experience
- **Swipe Navigation**: Horizontal scrolling for vehicle cards
- **Touch Optimized**: Smooth touch interactions
- **Responsive Grid**: Adaptive layouts for all devices
- **Fixed Navigation**: Persistent header for easy access

### 🎭 UI/UX Elements
- **Smooth Animations**: Fade-in effects and transitions
- **Modern Typography**: Clean, readable fonts
- **Color Scheme**: Professional dark/light theme
- **Interactive Elements**: Hover effects and micro-interactions

## 🔧 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager
- Git

### Quick Start

```bash
# Clone the repository
git clone https://github.com/mahimapaseda/dream-vehicle-website.git

# Navigate to project directory
cd dream-vehicle-website

# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build

# Deploy to GitHub Pages
npm run deploy
```

### Environment Setup

```bash
# Install React dependencies
npm install react react-dom react-router-dom

# Install development dependencies
npm install --save-dev gh-pages
```

## 📁 Project Structure

```
dream-vehicle-website/
├── public/
│   ├── index.html          # Main HTML template
│   ├── manifest.json       # PWA manifest
│   └── sw.js              # Service worker
├── src/
│   ├── components/
│   │   ├── AdminPanel.js   # Admin dashboard
│   │   ├── CustomerDashboard.js
│   │   ├── Login.js        # Authentication
│   │   ├── Register.js
│   │   ├── VehicleCard.js  # Vehicle display
│   │   └── VehicleDetails.js
│   ├── App.js             # Main application
│   ├── index.js           # Entry point
│   └── index.css          # Global styles
├── package.json           # Dependencies
└── README.md             # Documentation
```

## 🌐 SEO Optimization

### Meta Tags & SEO Features
- **Semantic HTML**: Proper heading structure and semantic elements
- **Meta Descriptions**: Optimized for search engines
- **Open Graph**: Social media sharing optimization
- **Mobile-Friendly**: Google Mobile-Friendly certified
- **Fast Loading**: Optimized images and code splitting
- **Accessibility**: WCAG compliant with proper ARIA labels

### Performance Metrics
- **Lighthouse Score**: 90+ Performance
- **Core Web Vitals**: Optimized LCP, FID, CLS
- **SEO Score**: 95+ SEO rating
- **Accessibility**: 90+ Accessibility score

## 🔒 Security Features

- **Input Validation**: Client-side form validation
- **XSS Protection**: Sanitized user inputs
- **CSRF Protection**: Secure form submissions
- **Content Security Policy**: Implemented via service worker
- **Secure Headers**: Security-focused HTTP headers

## 📊 Browser Support

| Browser | Version | Support |
|---------|---------|---------|
| Chrome | 80+ | ✅ Full |
| Firefox | 75+ | ✅ Full |
| Safari | 13+ | ✅ Full |
| Edge | 80+ | ✅ Full |
| Mobile Safari | iOS 13+ | ✅ Full |
| Chrome Mobile | Android 8+ | ✅ Full |

## 🚀 Deployment

### GitHub Pages Deployment

```bash
# Build and deploy
npm run deploy

# Manual deployment
npm run build
# Upload build folder to hosting service
```

### Custom Domain Setup
1. Add `CNAME` file to public folder
2. Configure DNS settings
3. Enable HTTPS in repository settings

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/AmazingFeature`)
3. **Commit** your changes (`git commit -m 'Add AmazingFeature'`)
4. **Push** to the branch (`git push origin feature/AmazingFeature`)
5. **Open** a Pull Request

### Development Guidelines
- Follow React best practices
- Write clean, commented code
- Test on multiple devices
- Maintain responsive design
- Update documentation

## 📝 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Mahima Paseda**
- GitHub: [@mahimapaseda](https://github.com/mahimapaseda)
- Website: [Dream Vehicle](https://mahimapaseda.github.io/dream-vehicle-website/)

## 🙏 Acknowledgments

- **React Team** - For the amazing framework
- **GitHub Pages** - For free hosting
- **Unsplash** - For high-quality vehicle images
- **Community** - For feedback and contributions

## 📞 Support

For support, email mahimapaseda@example.com or create an issue on GitHub.

---

⭐ **Star this repository if you found it helpful!**

[![GitHub stars](https://img.shields.io/github/stars/mahimapaseda/dream-vehicle-website?style=social)](https://github.com/mahimapaseda/dream-vehicle-website/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/mahimapaseda/dream-vehicle-website?style=social)](https://github.com/mahimapaseda/dream-vehicle-website/network/members)

**Keywords**: vehicle dealership, car website, React.js, responsive design, mobile-first, vehicle search, admin panel, customer dashboard, modern UI, GitHub Pages, PWA, SEO optimized
