<div align="center">

# CivicEye

### AI-Powered Civic Issue Reporting System

**Detect. Report. Resolve. Build smarter cities.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-CivicEye-16a34a?style=for-the-badge&logo=vercel)](https://civic-eye-self.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github)](https://github.com/JoshuaEliazer/CivicEye)
[![API Docs](https://img.shields.io/badge/API-Swagger-009688?style=for-the-badge&logo=fastapi)](https://civiceye-ml.onrender.com/docs)

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-24-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-4-000000?logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-Python-009688?logo=fastapi&logoColor=white)
![YOLO](https://img.shields.io/badge/Ultralytics-YOLO26n-111F68?logo=ultralytics)
![Cloudinary](https://img.shields.io/badge/Cloudinary-Storage-3448C5?logo=cloudinary)
![Leaflet](https://img.shields.io/badge/Leaflet-Maps-199900?logo=leaflet&logoColor=white)

</div>

---

## Overview

CivicEye is an AI-powered full-stack web application designed to simplify the reporting and management of civic infrastructure issues. Citizens can upload photographic evidence, receive AI-assisted issue classification, mark the location on an interactive map and track their complaints. Administrators can review reports and manage their resolution lifecycle through a centralized dashboard.

The system combines a MERN application with a separate Python-based computer vision microservice using a custom fine-tuned Ultralytics YOLO26n object detection model.

## Live Links

| Service | Link |
| :--- | :--- |
| Live web application | [Launch CivicEye](https://civic-eye-self.vercel.app) |
| Express REST API | [Backend API](https://civiceye-backend-ni9o.onrender.com/) |
| Backend health | [Database connectivity](https://civiceye-backend-ni9o.onrender.com/api/health) |
| ML proxy health | [Backend-to-ML connectivity](https://civiceye-backend-ni9o.onrender.com/api/ml/health) |
| FastAPI ML service | [Model health](https://civiceye-ml.onrender.com/health) |
| Interactive API documentation | [Swagger UI](https://civiceye-ml.onrender.com/docs) |
| Source code | [GitHub repository](https://github.com/JoshuaEliazer/CivicEye) |

> **Hosting note:** Render free-tier services may take time to wake up after inactivity. The first API or AI prediction request may be slower than subsequent requests.

## Key Features

| Module | Capabilities |
| :--- | :--- |
| Authentication | User registration, login, JWT authentication and role-based access |
| AI detection | Image-based pothole, water leakage and garbage detection with confidence scores and bounding boxes |
| Civic reporting | Image evidence, issue category, description and geographic location |
| Interactive maps | Leaflet-based location selection and complaint visualization |
| Citizen dashboard | Complaint history, status tracking, search, filters and map/card views |
| Admin dashboard | Complaint review, management, status updates and analytics |
| Notifications | Complaint-related updates |
| Cloud storage | Persistent image storage using Cloudinary with protected backend retrieval |
| Health monitoring | Backend, database and ML service health endpoints |

## System Architecture

```mermaid
flowchart TD
    U[Citizen / Administrator] --> F[React + Vite + Leaflet<br/>Vercel]
    F -->|HTTPS REST API / JWT| B[Node.js + Express<br/>Render]
    B -->|Mongoose| D[(MongoDB Atlas)]
    B -->|Image storage| C[Cloudinary]
    B -->|Multipart image request| M[FastAPI ML Service<br/>Render]
    M --> Y[Custom YOLO26n Model]
    Y -->|Class / confidence / bounding boxes| M
    M -->|Prediction JSON| B
    B -->|API response| F
```

## Technology Stack

| Layer | Technologies |
| :--- | :--- |
| Frontend | React 18, Vite 8, Axios, Leaflet, React Leaflet, Lucide React |
| Backend | Node.js 24, Express.js, Mongoose, Multer, JWT, bcryptjs |
| Database | MongoDB Atlas; local MongoDB for development |
| AI / ML | Python, FastAPI, Ultralytics YOLO26n, PyTorch, OpenCV, Pillow |
| Image storage | Cloudinary; local storage provider for development |
| Deployment | Vercel, Render |
| DevOps | Git, GitHub, GitHub Actions CI configuration, Docker and Docker Compose configuration |

## AI Model

The ML microservice uses a custom fine-tuned YOLO26n checkpoint to identify civic issues from uploaded images.

| Class ID | Issue category |
| :---: | :--- |
| 0 | Pothole |
| 1 | Leakage |
| 2 | Garbage |

| Model configuration | Value |
| :--- | :--- |
| Architecture | Ultralytics YOLO26 |
| Variant | YOLO26n |
| Custom checkpoint | `ml-service/model/civiceye_yolo26n_v1.pt` |
| Confidence threshold | `0.50` |
| Uncertain threshold | `0.05` (current diagnostic setting) |
| Inference interface | FastAPI multipart image upload |
| Supported image formats | JPEG, PNG, WebP |

> **Model limitations:** AI predictions are advisory and may be incorrect, especially at low confidence. Model accuracy evaluation, dataset refinement and confidence calibration are ongoing. No validated accuracy or mAP figures are claimed.

## Application Workflow

1. Register or sign in to CivicEye.
2. Upload an image of a civic issue.
3. Obtain an AI-assisted classification and confidence score.
4. Review the suggested category and provide complaint details.
5. Select the issue location on the interactive map.
6. Submit the complaint; metadata is stored in MongoDB and image evidence in Cloudinary in the cloud deployment.
7. Track the complaint through the citizen dashboard.
8. Administrators review complaints and update their resolution status.

```mermaid
flowchart LR
    A[Submitted] --> B[Under Review]
    B --> C[In Progress]
    C --> D[Resolved]
    B --> E[Rejected]
    C --> E
```

## Repository Structure

```text
CivicEye/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   └── App.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── vercel.json
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   └── server.js
│   ├── test/
│   └── package.json
├── ml-service/
│   ├── model/
│   ├── main.py
│   └── requirements.txt
├── docs/
├── .github/workflows/
├── docker-compose.yml
└── README.md
```

## Local Development

### Prerequisites

- Git and Node.js 24.x
- Python compatible with the installed PyTorch and Ultralytics packages
- MongoDB running locally, or a MongoDB Atlas connection
- Custom model checkpoint (included in the repository)

### 1. Clone the repository

```bash
git clone https://github.com/JoshuaEliazer/CivicEye.git
cd CivicEye
```

### 2. Configure the backend

Create `backend/.env` with development settings. Replace the JWT placeholder with a securely generated random secret.

```dotenv
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/civiceye
JWT_SECRET=replace_with_a_secure_random_secret
JWT_EXPIRES_IN=7d
ML_SERVICE_URL=http://127.0.0.1:8000
ML_SERVICE_TIMEOUT_MS=120000
CORS_ORIGIN=http://localhost:5173
STORAGE_TYPE=local
```

In terminal 1, from the repository root:

```bash
cd backend
npm ci
npm run dev
```

### 3. Start the ML service

In terminal 2, from the repository root (Windows PowerShell):

```powershell
cd ml-service
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
$env:MODEL_PATH = "model/civiceye_yolo26n_v1.pt"
$env:CONFIDENCE_THRESHOLD = "0.50"
$env:UNCERTAIN_THRESHOLD = "0.05"
python -m uvicorn main:app --host 127.0.0.1 --port 8000
```

On macOS/Linux, activate with `source .venv/bin/activate` and use `export` for environment variables.

### 4. Start the frontend

Create `frontend/.env`:

```dotenv
VITE_API_URL=http://localhost:5000/api
```

In terminal 3, from the repository root:

```bash
cd frontend
npm ci
npm run dev
```

| Local service | Address |
| :--- | :--- |
| Frontend | http://localhost:5173 |
| Backend | http://localhost:5000 |
| ML service | http://localhost:8000 |
| ML Swagger UI | http://localhost:8000/docs |

## API Reference

Selected verified service endpoints and application routes:

| Method | Service | Endpoint | Purpose |
| :--- | :--- | :--- | :--- |
| GET | Express | `/` | API information |
| GET | Express | `/api/health` | Backend and database health |
| GET | Express | `/api/ml/health` | ML connectivity |
| POST | Express | `/api/auth/login` | User authentication |
| GET | Express | `/api/complaints/:id` | Complaint details (authorized access) |
| GET | Express | `/api/complaints/:id/image` | Protected complaint image |
| GET | FastAPI | `/health` | Model availability and configuration |
| POST | FastAPI | `/predict` | Image inference |
| GET | FastAPI | `/docs` | Interactive API documentation |

Example direct inference request:

```bash
curl -X POST -F "file=@issue.jpg" https://civiceye-ml.onrender.com/predict
```

## Cloud Deployment

| Component | Platform | Configuration |
| :--- | :--- | :--- |
| Frontend | Vercel | Root: `frontend`; build: `npm run build`; output: `dist` |
| Backend | Render | Root: `backend`; build: `npm ci`; start: `npm start` |
| ML service | Render | Root: `ml-service`; FastAPI/Uvicorn; CPU inference |
| Database | MongoDB Atlas | Database: `civiceye` |
| Images | Cloudinary | Authenticated image storage |

Frontend production environment:

```dotenv
VITE_API_URL=https://civiceye-backend-ni9o.onrender.com/api
```

Backend production configuration uses `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `NODE_ENV`, `ML_SERVICE_URL`, `ML_SERVICE_TIMEOUT_MS`, `CORS_ORIGIN`, `STORAGE_TYPE` and the three Cloudinary credentials (`CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`). Set `STORAGE_TYPE=cloudinary` for cloud storage and restrict `CORS_ORIGIN` to the deployed frontend origin.

Never commit credentials or place backend secrets in Vite environment variables.

## Testing and Validation

```bash
# Backend (from backend/; use an isolated test database)
npm ci
npm audit
npm test

# Frontend (from frontend/)
npm ci
npm audit
npm run build
```

### Deployment validation status

- [x] Frontend production build and cloud API URL verification
- [x] Frontend and backend npm audits reported zero vulnerabilities at deployment verification
- [x] MongoDB Atlas connectivity and database ping
- [x] Backend-to-ML service connectivity
- [x] Custom YOLO26n checkpoint loading
- [x] Standalone Cloudinary upload, retrieval and deletion tests
- [x] Frontend deployment and service connectivity
- [ ] Comprehensive end-to-end regression testing
- [ ] Real-world model accuracy evaluation and calibration

## Security

The application includes JWT authentication, role-based authorization, password hashing, upload validation, rate limiting, security headers, configurable CORS and authenticated cloud image storage. Further production hardening includes restricted Atlas network access, ML endpoint protection, proxy configuration review and eliminating authentication tokens from image URLs. A clean dependency audit is not a guarantee of application security.

## Sustainable Development Goals

| SDG | Alignment |
| :--- | :--- |
| **SDG 11 — Sustainable Cities and Communities** | Primary goal: smarter civic issue reporting and infrastructure management |
| SDG 9 — Industry, Innovation and Infrastructure | AI-assisted infrastructure monitoring |
| SDG 6 — Clean Water and Sanitation | Reporting water leakage |
| SDG 12 — Responsible Consumption and Production | Reporting unmanaged waste |

## Future Enhancements

- Expand and balance the training dataset with diverse real-world civic issue images.
- Evaluate precision, recall, mAP and per-class confusion matrices.
- Improve low-confidence prediction handling and human verification.
- Strengthen cloud security, monitoring and service reliability.
- Explore duplicate complaint detection and geographic issue prioritization.
- Extend municipal integration and resolution analytics.

## Contributing

Fork the repository, create a feature branch, test your changes and submit a pull request. Do not include secrets, private citizen data or unnecessary generated files.

## Acknowledgements

Built using React, Express, MongoDB, FastAPI, Ultralytics, Leaflet, Cloudinary, Vercel and Render.

---

<div align="center">

**CivicEye — Empowering citizens through AI and technology.**

[Live Application](https://civic-eye-self.vercel.app) · [Source Code](https://github.com/JoshuaEliazer/CivicEye) · [API Documentation](https://civiceye-ml.onrender.com/docs)

</div>
