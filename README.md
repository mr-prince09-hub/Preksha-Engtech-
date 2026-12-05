# Preksha Engtech

Industrial CNC Turning & VMC Machining Services and Precision Component Job Work website and backend API.

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, Lucide React, React Router
- **Backend**: Node.js, Express, MongoDB (Mongoose), Multer, Cors, Dotenv

## Project Structure

```
preksha-technoturn/
├── client/          # React frontend application
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   ├── layouts/
│   │   ├── pages/
│   │   └── routes/
│   └── package.json
├── server/          # Express API server
│   ├── config/      # Database configuration
│   ├── controllers/ # Request handlers
│   ├── models/      # Mongoose models
│   ├── routes/      # API routes
│   ├── server.js    # Entry point
│   └── package.json
├── package.json     # Root workspace configuration
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- MongoDB instance running locally or via connection URI

### Installation

Install dependencies for both client and server:
```bash
npm run install-all
```

Or install separately:
```bash
cd client && npm install
cd ../server && npm install
```

### Running the Application

- Run client dev server:
  ```bash
  npm run client
  ```
- Run server API:
  ```bash
  npm run server
  ```

### API Endpoints

- **Contacts**: `/api/contacts` (GET, POST)
- **Quotes**: `/api/quotes` (GET, POST)
- **Products**: `/api/products` (GET, POST, PUT, DELETE)
- **Blog**: `/api/blog` (GET, POST, PUT, DELETE, GET by slug `/api/blog/slug/:slug`)
