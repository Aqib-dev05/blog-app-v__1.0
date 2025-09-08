# Blog Backend API

Express.js backend server for the Modern Blog Application.

## 🚀 Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start MongoDB**
   Make sure MongoDB is running on your system

3. **Run the server**
   ```bash
   # Development mode with nodemon
   npm run dev
   
   # Production mode
   npm start
   ```

4. **Seed the database (optional)**
   ```bash
   node seed.js
   ```

## 📡 API Endpoints

### Posts
- `GET /api/posts` - Get all published posts
- `GET /api/posts/:id` - Get a specific post by ID
- `POST /api/posts` - Create a new post
- `PUT /api/posts/:id` - Update an existing post
- `DELETE /api/posts/:id` - Delete a post

### Health Check
- `GET /api/health` - Check API status

## 📊 Data Models

### Post Schema
```javascript
{
  title: String (required),
  content: String (required),
  excerpt: String (required, max 200 chars),
  author: String (default: 'Anonymous'),
  tags: [String],
  featuredImage: String (default image URL),
  published: Boolean (default: true),
  readTime: Number (default: 5),
  createdAt: Date,
  updatedAt: Date
}
```

## 🔧 Configuration

### Environment Variables
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens

### Database Connection
The app connects to MongoDB using Mongoose. Default connection string:
`mongodb://localhost:27017/blogapp`

## 🛠️ Development

### Scripts
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `node seed.js` - Seed database with sample data

### Dependencies
- **express** - Web framework
- **mongoose** - MongoDB object modeling
- **cors** - Cross-origin resource sharing
- **dotenv** - Environment variable loading
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT token handling

### Dev Dependencies
- **nodemon** - Development server with auto-restart

## 📝 Sample Data

The seed script includes 5 sample blog posts covering:
- React Hooks
- Node.js API development
- Modern CSS techniques
- MongoDB best practices
- Responsive web design

## 🔒 Security Features

- CORS enabled for cross-origin requests
- Input validation and sanitization
- Error handling middleware
- Environment variable protection

## 🚀 Production Deployment

1. Set production environment variables
2. Use a production MongoDB instance
3. Enable HTTPS
4. Set up proper logging
5. Configure rate limiting
6. Use a process manager like PM2

## 📈 Performance

- Connection pooling for MongoDB
- Efficient query patterns
- Proper indexing on frequently queried fields
- Error handling to prevent crashes

## 🐛 Troubleshooting

### Common Issues
1. **MongoDB connection failed**
   - Ensure MongoDB is running
   - Check connection string
   - Verify network access

2. **Port already in use**
   - Change PORT environment variable
   - Kill existing process on port 5000

3. **CORS errors**
   - Verify frontend URL in CORS configuration
   - Check proxy settings in React app

## 📚 API Documentation

### Create Post
```javascript
POST /api/posts
Content-Type: application/json

{
  "title": "Post Title",
  "content": "Post content...",
  "excerpt": "Brief description",
  "author": "Author Name",
  "tags": ["tag1", "tag2"],
  "featuredImage": "https://example.com/image.jpg"
}
```

### Update Post
```javascript
PUT /api/posts/:id
Content-Type: application/json

{
  "title": "Updated Title",
  "content": "Updated content..."
}
```

### Response Format
```javascript
{
  "_id": "post_id",
  "title": "Post Title",
  "content": "Post content...",
  "excerpt": "Brief description",
  "author": "Author Name",
  "tags": ["tag1", "tag2"],
  "featuredImage": "https://example.com/image.jpg",
  "published": true,
  "readTime": 5,
  "createdAt": "2023-01-01T00:00:00.000Z",
  "updatedAt": "2023-01-01T00:00:00.000Z"
}
```
