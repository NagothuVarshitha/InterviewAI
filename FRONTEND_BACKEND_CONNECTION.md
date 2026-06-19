# InterviewAI Frontend-Backend Connection Guide

## Overview

The React frontend communicates with the FastAPI backend using **Axios**, a simple HTTP client library. This guide explains how data flows from the frontend to the backend and vice versa.

---

## Folder Structure

```
frontend/
├── src/
│   ├── components/
│   │   └── Navbar.js          # Navigation bar with links
│   ├── pages/
│   │   ├── Home.js            # Landing page
│   │   ├── Login.js           # User login form
│   │   ├── Register.js        # User registration form
│   │   ├── Dashboard.js       # User dashboard
│   │   └── UploadResume.js    # Resume upload page
│   ├── services/
│   │   ├── api.js             # Axios instance with interceptors
│   │   ├── authService.js     # Auth API functions
│   │   └── resumeService.js   # Resume API functions
│   ├── utils/
│   │   └── auth.js            # JWT token utilities
│   └── styles/
│       └── styles.css         # Simple CSS styling
├── .env.example               # Example environment variables
└── package.json               # Dependencies and scripts
```

---

## File Purposes (Beginner-Friendly)

### `frontend/src/services/api.js`
- **Purpose**: Creates an Axios instance (HTTP client) configured to talk to the backend.
- **Key features**:
  - Base URL set to `http://127.0.0.1:8000`
  - Adds JWT token to every request automatically via `interceptors.request.use()`
  - Handles 401 errors when token is invalid

### `frontend/src/services/authService.js`
- **Purpose**: Wraps auth API calls.
- **Functions**:
  - `registerUser(data)` → POST `/api/auth/register`
  - `loginUser(data)` → POST `/api/auth/login`

### `frontend/src/services/resumeService.js`
- **Purpose**: Wraps resume upload API calls.
- **Functions**:
  - `uploadResume(formData)` → POST `/api/resumes/upload`

### `frontend/src/utils/auth.js`
- **Purpose**: Stores and retrieves JWT tokens from browser storage.
- **Functions**:
  - `setToken(token)` → Save token to localStorage
  - `getToken()` → Retrieve token from localStorage
  - `clearToken()` → Remove token from localStorage

### `frontend/src/pages/Login.js`
- **Purpose**: Login form that calls the backend.
- **Flow**:
  1. User enters email and password
  2. Click "Login" → calls `loginUser()`
  3. Backend responds with JWT token
  4. Token is saved via `setToken()`
  5. User redirected to dashboard

### `frontend/src/pages/Register.js`
- **Purpose**: Registration form for new users.
- **Flow**:
  1. User enters email, password, full name
  2. Click "Register" → calls `registerUser()`
  3. Backend creates user record
  4. User redirected to login

### `frontend/src/pages/UploadResume.js`
- **Purpose**: Resume file upload.
- **Flow**:
  1. User selects PDF file
  2. Click "Upload" → calls `uploadResume()`
  3. Backend extracts text from PDF
  4. Extracted text shown on page

---

## Frontend-Backend Communication Flow

```
┌─────────────┐                         ┌──────────────┐
│   React     │                         │   FastAPI    │
│  Frontend   │                         │   Backend    │
└─────────────┘                         └──────────────┘
      │                                       │
      │  1. User fills login form             │
      │                                       │
      │  2. Click "Login" button              │
      │     ↓                                 │
      │  3. React calls loginUser()           │
      │     ↓                                 │
      │  4. Axios POST /api/auth/login        │
      ├──────────────────────────────────────→│
      │                                       │ 5. FastAPI receives request
      │                                       │ 6. Validates email/password
      │                                       │ 7. Creates JWT token
      │                                       │ 8. Returns token in JSON
      │                           {"access_token": "xyz...", "token_type": "bearer"}
      │←──────────────────────────────────────┤
      │ 9. React saves token via setToken()   │
      │ 10. Axios automatically adds token    │
      │     to future requests                │
      │                                       │
```

