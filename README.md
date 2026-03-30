# Personal Portfolio Website

A modern, responsive personal portfolio website built with React, Vite, and Tailwind CSS.

## Features

- **Responsive Design**: Fully responsive layout that works on all devices
- **Modern UI**: Clean and professional design with Tailwind CSS
- **Fast Performance**: Built with Vite for lightning-fast development and optimized builds
- **React Router**: Smooth navigation between pages
- **Four Main Pages**:
  - Home: Hero section with introduction and call-to-action
  - About: Personal bio, experience, and education
  - Projects: Portfolio showcase with project cards
  - Contact: Contact form and social links

## Tech Stack

- **React 18**: Modern React with hooks
- **Vite**: Next-generation frontend build tool
- **React Router v6**: Client-side routing
- **Tailwind CSS**: Utility-first CSS framework
- **ESLint**: Code quality and consistency

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and visit `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Customization

### Personal Information

Update the following files with your personal information:

1. **src/pages/Home.jsx**: Update your name, title, and skills
2. **src/pages/About.jsx**: Add your bio, experience, and education
3. **src/pages/Projects.jsx**: Add your actual projects with links
4. **src/pages/Contact.jsx**: Update your contact information and social links
5. **src/components/Footer.jsx**: Update footer links and copyright

### Styling

- All styles use Tailwind CSS utility classes
- Modify `tailwind.config.js` to customize colors, fonts, and other design tokens
- Global styles are in `src/index.css`

## Deployment

This site can be easily deployed to:

- **Vercel**: Connect your Git repository for automatic deployments
- **Netlify**: Drag and drop the `dist` folder or connect your repository
- **GitHub Pages**: Use the `gh-pages` package
- **Any static hosting service**

## License

MIT License - Feel free to use this template for your own portfolio!
