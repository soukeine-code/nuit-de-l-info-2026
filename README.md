# MUSEUM 2046 - Nuit de l'Info 2026

React + Vite frontend, Django REST Framework backend, PostgreSQL in production (SQLite locally).

## Run locally
```bash
# Backend
cd backend
python -m venv venv
# Windows: venv\Scripts\activate   |   macOS/Linux: source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env              # Windows: copy .env.example .env
python manage.py makemigrations museum
python manage.py migrate
python manage.py seed_museum
python manage.py createsuperuser
python manage.py runserver        # http://127.0.0.1:8000/api/  and  /admin/

# Frontend (second terminal)
cd frontend
npm install
cp .env.example .env              # Windows: copy .env.example .env
npm run dev                       # http://localhost:5173
```

## API
- `GET /api/categories/` and `/api/categories/<slug>/`
- `GET /api/achievements/?category=<slug>&q=<text>&fictional=true|false&featured=true`
- `GET /api/achievements/<slug>/`

Years 2006-2026 are real; 2027-2046 are automatically flagged `is_fictional`.

## Deploy
- **PostgreSQL**: create a database on Render (or Neon) and copy its URL.
- **Django on Render** (Web Service, root `backend`): build `./build.sh`, start `gunicorn config.wsgi`.
  Env vars: `SECRET_KEY`, `DEBUG=False`, `DATABASE_URL`, `ALLOWED_HOSTS=<your>.onrender.com`,
  `CORS_ALLOWED_ORIGINS=https://<your-app>.vercel.app`, `CSRF_TRUSTED_ORIGINS=https://<your>.onrender.com`.
  Commit `museum/migrations/` first, since the build runs `migrate`.
- **React on Vercel** (root `frontend`, framework Vite): env var `VITE_API_URL=https://<your>.onrender.com/api`.
