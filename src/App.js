import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import './App.css';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';
import TimeTable from './components/TimeTable';
import LoginForm from './components/LoginForm';
import { validateUser } from './auth';
import PhotoGallery from './components/PhotoGallery';
import AttendanceViewer from './components/AttendanceViewer';

function App() {
	const [scheduleData, setScheduleData] = useState([]);
	const [isAuthenticated, setIsAuthenticated] = useState(false);
	const [selectedCourse, setselectedCourse] = useState('');
	const [teacherId, setteacherId] = useState('');

	// Fetch schedule data from MongoDB
	useEffect(() => {
		fetch("/api/schedule")
			.then((response) => response.json())
			.then((data) => setScheduleData(data));
	}, []);

	const handleLogin = async () => {
		const teacherId = document.getElementById('teacherId').value;
		const course = document.getElementById('course').value;
		const success = await validateUser();
		if (success) {
			setselectedCourse(course);
			setteacherId(teacherId);
			setIsAuthenticated(true);
		}
	};

	return (
		<Router>
			<Routes> 
				<Route
					path="/"
					element={
						isAuthenticated ? (
							<div className="dashboard-container">
								<MainContent 
								  scheduleData={scheduleData} 
								  selectedCourse={selectedCourse}
								  teacherId={teacherId}
								/>
							</div>
						) : (
							<LoginForm onLogin={handleLogin} />
						)
					}
				/>
				<Route
					path="/MainContent"
					element={
						isAuthenticated ? (
							<div className="dashboard-container">
								<MainContent 
								  scheduleData={scheduleData} 
								  selectedCourse={selectedCourse}
								  teacherId={teacherId}
								/>
							</div>
						) : (
							<Navigate to="/" />
						)
					}
				/>
				<Route
					path="/AttendanceViewer"
					element={
						isAuthenticated ? (
							<div className="dashboard-container">
								<Sidebar />
								<AttendanceViewer  
								  selectedCourse={selectedCourse}
								  teacherId={teacherId}
								/>
							</div>
						) : (
							<Navigate to="/" />
						)
					}
				/>
				<Route
					path="/Timetable"
					element={
						isAuthenticated ? (
							<div className="dashboard-container">
								<Sidebar />
								<TimeTable />
							</div>
						) : (
							<Navigate to="/" />
						)
					}
				/>
				<Route
					path="/PhotoGallery"
					element={
						isAuthenticated ? (
							<div className="dashboard-container">
								<Sidebar />
								<PhotoGallery />
							</div>
						) : (
							<Navigate to="/" />
						)
					}
				/>
			</Routes>
		</Router>
	);
}

export default App;
