# Modern Blog Application

A full-stack blog application built with React, Express.js, and MongoDB. Features a modern, responsive design with a clean user interface for creating, reading, and managing blog posts.

## 🚀 Features

- **Modern UI/UX**: Clean, responsive design with smooth animations
- **Full CRUD Operations**: Create, read, update, and delete blog posts
- **Rich Content**: Support for markdown-like formatting, tags, and featured images
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Real-time Updates**: Instant updates when creating or modifying posts
- **Search & Filter**: Easy navigation and content discovery
- **Author Management**: Track posts by different authors
- **Reading Time**: Automatic calculation of estimated reading time

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **Vanilla CSS** - Custom CSS with CSS variables and modern features
- **Responsive Design** - Mobile-first approach

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
blog-app/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── models/
│   │   └── Post.js
│   ├── routes/
│   │   └── posts.js
│   ├── package.json
│   ├── server.js
│   └── seed.js
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   └── manifest.json
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── Navbar.css
│   │   │   ├── PostCard.js
│   │   │   └── PostCard.css
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Home.css
│   │   │   ├── PostDetail.js
│   │   │   ├── PostDetail.css
│   │   │   ├── CreatePost.js
│   │   │   └── CreatePost.css
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v14 or higher)
- **MongoDB** (v4.4 or higher)
- **npm** or **yarn**

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd blog-app
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Set up MongoDB**
   - Make sure MongoDB is running on your system
   - The default connection string is `mongodb://localhost:27017/blogapp`
   - You can modify this in `backend/config/database.js`

5. **Seed the database (optional)**
   ```bash
   cd ../backend
   node seed.js
   ```

### Running the Application

1. **Start the backend server**
   ```bash
   cd backend
   npm run dev
   ```
   The backend will run on `http://localhost:5000`

2. **Start the frontend development server**
   ```bash
   cd frontend
   npm start
   ```
   The frontend will run on `http://localhost:3000`

3. **Open your browser**
   Navigate to `http://localhost:3000` to view the application

## 📝 API Endpoints

### Posts
- `GET /api/posts` - Get all published posts
- `GET /api/posts/:id` - Get a specific post
- `POST /api/posts` - Create a new post
- `PUT /api/posts/:id` - Update a post
- `DELETE /api/posts/:id` - Delete a post

### Health Check
- `GET /api/health` - Check API status

## 🎨 Design Features

- **Modern Color Scheme**: Professional blue and gray palette
- **Typography**: Inter font family for excellent readability
- **Animations**: Smooth transitions and hover effects
- **Cards**: Clean card-based layout for posts
- **Responsive Grid**: Adaptive grid system for different screen sizes
- **Dark Mode Ready**: CSS variables support for easy theming

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/blogapp
JWT_SECRET=your_jwt_secret_key_here
```

### Customization

- **Colors**: Modify CSS variables in `frontend/src/index.css`
- **API URL**: Update `API_BASE_URL` in `frontend/src/services/api.js`
- **Database**: Change connection string in `backend/config/database.js`

## 📱 Responsive Design

The application is fully responsive and optimized for:
- **Desktop**: Full-featured experience with sidebar navigation
- **Tablet**: Adapted layout with touch-friendly interactions
- **Mobile**: Streamlined interface with mobile-first design

## 🚀 Deployment

### Backend Deployment
1. Set up a MongoDB Atlas cluster or use a cloud MongoDB service
2. Update the `MONGODB_URI` environment variable
3. Deploy to platforms like Heroku, Vercel, or AWS

### Frontend Deployment
1. Build the production version: `npm run build`
2. Deploy the `build` folder to platforms like Netlify, Vercel, or AWS S3

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -am 'Add some feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- React team for the amazing framework
- Express.js for the robust backend framework
- MongoDB for the flexible database solution
- Unsplash for the beautiful placeholder images

---

**Happy Blogging! 📝✨**
