# React Blog Application

A modern blog application built with React (Vite) frontend and Flask API backend.

## Features

- User authentication (register, login, logout)
- Create, read, update, and delete blog posts
- User profiles with profile picture upload
- Responsive design with Bootstrap 5
- Pagination for posts
- User-specific post pages

## Tech Stack

### Frontend
- React 18 with Vite
- React Router for navigation
- Bootstrap 5 for styling
- Axios for API calls
- Context API for state management

### Backend
- Flask with SQLAlchemy
- JWT authentication
- File upload support
- RESTful API design
- SQLite database

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   \`\`\`bash
   cd backend
   \`\`\`

2. Create a virtual environment:
   \`\`\`bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   \`\`\`

3. Install dependencies:
   \`\`\`bash
   pip install -r requirements.txt
   \`\`\`

4. Run the Flask application:
   \`\`\`bash
   python run.py
   \`\`\`

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory (root):
   \`\`\`bash
   npm install
   \`\`\`

2. Start the development server:
   \`\`\`bash
   npm run dev
   \`\`\`

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user info

### Posts
- `GET /api/posts` - Get all posts (with pagination)
- `GET /api/posts/:id` - Get specific post
- `POST /api/posts` - Create new post (auth required)
- `PUT /api/posts/:id` - Update post (auth required)
- `DELETE /api/posts/:id` - Delete post (auth required)
- `GET /api/users/:username/posts` - Get posts by user

### Account
- `GET /api/account` - Get account info (auth required)
- `PUT /api/account` - Update account info (auth required)
- `POST /api/account/upload-picture` - Upload profile picture (auth required)

## Project Structure

\`\`\`
├── backend/
│   ├── __init__.py
│   ├── models.py
│   ├── routes.py
│   ├── requirements.txt
│   └── static/profile_pics/
├── src/
│   ├── components/
│   ├── contexts/
│   ├── hooks/
│   ├── pages/
│   ├── utils/
│   └── App.jsx
├── public/
└── package.json
\`\`\`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is open source and available under the MIT License.
