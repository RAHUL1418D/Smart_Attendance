
# 👨‍🏫 Smart Attendance System

## 📌 Project Overview

The **Smart Attendance System** is a contactless, real-time facial recognition-based solution designed to automate classroom attendance. It eliminates traditional manual roll calls, proxy attendance, and time wastage by leveraging modern AI and web technologies to streamline the process.

Our system integrates facial detection, recognition, scheduling automation, and web-based interaction, providing faculty members with an efficient and reliable platform for attendance management.

---

## 🎯 Objectives

- ✅ Automate student attendance using facial recognition
- 📧 Notify students of absenteeism via email
- 🗓 Prevent class schedule conflicts by notifying concerned faculty
- 🌐 Provide an intuitive web interface for monitoring and management
- 🧠 Ensure reliable, high-accuracy recognition in real-time (97.7% accuracy)

---

## 🧪 Technologies Used

### 💻 Web Stack
- **MongoDB** – NoSQL Database  
- **Express.js** – Backend Framework  
- **React.js** – Frontend (SPA)  
- **Node.js** – Server Environment

### 🧠 AI/ML
- **MTCNN** – Face Detection  
- **FaceNet** – Feature Embedding (128D)  
- **TensorFlow** – Model Backend  
- **OpenCV** – Video Frame Handling

### ⚙️ Automation
- **Windows Task Scheduler** – Automates attendance script launching  
- **Email API (SMTP)** – Sends absence notifications and overriden schedules for lecturers

---

## 🏗 System Architecture

1. 📸 **Capture**: Camera records video feed at scheduled times.
2. 🧠 **Detection & Embedding**: MTCNN detects faces, FaceNet extracts embeddings.
3. 🔍 **Recognition**: Matches faces with pre-registered dataset using similarity metrics.
4. 📊 **Attendance Logging**: Stores results in MongoDB with timestamps.
5. 🌐 **Web Interface**: Allows faculty to view attendance, register students, and manage records.

---

## 🧪 Results

- **Recognition Accuracy**: 97.7%  
- **Detection Reliability**: 100%  
- **System Tested On**: NVIDIA RTX 3050Ti, Full HD webcam  
- **Frontend Screens**:  
  - Lecturer Login  
  - Class Dashboard  
  - Attendance Reports  
  - Student Records View

---

## 📷 Screenshots

### 🔐 Lecturer Login Page
![Login Page](assets/Login.png)

### 📊 Main Dashboard
![Dashboard](assets/Dashborad.png)

### 🧾 Attendance Records
![Attendance Records](assets/Attendance.png)

### 🧾 Modification of attendance
![Modification of attendance](assets/Attendance_modification.png)

## 🛠 Setup Instructions

> *Prerequisites: Node.js, MongoDB, Python, CUDA-compatible GPU, Tensorflow[GPU]*

```bash
# Clone the repo
git clone https://github.com/your-username/smart-attendance-system.git
cd smart-attendance-system

# Backend setup
cd backend
npm install
node index.js

# Frontend setup
cd ../frontend
npm install
npm start

# Run Python facial recognition server (in another terminal)
cd ../face_recognition
python run_attendance.py
```

---

## 📩 Features & Highlights

- 🔒 Secure, real-time face recognition
- ⏰ Automated class-wise attendance via task scheduler
- 📧 Email notifications for absentees
- 📊 Exportable attendance reports
- ⚡ Built using modern MERN stack and AI tools

---

## 🧑‍💻 Team Members

| Name             |
|------------------|
| Rahul Dhagati   ||
| Anantnag N Kumbar|
| Deepak Kumar P S |
| Poovaiah N G     |

---


## 🔭 Future Scope

- 📱 Mobile application integration for student access
- 🧠 Use of transformer-based face models for better accuracy
- 🧬 Integration with iris/fingerprint for multimodal verification
- 📡 Deployment in outdoor and large-scale environments

---

## 📚 References

- [FaceNet](https://arxiv.org/abs/1503.03832) by Google  
- [RetinaFace](https://arxiv.org/abs/1905.00641)  
- [MTCNN Paper](https://arxiv.org/abs/1604.02878)  
- [OpenCV](https://opencv.org/)  
- [TensorFlow](https://www.tensorflow.org/)  
- [MongoDB](https://www.mongodb.com/)  
- [Node.js](https://nodejs.org/)

---

## 📌 License

This project is for educational purposes only. Feel free to fork and improve with proper credits.

