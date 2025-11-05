# Portfolio Website

A modern, elegant, and responsive personal portfolio website with full-stack backend integration.

## Features

✨ **Modern Design**
- Clean, futuristic UI with smooth scroll animations
- Section fade-ins from the bottom when visible
- Custom color palette (Teal Cyan, Dark Gray, Charcoal Black)
- Poppins for headings, Inter for body text

🎨 **Sections**
- **Hero Section**: Animated text loop, social media icons, Download CV & Contact buttons
- **About Me**: Profile photo, bio, and technology highlights
- **Skills**: Animated progress bars grouped by categories (Frontend, Backend, Database, Tools)
- **Projects**: 6 project cards with hover effects and animations
- **Contact**: Contact form with backend API integration and MySQL database storage
- **Footer**: Minimal dark footer with social media icons

🌙 **Dark/Light Mode**
- Smooth theme transition
- Toggle button in navbar

⚡ **Backend Features**
- Express.js REST API
- MySQL database integration
- Contact form submissions stored in database
- Full CRUD operations for contacts
- Error handling and validation

📱 **Responsive**
- Fully responsive design
- Mobile-friendly navigation
- Sticky navbar with scroll detection

🚀 **Additional Features**
- Scroll-to-top floating button
- Smooth scrolling navigation
- Gradient buttons with hover effects
- Custom scrollbar styling

## Tech Stack

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React Icons** - Icon library

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MySQL** - Database
- **mysql2** - MySQL driver
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MySQL (v5.7 or higher)

### Installation

1. **Clone the repository** (or navigate to the project directory):
```bash
cd portfolio
```

2. **Install dependencies**:
```bash
npm install
```

3. **Set up the database**:
   - Make sure MySQL is running
   - Open MySQL command line or MySQL Workbench
   - Run the SQL file to create the database and tables:
   ```bash
   mysql -u root -p < backend/database/schema.sql
   ```
   Or manually execute the SQL commands from `backend/database/schema.sql`

4. **Configure environment variables**:
   - Create a `.env` file in the `backend/` directory
   - Copy the content from `backend/ENV_EXAMPLE.md` or use:
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=portfolio_db
   NODE_ENV=development
   ```

5. **Start the servers**:
   ```bash
   # Option 1: Start both together (recommended)
   npm run dev:all:backend
   
   # Option 2: Start separately
   npm run dev:backend    # Terminal 1 - Backend
   npm run dev            # Terminal 2 - Frontend
   
   # Option 3: Start individual servers
   npm run dev:backend    # Backend only
   npm run dev            # Frontend only
   ```

6. **Access the application**:
   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:5000`
   - API Health Check: `http://localhost:5000/api/health`

## Backend API Endpoints

### Contact Form
- `POST /api/contact` - Submit contact form
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "message": "Hello, I'm interested in working with you!"
  }
  ```

- `GET /api/contact` - Get all contacts (admin)
- `GET /api/contact/:id` - Get contact by ID
- `PATCH /api/contact/:id/status` - Update contact status
- `DELETE /api/contact/:id` - Delete contact

### Health Check
- `GET /api/health` - Server health check

## Database Schema

The database includes the following tables:

### contacts
- `id` - Primary key (auto-increment)
- `name` - Contact name
- `email` - Contact email
- `message` - Contact message
- `status` - Status enum (new, read, replied)
- `created_at` - Timestamp
- `updated_at` - Timestamp

### projects (Optional)
- For managing projects dynamically

### skills (Optional)
- For managing skills dynamically

## Project Structure

```
portfolio/
├── frontend/                 # Frontend React application
│   ├── public/
│   │   └── mohamedCV.pdf     # CV file
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Skills.jsx
│   │   │   ├── Projects.jsx  # Fetches from backend API
│   │   │   ├── Contact.jsx   # Connected to backend
│   │   │   ├── Footer.jsx
│   │   │   └── ...
│   │   ├── images/
│   │   │   ├── mogamed.jpg   # Profile image
│   │   │   └── image.png     # Project image
│   │   ├── utils/
│   │   │   └── api.js        # API utility functions
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js        # Vite config with API proxy
│   ├── tailwind.config.js
│   └── postcss.config.js
├── backend/                  # Backend Express API
│   ├── config/
│   │   └── database.js       # Database configuration
│   ├── controllers/
│   │   ├── contactController.js
│   │   ├── projectController.js
│   │   └── skillController.js
│   ├── routes/
│   │   ├── contactRoutes.js
│   │   ├── projectRoutes.js
│   │   └── skillRoutes.js
│   ├── database/
│   │   └── schema.sql        # Database schema
│   ├── middleware/
│   │   └── errorHandler.js
│   ├── index.js              # Server entry point
│   └── .env                  # Environment variables (create this)
├── package.json
└── README.md
```

## Customization

### Update Personal Information

1. **Hero Section** (`frontend/src/components/Hero.jsx`):
   - Change developer name
   - Update social media links
   - Update CV file name

2. **About Section** (`frontend/src/components/About.jsx`):
   - Profile image is already set
   - Update bio text
   - Modify technology tags

3. **Contact Section** (`frontend/src/components/Contact.jsx`):
   - Contact form is connected to backend
   - Update contact information display

### Database Configuration

Edit the `backend/.env` file to match your MySQL configuration:

```env
PORT=5000
DB_HOST=localhost
DB_USER=your_username
DB_PASSWORD=your_password
DB_NAME=portfolio_db
NODE_ENV=development
```

## Troubleshooting

### Database Connection Issues
1. Verify MySQL is running
2. Check database credentials in `.env`
3. Ensure database `portfolio_db` exists
4. Verify user permissions

### Port Already in Use
- Change `PORT` in `backend/.env` file
- Update Vite proxy in `frontend/vite.config.js` if backend port changes

### API Not Connecting
- Make sure backend server is running
- Check CORS configuration
- Verify API endpoint URLs

## License

This project is open source and available for personal use.

## Contact

For questions or suggestions, feel free to reach out!
