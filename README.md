# 🔐 CipherVerse

> A futuristic cyberpunk-inspired Caesar Cipher web application for encoding and decoding secret messages.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-5.3-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?logo=tailwindcss)
![Node](https://img.shields.io/badge/Node-20+-339933?logo=node.js)
![License](https://img.shields.io/badge/license-MIT-green)

---

## 🌟 Features

- **Encode Messages** — Transform plaintext into ciphertext using the Caesar Cipher algorithm
- **Decode Messages** — Decode encrypted text by providing the correct shift key
- **Brute Force** — Try all 25 possible shift values to crack any Caesar Cipher
- **Live Preview** — See text transform in real-time as you adjust the shift
- **Interactive Cipher Wheel** — Visual display showing letter mappings
- **Operation History** — Automatically saves all operations locally
- **Export Text** — Download results as `.txt` files
- **Dark Mode** — Beautiful cyberpunk dark theme
- **Responsive Design** — Works on desktop, tablet, and mobile
- **Accessibility** — ARIA labels, keyboard navigation, semantic HTML

## 🖥️ Tech Stack

### Frontend
| Technology | Purpose |
|-----------|---------|
| React 18 | UI framework |
| Vite 5 | Build tool & dev server |
| Tailwind CSS 3 | Utility-first styling |
| Framer Motion 11 | Animations & transitions |
| React Router 6 | Client-side routing |
| Axios | HTTP client |

### Backend
| Technology | Purpose |
|-----------|---------|
| Node.js 20+ | Runtime |
| Express 4 | Web framework |
| Mongoose 8 | MongoDB ODM |
| Helmet | Security headers |
| CORS | Cross-origin support |
| Morgan | HTTP logging |

## 📁 Project Structure

```
cipherverse/
├── frontend/                    # React + Vite application
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/         # Navbar, Footer
│   │   │   ├── playground/     # CipherWheel, HistoryPanel
│   │   │   ├── sections/       # Hero, Features, HowItWorks, LivePlayground, Educational
│   │   │   └── ui/             # GlassCard, LoadingScreen, FloatingParticles
│   │   ├── hooks/              # useCipher, useHistory
│   │   ├── utils/              # caesarCipher, storage
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
├── backend/                     # Express API server
│   ├── src/
│   │   ├── controllers/        # cipherController.js
│   │   ├── db/                 # connection.js
│   │   ├── middleware/         # errorHandler.js
│   │   ├── models/            # History.js
│   │   ├── routes/            # cipher.js
│   │   └── utils/             # caesarCipher.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── tests/                       # Test suites
│   ├── unit/                   # Unit tests
│   └── integration/            # API integration tests
├── .gitignore
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** v20 or higher
- **npm** v9 or higher (or pnpm, yarn, bun)
- **MongoDB** (optional — the app works with in-memory fallback)

### Local Setup

#### 1. Clone the repository

```bash
git clone https://github.com/yourusername/cipherverse.git
cd cipherverse
```

#### 2. Install frontend dependencies

```bash
cd frontend
npm install
```

#### 3. Install backend dependencies

```bash
cd ../backend
npm install
```

#### 4. Configure environment variables

```bash
cp .env.example .env
```

Edit `.env` and update the values:

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | API server port | `5000` |
| `NODE_ENV` | Environment mode | `development` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/cipherverse` |
| `CORS_ORIGIN` | Allowed CORS origin | `http://localhost:3000` |
| `RATE_LIMIT_WINDOW_MS` | Rate limiting window (ms) | `900000` |
| `RATE_LIMIT_MAX` | Max requests per window | `100` |

> **Note:** If MongoDB is not available, the app will still function with in-memory storage. Only the API history persistence requires the database.

#### 5. Start the backend server

```bash
cd backend
npm run dev
```

The API server starts at **http://localhost:5000**.

#### 6. Start the frontend development server

```bash
cd frontend
npm run dev
```

The frontend starts at **http://localhost:3000**.

## 🧪 Testing

### Run unit tests

```bash
cd frontend
npm test
```

### Run integration tests

```bash
cd backend
npm test
```

### Test coverage includes

- Caesar Cipher encoding/decoding logic
- Character shifting with wrapping
- Brute-force decoding
- Shift validation
- API endpoints (encode, decode, brute-force)
- Error handling (validation, 404, rate limiting)
- History management

## 🛠️ API Reference

### Base URL

```
http://localhost:5000/api
```

### Health Check

```
GET /api/health
```

Returns server status and environment info.

### Encode

```
POST /api/cipher/encode
Content-Type: application/json

{
  "text": "HELLO WORLD",
  "shift": 3
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "input": "HELLO WORLD",
    "output": "KHOOR ZRUOG",
    "shift": 3,
    "type": "encode",
    "timestamp": "2024-01-01T00:00:00.000Z"
  }
}
```

### Decode

```
POST /api/cipher/decode
Content-Type: application/json

{
  "text": "KHOOR ZRUOG",
  "shift": 3
}
```

### Brute Force

```
POST /api/cipher/brute-force
Content-Type: application/json

{
  "text": "KHOOR"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "input": "KHOOR",
    "results": [
      { "shift": 1, "text": "JGNNQ" },
      { "shift": 2, "text": "IFMMP" },
      { "shift": 3, "text": "HELLO" },
      ...
    ],
    "count": 25
  }
}
```

### Get History

```
GET /api/cipher/history?page=1&limit=20&type=encode
```

### Delete History

```
DELETE /api/cipher/history/:id
DELETE /api/cipher/history
```

## 🌐 Deployment

### Frontend — Netlify

1. Push the `frontend/` directory to a new repository
2. In Netlify, connect the repository
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Add environment variable: `VITE_API_URL=https://your-api.herokuapp.com/api`

### Frontend — GitHub Pages

```bash
cd frontend
npm run build
npm install -g gh-pages
gh-pages -d dist
```

### Backend — Heroku / Render / Railway

1. Push the project to a Git repository
2. Set the start command to: `cd backend && npm start`
3. Configure environment variables (see `.env.example`)
4. Add a MongoDB Atlas connection string to `MONGODB_URI`

### Docker (Coming Soon)

```bash
docker build -t cipherverse .
docker run -p 5000:5000 -p 3000:3000 cipherverse
```

## 🔒 Security

- **Helmet** for HTTP security headers
- **Rate limiting** (100 requests per 15 minutes per IP)
- **Input validation** on all API endpoints
- **Request body size limits** (10kb)
- **CORS** restricted to allowed origins
- **No sensitive data** in client-side code

> **⚠️ Security Note:** The Caesar Cipher is a historical encryption method and is NOT secure for modern communications. This project is for **educational purposes only**.

## 🧠 Educational Value

CipherVerse serves as an excellent learning tool for:

- Understanding symmetric encryption fundamentals
- Learning about substitution ciphers
- Exploring cryptanalysis through brute-force attacks
- Recognizing the evolution of cryptography
- Appreciating why modern encryption is essential

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Julius Caesar for inventing the cipher
- The React, Vite, and Tailwind CSS communities
- Framer Motion for beautiful animations
- All contributors and users of CipherVerse

---

<p align="center">
  Built with ❤️ and a lot of ☕
  <br>
  <a href="#features">Features</a> •
  <a href="#getting-started">Getting Started</a> •
  <a href="#api-reference">API</a> •
  <a href="#deployment">Deployment</a>
</p>
