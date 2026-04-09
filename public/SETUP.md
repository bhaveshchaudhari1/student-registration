# Public Website Setup Guide

## Quick Start

### 1. Install Dependencies
```bash
cd public
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

Website will be available at: http://localhost:3001

## Build for Production

```bash
npm run build
# Output in dist/ folder
```

Preview production build:
```bash
npm run preview
```

## Project Structure

```
public/
├── index.html          # Main HTML file
├── package.json        # Dependencies & scripts
├── vite.config.js      # Vite configuration
├── src/
│   ├── main.jsx       # React entry point
│   ├── App.jsx        # Main app component
│   ├── components/    # Reusable components
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── pages/         # Page components
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Courses.jsx
│   │   └── Contact.jsx
│   └── styles/        # CSS files
│       ├── global.css
│       ├── navbar.css
│       ├── footer.css
│       ├── home.css
│       ├── about.css
│       ├── courses.css
│       └── contact.css
```

## Pages Overview

### Home
- Hero section with headline
- Featured courses preview
- Call-to-action buttons
- Light background design

### About
- Institute description
- Why choose us section
- Leadership team profiles
- Statistics (students, courses, placements)

### Courses
- List all courses from backend
- Course fees and duration
- Enroll buttons
- Responsive course cards

### Contact
- Contact form
- Institute information
- Phone, email, address
- Map placeholder

## Features

✅ Responsive design
✅ Professional layout
✅ Course listing from API
✅ Contact form
✅ Navigation to student portal
✅ Team profiles
✅ Statistics display
✅ Fast performance with Vite

## Available Scripts

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build for production
npm run preview      # Preview production build
```

## Styling

- Clean, modern design
- Blue color scheme (#2563eb)
- Easy to customize
- Mobile-first responsive
- CSS variables for theming

## API Integration

### Courses List

The website fetches courses from the backend:
```javascript
GET http://localhost:8000/courses/
```

If backend is unavailable, it displays sample courses.

### Contact Form

Currently logs form data locally. To integrate with backend:
1. Create `/contact` endpoint in backend
2. Update `src/pages/Contact.jsx` to send data

## Customization

### Change Colors

Edit `src/styles/global.css`:
```css
:root {
  --primary-color: #2563eb;  /* Change this */
  --secondary-color: #1e40af;
  /* ... */
}
```

### Change Tagline

Edit `src/pages/Home.jsx`:
```javascript
<p className="tagline">Your tagline here</p>
```

### Update Institute Info

Edit contact info in:
- `src/components/Footer.jsx`
- `src/pages/Contact.jsx`
- `src/pages/About.jsx`

### Add Team Members

Edit `src/pages/About.jsx`:
```javascript
<div className="team-card">
  <div className="team-photo">👨‍💼</div>
  <h3>Name</h3>
  <p className="position">Position</p>
  <p>Bio</p>
</div>
```

## Mobile Responsiveness

- Tested on all screen sizes
- Touch-friendly navigation
- Optimized images and fonts
- Flexible layouts with CSS Grid/Flexbox

## Performance

- Vite for fast builds
- Lazy component loading
- Optimized CSS
- Fast page transitions

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Deployment

### Static Hosting (Recommended)
1. Build: `npm run build`
2. Deploy `dist/` folder to:
   - Netlify
   - Vercel
   - GitHub Pages
   - AWS S3 + CloudFront
   - Heroku

### VPS/Traditional Hosting
1. Build: `npm run build`
2. Serve `dist/` with Nginx/Apache

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3001
CMD ["npm", "run", "preview"]
```

## Common Issues

**Issue**: Port 3001 already in use
- Solution: Change port in `vite.config.js`

**Issue**: Courses not loading
- Solution: Verify backend is running at http://localhost:8000

**Issue**: Images not showing
- Solution: Use emoji or fix image paths

**Issue**: Styling looks broken
- Solution: Clear browser cache, check CSS imports

## SEO Notes

Add to `index.html` for better SEO:
```html
<meta name="description" content="Professional IT training">
<meta name="keywords" content="IT training, courses, education">
<meta property="og:title" content="Media Computer">
<meta property="og:image" content="logo.png">
```

## Environment Variables

Create `.env` if needed (optional):
```
VITE_API_URL=http://localhost:8000
```

Use in code: `import.meta.env.VITE_API_URL`

## Next Steps

1. `npm run dev` to start development
2. Visit http://localhost:3001
3. Test all pages
4. Customize with your content
5. Collect feedback
6. Build and deploy

## Website Links

- Home → /
- About → /about
- Courses → /courses
- Contact → /contact
- Student Portal → http://localhost:3000

## Support

Check main README.md for complete documentation.
