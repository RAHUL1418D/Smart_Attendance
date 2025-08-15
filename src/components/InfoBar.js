//SmartAttendance\src\components\InfoBar.js
import React, { useEffect, useState } from "react";
import "./cssStyles/InfoBar.css";

function InfoBar({ selectedCourse }) {
	const [course, setCourse] = useState(null);

	useEffect(() => {
		async function fetchCourse() {
			try {
				const response = await fetch(
					`http://localhost:5000/courses/${selectedCourse}`
				);
				if (response.ok) {
					const data = await response.json();
					setCourse(data);
				}
			} catch (err) {
				console.error("Error fetching course:", err);
			}
		}

		if (selectedCourse) fetchCourse();
	}, [selectedCourse]);

	if (!course) return <div className="info-bar">Loading course info...</div>;

	return (
		<div className="info-bar">
			<h2 className="info-title">Course Information</h2>

			<div className="info-section">
				<h3>Course Name</h3>
				<p>{course.courseName}</p>
			</div>

			<div className="info-section">
				<h3>Instructor</h3>
				<p>{course.teacherId}</p>
			</div>

			<div className="info-section">
				<h3>Credits</h3>
				<table>
					<tr>
						<td>Lecture:</td>
						<td>{course.credits?.lecture}</td>
					</tr>
					<tr>
						<td>Practical:</td>
						<td>{course.credits?.practical}</td>
					</tr>
					<tr>
						<td>Tutorial:</td>
						<td>{course.credits?.tutorial}</td>
					</tr>
				</table>
			</div>
		</div>
	);
}

export default InfoBar;

