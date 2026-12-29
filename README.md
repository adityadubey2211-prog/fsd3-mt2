# Campus Lost and Found Portal

A full-stack MERN application for reporting, browsing, searching, filtering, and updating lost or found items on campus.

## Student Details

- Name: Aditya Dubey
- Roll Number: 2500320100081

## Technology Stack

- React.js with Vite
- Node.js and Express.js
- SQLite

## Mandatory Folder Structure

```text
fsd3-mt2/
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       ├── main.jsx
│       └── index.css
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   └── server.js
└── README.md
```

## Local Setup

### 1. SQLite database

SQLite needs no separate database server. The backend automatically creates `campus_lost_found.db` and the `items` table.

### 2. Backend

```powershell
cd backend
Copy-Item .env.example .env
npm install
npm run dev
```

Update `SQLITE_DB_PATH` in `backend/.env` if needed. The backend runs at `http://localhost:5000`.

### 3. Frontend

Open another terminal:

```powershell
cd frontend
Copy-Item .env.example .env
npm install
npm run dev
```

The frontend runs at `http://localhost:5173`.

For local development, the Vite configuration proxies `/api` requests to the backend. If a frontend environment file is used, set:

```text
VITE_API_URL=http://localhost:5000/api
```

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/items` | Create an item report |
| GET | `/api/items` | Get all reports with optional search, type, and category filters |
| GET | `/api/items/:id` | Get one item |
| PUT | `/api/items/:id` | Update item details or status |
| DELETE | `/api/items/:id` | Delete an item |
| GET | `/api/dashboard` | Get report statistics |

New reports are always created with the `Open` status.

## Render Deployment

### Backend

1. Create a Render Web Service from the repository.
2. Set the root directory to `backend`.
3. Set build command to `npm install`.
4. Set start command to `npm start`.
5. Add environment variables:
   - `SQLITE_DB_PATH=./campus_lost_found.db`
   - `FRONTEND_URL=<your deployed frontend URL>`

### Frontend

1. Create a Render Static Site from the repository.
2. Set the root directory to `frontend`.
3. Set build command to `npm install && npm run build`.
4. Set publish directory to `dist`.
5. Add `VITE_API_URL=<your deployed backend URL>/api`.

## Security

Do not commit `node_modules`, `.env` files, SQLite database files, or other secrets. Environment variable examples are provided instead.

## Deployed Frontend

- Vercel: https://frontend-henna-five-tntdne5rxp.vercel.app
