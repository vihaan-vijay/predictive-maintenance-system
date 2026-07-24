# Predictive Maintenance Management System (PMMS) 🛠️⚡

![Industry 4.0](https://img.shields.io/badge/Industry%204.0-Smart%20Manufacturing-blue.svg)
![Python](https://img.shields.io/badge/Python-3.10+-3776AB.svg?logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-009688.svg?logo=fastapi&logoColor=white)
![React](https://img.shields.io/badge/React-18+-61DAFB.svg?logo=react&logoColor=black)
![Scikit-Learn](https://img.shields.io/badge/Scikit--Learn-Machine%20Learning-F7931E.svg?logo=scikitlearn&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green.svg)

An Industry 4.0 full-stack web application designed for maintenance engineers to monitor industrial machinery health, predict potential equipment failures before they occur, analyze operating telemetry, and receive prescriptive maintenance recommendations.

---

## 📌 Problem Statement

Industrial manufacturing plants experience unexpected equipment breakdowns leading to costly production downtime, emergency repairs, and shortened machine lifespans. Traditional **reactive** (run-to-failure) and **time-based preventive** maintenance strategies are either too late or perform unnecessary servicing. 

---

## 💡 Solution Statement

The **Predictive Maintenance Management System (PMMS)** utilizes a Scikit-Learn Machine Learning model (Random Forest / Gradient Boosting) trained on industrial sensor parameters—**Air Temperature, Process Temperature, Rotational Speed (RPM), Torque, and Tool Wear**. 

When new telemetry data is analyzed, the system:
1. Calculates the exact **Failure Probability (%)**.
2. Categorizes machine health status (**Healthy**, **Maintenance Required**, **Critical**).
3. Identifies specific failure modes (**Tool Wear Failure, Heat Dissipation Failure, Power Failure, Overstrain Failure**).
4. Provides actionable **Prescriptive Maintenance Guidance** (e.g. *"Replace cutting tool insert within 12 operating hours"*).

---

## 🏗️ System Architecture

```mermaid
graph TD
    A["Machine Sensors (Air/Process Temp, RPM, Torque, Tool Wear)"] --> B["FastAPI Backend Engine"]
    B --> C["Scikit-Learn ML Classifier Model"]
    C --> D["Failure Risk & Root Cause Analysis"]
    D --> E["SQLite Database Storage"]
    D --> F["React SPA (Dashboard, Diagnostic Studio, History)"]
```

---

## 🖥️ Core User Interface & Screens

- **Executive Overview Dashboard**: High-level KPI cards, live failure risk alerts, and fleet status breakdown.
- **Fleet Directory**: Searchable grid/list of factory machines (CNC, Lathe, Press) with real-time status indicators.
- **Machine Telemetry Inspector**: Deep-dive telemetry analysis for a single machine with interactive gauges.
- **Interactive Diagnostic Studio**: Real-time parameter input sliders, live model execution button, failure risk meter, and prescriptive maintenance action checklist.
- **Analytics & Prediction History**: Comprehensive log of historical predictions with search, filter, and CSV/PDF export capability.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React.js (Vite)
- **Styling**: Tailwind CSS / Custom CSS variables (Dark Industrial Theme)
- **Charts & Visuals**: Recharts / Chart.js
- **Icons**: Lucide React

### Backend & ML
- **Framework**: FastAPI (Python)
- **ASGI Server**: Uvicorn
- **Machine Learning**: Scikit-Learn (`RandomForestClassifier`, `StandardScaler`), Joblib
- **Database**: SQLite with SQLAlchemy ORM
- **Dataset**: AI4I 2020 Predictive Maintenance Benchmark Dataset

---

## 🚀 Getting Started

### Prerequisites
- Python 3.10+
- Node.js 18+ and npm

### 1. Backend Setup

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/Predictive-Maintenance-System.git
cd Predictive-Maintenance-System/backend

# Create virtual environment
python -m venv venv
# On Windows:
venv\Scripts\activate
# On Linux/macOS:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Train the ML model & seed database
python train_model.py

# Run FastAPI server
uvicorn app.main:app --reload
```

FastAPI server will be running at `http://localhost:8000`.  
Interactive API docs available at `http://localhost:8000/docs`.

### 2. Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will be running at `http://localhost:5173`.

---

## 📊 Sensor Parameter Reference

| Parameter | Symbol | Normal Range | Unit |
| :--- | :--- | :--- | :--- |
| **Air Temperature** | $T_{air}$ | 295.0 – 301.0 | Kelvin ($K$) |
| **Process Temperature** | $T_{process}$ | 305.0 – 311.0 | Kelvin ($K$) |
| **Rotational Speed** | $N$ | 1350 – 1650 | RPM |
| **Torque** | $M$ | 30.0 – 50.0 | $Nm$ |
| **Tool Wear** | $t_{wear}$ | 0 – 180 | Minutes ($min$) |

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.