---

## How Axios Interceptors Work

### Request Interceptor (adds JWT token)
```javascript
api.interceptors.request.use((config) => {
  const token = getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})
```

**What happens**:
- Every request to the backend automatically includes the JWT token
- Backend can verify the token and know which user is requesting

### Response Interceptor (handles errors)
```javascript
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token is invalid or expired
      // In a real app, clear token and redirect to login
    }
    return Promise.reject(error)
  }
)
```

---

## How JWT Token is Handled

### 1. After Login
```javascript
const response = await loginUser({ email, password })
const token = response.data.access_token  // e.g., "eyJhbGc..."
setToken(token)  // Save to localStorage
```

### 2. On Future Requests
```javascript
// Axios automatically adds:
// Authorization: Bearer eyJhbGc...
```

### 3. Backend Validates Token
- FastAPI checks the token is valid
- If valid, proceeds with the request
- If invalid/expired, returns 401 Unauthorized

---

## Common API Endpoints (Backend → Frontend)

### Registration
```
POST /api/auth/register
Request:  { email, password, full_name }
Response: { id, email, full_name }
Status:   201 Created
```

### Login
```
POST /api/auth/login
Request:  { email, password }
Response: { access_token, token_type }
Status:   200 OK
```

### Resume Upload
```
POST /api/resumes/upload
Request:  multipart/form-data with file
Response: { filename, extracted_text }
Status:   200 OK
Authorization: Bearer <token>
```

---

## How to Setup Locally

### 1. Backend (FastAPI)
```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env
# Edit .env with your MySQL credentials and SECRET_KEY
python -m backend.app.init_db
uvicorn backend.app.main:app --reload
```

### 2. Frontend (React)
```powershell
cd frontend
npm install
copy .env.example .env.local
# .env.local already has correct URL for local development
npm start
```

### 3. Verify Connection
- Frontend opens at `http://localhost:3000`
- Try Register → should create user in MySQL
- Try Login → should receive JWT token
- Try Upload Resume → should upload to backend

---

## How State Management Works in React

### Using `useState()` Hook

```javascript
const [email, setEmail] = useState('')
const [loading, setLoading] = useState(false)

// User types in input → setEmail updates state
<input value={email} onChange={e => setEmail(e.target.value)} />

// Button click → setLoading(true) shows "Loading..." message
<button disabled={loading}>{loading ? 'Loading...' : 'Submit'}</button>
```

### State Flow
1. User action (typing, clicking)
2. React state updates
3. Component re-renders
4. UI displays new state

---

## Error Handling (Interview Explanation)

### Backend Error Response (401 Unauthorized)
```json
{ "detail": "Invalid credentials" }
```

### Frontend Catches Error
```javascript
catch (err) {
  const errorMsg = err.response?.data?.detail || 'Failed'
  setMessage(errorMsg)  // Show error to user
}
```

---

## Why This Architecture?

- **Separation of Concerns**: Frontend handles UI, backend handles data
- **Reusability**: Service functions can be called from any page
- **Maintainability**: Centralized API config makes changes easy
- **Security**: Tokens are stored and validated on both sides
- **Scalability**: Easy to add new endpoints and pages

---

## Interview-Friendly Summary

1. **Frontend** (React) is the user interface
2. **Backend** (FastAPI) stores data and processes business logic
3. **Axios** is the HTTP client used to communicate
4. **JWT** is a secure token that proves the user is authenticated
5. **Interceptors** automatically add the token to requests
6. **localStorage** keeps the token in the browser between page refreshes

---

## Next Steps (Optional Features)

- Add a logout button that clears the token
- Add protected routes so users must login to see dashboard
- Fetch and display user profile on dashboard
- Add form validation on frontend before sending to backend
- Handle token refresh when it expires
