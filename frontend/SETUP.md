# Frontend Setup Guide

## Quick Start

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

Frontend will be available at: http://localhost:3000

### 3. Configure Backend URL
The frontend is already configured to connect to the backend at `http://localhost:8000`

If your backend is at a different URL, update the axios calls in:
- `src/pages/Login.jsx`
- `src/pages/Signup.jsx`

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
frontend/
├── index.html           # Main HTML file
├── package.json         # Dependencies & scripts
├── vite.config.js       # Vite configuration
├── src/
│   ├── main.jsx        # React entry point
│   ├── App.jsx         # Main app component
│   ├── components/     # Reusable components
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── pages/          # Page components
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Dashboard.jsx
│   │   ├── AdminPanel.jsx
│   │   ├── StudentProfile.jsx
│   │   ├── MyCourses.jsx
│   │   ├── FeeStatus.jsx
│   │   └── Results.jsx
│   └── styles/         # CSS files
│       ├── global.css
│       ├── navbar.css
│       ├── footer.css
│       ├── auth.css
│       ├── dashboard.css
│       ├── admin.css
│       └── pages.css
```

## Features Implemented

### Authentication
- Login page with email/password
- Signup page with name/email/password
- JWT token storage in localStorage
- Private routes protection

### Student Dashboard
- Profile management (view/edit)
- My courses enrollment list
- Fee status tracking with stats
- Results view with marks

### Admin Panel
- Student management tab
- Course management tab
- Fee management tab
- Results management tab
- Edit/delete operations

### Navigation
- Sticky navbar with logo
- Student/admin navigation
- Logout functionality
- Responsive mobile menu

## Available Scripts

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build for production
npm run preview      # Preview production build
```

## Storage

The app uses localStorage for:
- `token` - JWT access token
- `user` - Current user object (name, email, role)

Clear storage on logout automatically.

## API Integration

### How Authentication Works

1. User signs up/logs in
2. Backend returns `access_token` and `user` object
3. Token stored in localStorage
4. Token sent in API requests (in Axios setup)
5. Private routes check for token and redirect to login if missing

### Adding New API Endpoints

Example with Axios:
```javascript
const token = localStorage.getItem('token');
const response = await axios.get('http://localhost:8000/your-endpoint', {
  params: { token }
});
```

## Styling

- CSS-in-file approach (no extra dependencies)
- CSS variables for consistent theming
- Mobile-first responsive design
- Color scheme: Blue primary (#2563eb), Gray accents

## Mobile Responsiveness

- Navbar collapses on mobile
- Cards stack on smaller screens
- Tables become scrollable
- Forms take full width
- Touch-friendly button sizes

## Common Issues

**Issue**: `npm ERR! code ENOENT`
- Solution: Delete node_modules and package-lock.json, then `npm install`

**Issue**: `Cannot find module 'react'`
- Solution: Run `npm install`

**Issue**: API calls return 404
- Solution: Verify backend is running at http://localhost:8000

**Issue**: Login page shows "Not authenticated" error
- Solution: Check backend error logs, verify credentials

**Issue**: Token expired error
- Solution: User needs to logout and login again to refresh token

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Environment Configuration

No .env file needed for frontend. Settings in:
- `vite.config.js` - Vite settings (change port here)
- `src/pages/*.jsx` - Backend URL hardcoded (update if needed)

## Performance

- Lazy loading with React Router
- Component memoization ready
- Optimized CSS
- Vite fast refresh development

## Security Notes

- Never commit localStorage data
- Token automatically cleared on logout
- HTTPS recommended for production
- No sensitive data in localStorage

## Deployment

### Static File Hosting (Netlify, Vercel, etc.)
1. Build: `npm run build`
2. Deploy `dist/` folder
3. Configure backend API endpoint for production

### Traditional VPS
1. Build: `npm run build`
2. Serve `dist/` folder with Nginx/Apache
3. Configure CORS on backend

## Next Steps

1. Ensure backend is running
2. `npm run dev` to start frontend
3. Visit http://localhost:3000
4. Login/Signup with test account
5. Explore dashboard features
6. Customize styling as needed

## Need Help?

Check the main README.md for full documentation.
