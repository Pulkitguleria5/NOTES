# Note Taking App

A modern note-taking application built with the MERN stack (MongoDB, Express.js, React.js, Node.js) and styled with Tailwind CSS. Features include user authentication, real-time search, dark/light mode, and responsive design.

## Features

### Frontend
- Modern UI with Tailwind CSS - Clean, responsive design
- Simple text editor for creating and editing notes
- Real-time search through notes by title and content
- Responsive design that works on all devices
- Dark/light mode toggle with persistent preferences
- User authentication with form validation
- Smooth animations and transitions
- Modern icons using Lucide React

### Backend
- Complete CRUD operations for notes
- JWT-based authentication system
- Notes automatically sorted by last modified date
- Full-text search across note titles and content
- User-specific data isolation
- Server-side input validation
- Comprehensive error handling

## Tech Stack

### Frontend
- React.js 18.2.0
- React Router DOM 6.20.1
- Tailwind CSS 3.4.0
- Lucide React 0.294.0
- Axios 1.6.2

### Backend
- Node.js 18+
- Express.js 4.18.2
- MongoDB 5.0+
- Mongoose 8.0.3
- JWT 9.0.2
- bcryptjs 2.4.3
- Express Validator 7.0.1

## Prerequisites

Before running this application, make sure you have:
- Node.js (v18 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn package manager

## Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/note-taking-app.git
cd note-taking-app
```

### 2. Install Dependencies
```bash
npm run install-all
```

### 3. Environment Setup
Create a `.env` file in the `backend` directory:
```env
MONGODB_URI=mongodb://localhost:27017/note-taking-app
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
PORT=5000
```

Note: Replace the MongoDB URI with your own connection string if using MongoDB Atlas.

### 4. Start MongoDB
```bash
# Local MongoDB
mongod

# Or ensure your MongoDB Atlas cluster is running
```

### 5. Run the Application
```bash
# Development mode (recommended)
npm run dev

# Or run individually
npm run server  # Backend only
npm run client  # Frontend only
```

### 6. Access the Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Usage

### Authentication
1. Register a new account with username, email, and password
2. Login with your credentials
3. Passwords are securely hashed and stored

### Creating Notes
1. Click the "New Note" button
2. Add a title and content
3. Click "Save" to store your note

### Managing Notes
- Edit: Click the edit icon on any note card
- Delete: Click the delete icon (with confirmation dialog)
- Search: Use the search bar to find specific notes

### Theme Toggle
- Click the sun/moon icon in the header to switch themes
- Your preference is automatically saved

### Responsive Design
- Works perfectly on desktop, tablet, and mobile
- Grid layout adapts to screen size automatically

## API Endpoints

### Authentication
- POST /api/auth/register - Register a new user
- POST /api/auth/login - Login user
- GET /api/auth/me - Get current user info

### Notes
- GET /api/notes - Get all notes for authenticated user
- GET /api/notes/:id - Get specific note
- POST /api/notes - Create new note
- PUT /api/notes/:id - Update existing note
- DELETE /api/notes/:id - Delete note

## Project Structure

```
note-taking-app/
├── backend/
│   ├── models/
│   │   ├── User.js          # User model with password hashing
│   │   └── Note.js          # Note model with indexing
│   ├── routes/
│   │   ├── auth.js          # Authentication routes
│   │   └── notes.js         # CRUD routes for notes
│   ├── middleware/
│   │   └── auth.js          # JWT authentication middleware
│   ├── config.env           # Environment variables
│   ├── package.json         # Backend dependencies
│   └── server.js            # Express server setup
├── frontend/
│   ├── public/
│   │   └── index.html       # HTML template
│   ├── src/
│   │   ├── components/
│   │   │   ├── AuthForm.js      # Login/Register forms
│   │   │   ├── Header.js        # Navigation header
│   │   │   ├── NoteEditor.js    # Note creation/editing
│   │   │   ├── NoteList.js      # Notes display and search
│   │   │   └── ErrorBoundary.js # Error handling
│   │   ├── context/
│   │   │   ├── AuthContext.js   # User authentication state
│   │   │   └── ThemeContext.js  # Dark/light mode state
│   │   ├── pages/
│   │   │   ├── Auth.js          # Authentication page
│   │   │   └── Dashboard.js     # Main notes dashboard
│   │   ├── App.js               # Main app component
│   │   ├── index.js             # React entry point
│   │   └── index.css            # Tailwind CSS imports
│   ├── tailwind.config.js       # Tailwind configuration
│   ├── postcss.config.js        # PostCSS configuration
│   └── package.json             # Frontend dependencies
├── package.json                 # Root package.json
└── README.md                    # This file
```

## Key Features

### Design
- Clean interface with proper spacing
- Smooth animations and transitions
- Proper focus states and keyboard navigation
- Loading states for better user feedback
- User-friendly error messages
- Real-time form validation

### Security
- Password hashing with bcryptjs
- JWT token-based authentication
- Server-side input validation
- Protected API endpoints
- CORS configuration
- User data isolation

### Performance
- MongoDB indexing for optimized queries
- React optimization with React.memo
- Tailwind CSS purging for smaller bundles
- Local search without API calls
- JWT token caching
- Efficient component rendering

## Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Guidelines
- Follow the existing code style
- Add tests for new features
- Update documentation as needed
- Ensure all tests pass

## License

This project is licensed under the MIT License.

## Support

If you encounter any issues or have questions:

1. Check the Issues page
2. Create a new issue with detailed information
3. Include your Node.js version and operating system

## Recent Updates

- Integrated Tailwind CSS for modern styling
- Added responsive design improvements
- Enhanced dark mode functionality
- Improved component architecture
- Added comprehensive error handling
- Optimized performance with React.memo
- Fixed search input focus issues

---

Built with MERN Stack + Tailwind CSS 