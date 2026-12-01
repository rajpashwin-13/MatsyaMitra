# MatsyaMitra

**An AI-assisted platform for small-scale fish vendors.**

MatsyaMitra is a project developed by Team NEXORA to help small-scale fish vendors manage their daily business activities through a mobile application.

The application focuses on simplifying purchase recording and inventory management, with plans to introduce sales tracking, customer ordering and AI-assisted business insights.

## Features

- Vendor registration and OTP-based login
- Mobile dashboard
- Fish catalogue with English, Kannada and Tulu names
- Fish purchase recording
- Automatic purchase calculations
- Vendor-specific inventory management
- Session-based authentication

## Tech Stack

| Component | Technology |
|---|---|
| Mobile Application | React Native, Expo |
| Backend | Python, Flask |
| Database | MySQL |
| API | REST API |

## Project Structure

```text
MatsyaMitra/
│
├── backend/
│   ├── routes/
│   ├── app.py
│   ├── database.py
│   └── requirements.txt
│
├── mobile/
│   ├── App.js
│   └── ...
│
├── database/
│   └── schema.sql
│
├── .gitignore
└── README.md
```

*The structure above is a simplified overview.*

## Running the Project

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd MatsyaMitra
```

### 2. Set up the backend

```bash
cd backend
python -m venv venv
```

Activate the environment:

**Windows:**
```powershell
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file inside the backend folder with your local MySQL configuration.

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=matsyamitra
DB_PORT=3306
DEV_OTP_ENABLED=true
```

Start the Flask server:

```bash
python app.py
```

### 3. Set up the mobile application

Open another terminal:

```bash
cd mobile
npm install
```

Update the API base URL in `App.js` with your computer's local IP address:

```javascript
const API_BASE = "http://YOUR_LOCAL_IP:5000";
```

Start Expo:

```bash
npx expo start
```

Open the project using Expo Go on your Android device.

Make sure your phone and computer are connected to the same Wi-Fi network.

## Current Development Status

The current prototype includes vendor authentication, purchase recording, fish catalogue and inventory management.

Features such as customer ordering, sales and expense tracking, delivery integration and AI-based recommendations are planned for future development.

## Team

**Team NEXORA**

Developed as a student project at AJ Institute of Engineering and Technology (AJIET), Mangaluru.

---

*This project is currently under development.*