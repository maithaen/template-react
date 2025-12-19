# 🚀 Full-Stack React + GoFiber Template

<div align="center">

![React](https://img.shields.io/badge/React-18+-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Go](https://img.shields.io/badge/Go-1.21+-00ADD8?style=for-the-badge&logo=go&logoColor=white)
![Fiber](https://img.shields.io/badge/Fiber-v2-00ACD7?style=for-the-badge&logo=go&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-7.0+-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge&logo=docker&logoColor=white)

A modern, production-ready full-stack template with React + TypeScript frontend and GoFiber + MongoDB backend.

**[Demo](https://github.com/maithaen)** · **[Documentation](#documentation)** · **[Quick Start](#quick-start)** · **[Report Bug](https://github.com/maithaen/template-react/issues)**

</div>

---

## ✨ Features

### Frontend

- ⚛️ **React 18+** with TypeScript
- 🎨 **shadcn/ui** - Beautiful, accessible components
- 📦 **Zustand** - Lightweight state management
- 🌐 **i18n** - Multi-language support (English & Lao)
- 🌙 **Theme Toggle** - Light/Dark mode with next-themes
- 📱 **Responsive Sidebar** - Collapsible navigation
- ⚡ **Vite** - Lightning-fast development

### Backend

- 🚀 **GoFiber** - Express-inspired web framework
- 🍃 **MongoDB** - NoSQL database with official Go driver
- 🔐 **JWT Authentication** - Secure API endpoints
- 📝 **RESTful API** - Clean API design
- 🔄 **CORS** - Cross-origin resource sharing

### DevOps

- 🐳 **Docker** - Multi-stage builds for production
- 🔧 **Docker Compose** - One-command deployment
- 🧪 **Testing** - Jest + React Testing Library + Go tests
- 🚀 **GitHub Actions** - CI/CD pipeline

---

## 📁 Project Structure

```
template-react/
├── frontend/                   # React + TypeScript frontend
│   ├── src/
│   │   ├── components/         # React components
│   │   │   ├── ui/            # shadcn/ui components
│   │   │   ├── layout/        # Layout components
│   │   │   └── common/        # Shared components
│   │   ├── hooks/             # Custom React hooks
│   │   ├── lib/               # Utility functions
│   │   ├── store/             # Zustand stores
│   │   ├── locales/           # i18n translations
│   │   ├── types/             # TypeScript types
│   │   └── pages/             # Page components
│   ├── public/                # Static assets
│   ├── Dockerfile             # Frontend Docker config
│   └── package.json
├── backend/                    # GoFiber backend
│   ├── cmd/
│   │   └── server/            # Application entry point
│   ├── internal/
│   │   ├── config/            # Configuration
│   │   ├── database/          # MongoDB connection
│   │   ├── handlers/          # HTTP handlers
│   │   ├── middleware/        # Custom middleware
│   │   ├── models/            # Data models
│   │   ├── routes/            # API routes
│   │   └── utils/             # Utilities
│   ├── Dockerfile             # Backend Docker config
│   └── go.mod
├── docker-compose.yml          # Docker orchestration
├── setup.sh                    # CLI setup script (Unix)
├── setup.ps1                   # CLI setup script (Windows)
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ and **npm** 9+
- **Go** 1.21+
- **MongoDB** 7.0+ (or use Docker)
- **Docker** & **Docker Compose** (optional)

### Option 1: Using CLI Setup Script

#### Unix/Linux/macOS

```bash
# Clone the repository
git clone https://github.com/maithaen/template-react.git my-project
cd my-project

# Run setup script
chmod +x setup.sh
./setup.sh --name "my-project" --author "your-name"
```

#### Windows (PowerShell)

```powershell
# Clone the repository
git clone https://github.com/maithaen/template-react.git my-project
cd my-project

# Run setup script
.\setup.ps1 -Name "my-project" -Author "your-name"
```

### Option 2: Manual Setup

#### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

#### Backend Setup

```bash
cd backend
go mod download
cp .env.example .env
go run cmd/server/main.go
```

### Option 3: Docker Setup

```bash
# Development
docker-compose up -d

# Production
docker-compose -f docker-compose.prod.yml up -d
```

---

## 🔧 Configuration

### Environment Variables

#### Frontend (`.env`)

```env
VITE_API_URL=http://localhost:8080/api
VITE_APP_NAME=My App
```

#### Backend (`.env`)

```env
# Server
PORT=8080
ENV=development

# MongoDB
MONGO_URI=mongodb://localhost:27017
MONGO_DB_NAME=myapp

# JWT
JWT_SECRET=your-super-secret-key
JWT_EXPIRES_IN=24h

# CORS
CORS_ORIGINS=http://localhost:5173
```

---

## 📡 API Documentation

### Base URL

```
http://localhost:8080/api
```

### Authentication

#### Register

```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "id": "65a1b2c3d4e5f6g7h8i9j0",
    "name": "John Doe",
    "email": "john@example.com",
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

#### Login

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "user": {
      "id": "65a1b2c3d4e5f6g7h8i9j0",
      "name": "John Doe",
      "email": "john@example.com"
    }
  }
}
```

### Users

#### Get All Users (Protected)

```http
GET /api/users
Authorization: Bearer <token>
```

#### Get User by ID (Protected)

```http
GET /api/users/:id
Authorization: Bearer <token>
```

#### Update User (Protected)

```http
PUT /api/users/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Jane Doe"
}
```

#### Delete User (Protected)

```http
DELETE /api/users/:id
Authorization: Bearer <token>
```

---

## 🧪 Testing

### Frontend Tests

```bash
cd frontend
npm run test
npm run test:coverage
```

### Backend Tests

```bash
cd backend
go test ./...
go test -cover ./...
```

---

## 🐳 Docker

### Development

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Production

```bash
# Build and start
docker-compose -f docker-compose.prod.yml up -d --build

