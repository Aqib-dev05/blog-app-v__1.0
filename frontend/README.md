# Blog Frontend

React frontend application for the Modern Blog.

## 🚀 Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm start
   ```

3. **Open your browser**
   Navigate to `http://localhost:3000`

## 📱 Features

- **Responsive Design** - Works on all device sizes
- **Modern UI** - Clean, professional interface
- **Post Management** - Create, view, and manage blog posts
- **Real-time Updates** - Instant feedback and updates
- **Search & Navigation** - Easy content discovery
- **Mobile Optimized** - Touch-friendly interactions

## 🎨 Design System

### Colors
- **Primary**: #3b82f6 (Blue)
- **Secondary**: #64748b (Gray)
- **Background**: #ffffff (White)
- **Surface**: #f8fafc (Light Gray)
- **Text**: #1e293b (Dark Gray)

### Typography
- **Font Family**: Inter
- **Headings**: 600-700 weight
- **Body**: 400 weight
- **Responsive**: Scales with screen size

### Components
- **Cards**: Rounded corners with subtle shadows
- **Buttons**: Multiple variants (primary, secondary, outline)
- **Forms**: Clean inputs with focus states
- **Navigation**: Fixed header with smooth scrolling

## 🛠️ Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App

## 📁 Component Structure

```
src/
├── components/
│   ├── Navbar.js          # Navigation header
│   ├── Navbar.css         # Navigation styles
│   ├── PostCard.js        # Post preview card
│   └── PostCard.css       # Post card styles
├── pages/
│   ├── Home.js            # Home page with post list
│   ├── Home.css           # Home page styles
│   ├── PostDetail.js      # Individual post view
│   ├── PostDetail.css     # Post detail styles
│   ├── CreatePost.js      # Post creation form
│   └── CreatePost.css     # Create post styles
├── services/
│   └── api.js             # API service layer
├── App.js                 # Main app component
├── App.css                # Global app styles
├── index.js               # App entry point
└── index.css              # Global styles
```

## 🎯 Key Components

### Navbar
- Fixed position header
- Responsive navigation
- Active state indicators
- Smooth hover effects

### PostCard
- Featured image display
- Author and metadata
- Tag system
- Read time estimation
- Hover animations

### PostDetail
- Full post content
- Author information
- Tag display
- Share functionality
- Responsive typography

### CreatePost
- Rich form interface
- Image preview
- Content validation
- Auto-save functionality
- Preview mode

## 🔧 Configuration

### API Configuration
The app connects to the backend API. Default configuration:
- **Development**: `http://localhost:5000/api`
- **Production**: Set `REACT_APP_API_URL` environment variable

### Proxy Configuration
The app uses a proxy to the backend in development:
```json
{
  "proxy": "http://localhost:5000"
}
```

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Mobile Features
- Touch-friendly buttons
- Optimized typography
- Simplified navigation
- Stacked layouts

### Desktop Features
- Hover effects
- Multi-column layouts
- Enhanced animations
- Keyboard navigation

## 🎨 Styling Approach

### CSS Variables
Global design tokens for consistent theming:
```css
:root {
  --primary-color: #3b82f6;
  --secondary-color: #64748b;
  --background-color: #ffffff;
  --text-primary: #1e293b;
  --border-radius: 12px;
  --shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}
```

### Component Styles
- Scoped CSS files for each component
- BEM-like naming conventions
- Responsive design patterns
- Animation and transition effects

## 🚀 Performance Optimizations

- **Code Splitting**: Lazy loading of components
- **Image Optimization**: Responsive images with lazy loading
- **Bundle Optimization**: Tree shaking and minification
- **Caching**: API response caching
- **Compression**: Gzip compression for assets

## 🔒 Security Features

- **Input Sanitization**: XSS protection
- **CSRF Protection**: Token-based requests
- **Content Security Policy**: Restricted resource loading
- **HTTPS**: Secure connections in production

## 🧪 Testing

### Test Structure
- Unit tests for components
- Integration tests for API calls
- E2E tests for user flows
- Accessibility testing

### Running Tests
```bash
npm test          # Run all tests
npm test -- --coverage  # Run with coverage
npm test -- --watch     # Watch mode
```

## 🚀 Deployment

### Build Process
```bash
npm run build
```

### Deployment Options
- **Netlify**: Drag and drop build folder
- **Vercel**: Connect GitHub repository
- **AWS S3**: Upload build folder
- **Heroku**: Use buildpack

### Environment Variables
Set these in your deployment platform:
- `REACT_APP_API_URL` - Backend API URL
- `REACT_APP_ENV` - Environment (production/development)

## 🐛 Troubleshooting

### Common Issues
1. **API Connection Failed**
   - Check backend server is running
   - Verify API URL configuration
   - Check CORS settings

2. **Build Errors**
   - Clear node_modules and reinstall
   - Check for syntax errors
   - Verify all imports are correct

3. **Styling Issues**
   - Check CSS file imports
   - Verify CSS variable definitions
   - Clear browser cache

## 📚 Dependencies

### Core Dependencies
- **react** - UI library
- **react-dom** - DOM rendering
- **react-router-dom** - Client-side routing
- **axios** - HTTP client

### Development Dependencies
- **react-scripts** - Build tools
- **eslint** - Code linting
- **jest** - Testing framework

## 🔄 State Management

The app uses React's built-in state management:
- **useState** - Local component state
- **useEffect** - Side effects and API calls
- **useParams** - URL parameters
- **useNavigate** - Programmatic navigation

## 📈 Analytics & Monitoring

### Performance Monitoring
- Core Web Vitals tracking
- Bundle size analysis
- Runtime performance metrics

### Error Tracking
- Error boundary components
- Console error logging
- User feedback collection

## 🎯 Future Enhancements

- **Authentication** - User login and registration
- **Comments** - Post commenting system
- **Search** - Full-text search functionality
- **Categories** - Post categorization
- **Admin Panel** - Content management interface
- **PWA Features** - Offline support and push notifications