# Stop
docker-compose -f docker-compose.prod.yml down
```

### Services

| Service  | Port  | Description              |
| -------- | ----- | ------------------------ |
| Frontend | 5173  | React development server |
| Backend  | 8080  | GoFiber API server       |
| MongoDB  | 27017 | Database                 |

---

## 🌐 Internationalization (i18n)

### Supported Languages

- 🇺🇸 English (en)
- 🇱🇦 Lao (lo)

### Adding a New Language

1. Create a new file in `frontend/src/locales/`
2. Add translations following the existing structure
3. Update `frontend/src/lib/i18n.ts`

---

## 🎨 Theming

### Available Themes

- ☀️ Light Mode
- 🌙 Dark Mode
- 🖥️ System (follows OS preference)

### Customizing Colors

Edit `frontend/src/index.css` to customize the color palette:

```css
@layer base {
  :root {
    --primary: 222.2 47.4% 11.2%;
    --primary-foreground: 210 40% 98%;
    /* ... */
  }

  .dark {
    --primary: 210 40% 98%;
    --primary-foreground: 222.2 47.4% 11.2%;
    /* ... */
  }
}
```

---

## 🔐 Security

- JWT-based authentication
- Password hashing with bcrypt
- CORS configuration
- Rate limiting
- Input validation
- HTTP-only cookies (optional)

---

## 📦 Tech Stack

### Frontend

| Technology   | Version | Purpose              |
| ------------ | ------- | -------------------- |
| React        | 18.2+   | UI Library           |
| TypeScript   | 5.0+    | Type Safety          |
| Vite         | 5.0+    | Build Tool           |
| Zustand      | 4.4+    | State Management     |
| shadcn/ui    | latest  | UI Components        |
| next-themes  | 0.2+    | Theme Toggle         |
| i18next      | 23+     | Internationalization |
| Tailwind CSS | 3.4+    | Styling              |

### Backend

| Technology | Version | Purpose        |
| ---------- | ------- | -------------- |
| Go         | 1.21+   | Language       |
| Fiber      | v2      | Web Framework  |
| MongoDB    | 7.0+    | Database       |
| JWT        | latest  | Authentication |

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👤 Author

**maithaen**

- GitHub: [@maithaen](https://github.com/maithaen)

---

## ⭐ Show Your Support

Give a ⭐️ if this project helped you!

---

<div align="center">
  <sub>Built with ❤️ by <a href="https://github.com/maithaen">maithaen</a></sub>
</div>
