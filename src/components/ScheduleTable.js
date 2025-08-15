//schedule-dashboard\src\components\ScheduleTable.js
import React, { useState, useEffect } from "react";
import "./cssStyles/ScheduleTable.css";

function ScheduleTable({ scheduleData, selectedCourse, teacherId }) {
	const [showOverridePopup, setShowOverridePopup] = useState(false);
	const [existingTaskName, setExistingTaskName] = useState("");
	const [hoveredDay, setHoveredDay] = useState(null);
	const [showTimePicker, setShowTimePicker] = useState(false);
	const [selectedDay, setSelectedDay] = useState(null);
	const [hours, setHours] = useState("10");
	const [minutes, setMinutes] = useState("00");
	const [ampm, setAmPm] = useState("AM");
	const [isAttendanceRunning, setIsAttendanceRunning] = useState(false);
	const [attendanceData, setAttendanceData] = useState([]);

	const months = [
		"January",
		"February",
		"March",
		"April",
		"May",
		"June",
		"July",
		"August",
		"September",
		"October",
		"November",
		"December",
	];

	const currentDate = new Date();
	const currentMonth = months[currentDate.getMonth()];
	const currentYear = currentDate.getFullYear();

	const daysInMonth = new Date(
		currentYear,
		currentDate.getMonth() + 1,
		0
	).getDate();

	const firstDayOfMonth = new Date(
		currentYear,
		currentDate.getMonth(),
		1
	).getDay();

	const dayNames = [
		"Sunday",
		"Monday",
		"Tuesday",
		"Wednesday",
		"Thursday",
		"Friday",
		"Saturday",
	];

	const calendarDays = Array.from(
		{ length: daysInMonth + firstDayOfMonth },
		(_, i) => {
			return i >= firstDayOfMonth ? i - firstDayOfMonth + 1 : null;
		}
	);

	useEffect(() => {
		// Only poll if attendance is running
		if (isAttendanceRunning) {
			// Poll every 3 seconds (adjust as desired)
			const intervalId = setInterval(async () => {
				try {
					const res = await fetch(
						`http://localhost:5000/attendance/today?courseId=${selectedCourse}&teacherId=${teacherId}`
					);
					if (res.ok) {
						const data = await res.json();
						// data.usns contains the array from your endpoint.
						// Update attendanceData accordingly. You might need to massage it
						// if you want additional fields.
						setAttendanceData(
							// Here we map each USN to an object. Adjust if your API changes.
							data.usns.map((usn, idx) => ({
								_id: idx,
								studentName: usn,
								time: "N/A", // Use a default value if no time is returned.
							}))
						);
					} else {
						setAttendanceData([]);
					}
				} catch (error) {
					console.error("Polling error: ", error);
				}
			}, 3000); // 3000 ms = 3 seconds

			// Clear the interval when attendance stops
			return () => clearInterval(intervalId);
		}
	}, [isAttendanceRunning, selectedCourse, teacherId]);

	const handleTakeAttendance = async () => {
		try {
			const response = await fetch(
				"http://localhost:5000/api/run-attendance-script",
				{
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({ selectedCourse, teacherId }),
				}
			);
			setIsAttendanceRunning(true);
			const data = await response.json();
			console.log("Attendance endpoint response:", data);

			if (!data.success) throw new Error("Script failed");
		} catch (error) {
			console.error("Error during attendance script execution:", error);
			setIsAttendanceRunning(false);
		}
	};

	const handleStopAttendance = async () => {
		try {
			const response = await fetch(
				"http://localhost:5000/api/stop-attendance",
				{
					method: "POST",
					headers: { "Content-Type": "application/json" },
				}
			);
			const data = await response.json();
			console.log("Stop Attendance response:", data);
			setIsAttendanceRunning(false);
			if (!data.success) throw new Error("Stopping script failed");
		} catch (error) {
			console.error("Error stopping attendance script", error);
			setIsAttendanceRunning(true); // Revert if failed
		}
	};

	// Single button click handler that switches based on current state
	const handleAttendanceButton = () => {
		if (isAttendanceRunning) {
			// If attendance is running, stop it
			handleStopAttendance();
		} else {
			// Otherwise, start it
			handleTakeAttendance();
		}
	};

	const handleAddTime = (day) => {
		setSelectedDay(day);
		setShowTimePicker(true);
	};

	const handleCheckExistingTask = async (day) => {
		const taskTime = `${hours}:${minutes} ${ampm}`;
		const taskDate = `${String(day).padStart(2, "0")}/${String(
			currentDate.getMonth() + 1
		).padStart(2, "0")}/${currentYear}`;

		try {
			const response = await fetch("http://localhost:5000/check-task", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ taskTime, taskDate }),
			});

			const data = await response.json();

			if (data.taskExists) {
				setExistingTaskName(data.existingTaskName);
				setShowOverridePopup(true);
				setShowTimePicker(false);
			} else {
				handleSaveTime();
			}
		} catch (error) {
			console.error("Error checking task existence:", error);
		}
	};

	const handleSaveTime = async () => {
		if (selectedDay) {
			setShowTimePicker(false);

			const taskTime = `${hours}:${minutes} ${ampm}`;
			const taskDate = `${String(selectedDay).padStart(2, "0")}/${String(
				currentDate.getMonth() + 1
			).padStart(2, "0")}/${currentYear}`;
			const taskName = `${selectedCourse}-${hours}-${minutes}-${ampm}-${selectedDay}-${currentMonth}-${currentYear}`;

			try {
				const response = await fetch("http://localhost:5000/schedule-task", {
					method: "POST",
					headers: {
						"Content-Type": "application/json",
					},
					body: JSON.stringify({
						taskName,
						taskTime,
						taskDate,
						courseId: selectedCourse,
						teacherId: teacherId,
					}),
				});

				const data = await response.json();
				console.log(data.message);
			} catch (error) {
				console.error("Error scheduling task:", error);
			}
		}
	};

	const handleOverrideTask = async () => {
		try {
			const responseDelete = await fetch("http://localhost:5000/delete-task", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					taskName: existingTaskName,
				}),
			});

			const deleteData = await responseDelete.json();
			if (deleteData.success) {
				console.log("Task deleted and archived successfully");
				await handleCheckExistingTask(selectedDay);
			} else {
				console.error("Error deleting and archiving task:", deleteData.message);
				return;
			}
		} catch (error) {
			console.error("Error during override task process:", error);
		}

		setShowOverridePopup(false);
	};

	return (
		<div className="schedule-container">
			<h3>
				<span>Month:</span> {currentMonth}
			</h3>
			<div style={{ margin: "10px 0" }}>
				<button
					className="take-attendance-btn"
					onClick={handleAttendanceButton}
				>
					{isAttendanceRunning ? "Stop" : "Take Attendance Now"}
				</button>
			</div>

			{isAttendanceRunning && (
				<div className="attendance-popup">
					<h4>Live Attendance</h4>
					{attendanceData.length > 0 ? (
						<table>
							<thead>
								<tr>
									<th>#</th>
									<th>Student Name</th>
								</tr>
							</thead>
							<tbody>
								{attendanceData.map((record, index) => (
									<tr key={record._id || index}>
										<td>{index + 1}</td>
										<td>{record.studentName}</td>
									</tr>
								))}
							</tbody>
						</table>
					) : (
						<p>No attendance records yet.</p>
					)}
				</div>
			)}

			<div className="day-names">
				{dayNames.map((day, idx) => (
					<div key={idx} className="day-name">
						{day}
					</div>
				))}
			</div>

			<div className="calendar-grid">
				{calendarDays.map((day, index) => {
					if (day === null) {
						return <div key={index} className="day-box empty"></div>;
					}

					const dayOfWeek = new Date(
						currentYear,
						currentDate.getMonth(),
						day
					).getDay();
					const isSunday = dayOfWeek === 0;

					return (
						<div
							key={index}
							className={`day-box ${isSunday ? "sunday" : ""}`}
							onMouseEnter={() => setHoveredDay(day)}
							onMouseLeave={() => setHoveredDay(null)}
						>
							{day}
							{hoveredDay === day && (
								<div className="time-popup">
									<button
										className="add-time-btn"
										onClick={() => handleAddTime(day)}
									>
										Add Time
									</button>
								</div>
							)}
						</div>
					);
				})}
			</div>

			{showOverridePopup && (
				<div className="override-popup">
					<div className="override-content">
						<p>
							{existingTaskName} is already scheduled on {hours}:{minutes} on
							same day {selectedDay}:{currentMonth}:{currentYear}. Do you want
							to override it?
						</p>
						<button onClick={handleOverrideTask}>Yes</button>
						<button onClick={() => setShowOverridePopup(false)}>No</button>
					</div>
				</div>
			)}

			{showTimePicker && (
				<div className="time-picker-modal">
					<div className="time-picker-content">
						<h4>
							Set Time for {selectedDay} {currentMonth} {currentYear}
						</h4>
						<div className="time-inputs">
							<select value={hours} onChange={(e) => setHours(e.target.value)}>
								{Array.from({ length: 12 }, (_, i) => (
									<option key={i + 1} value={String(i + 1).padStart(2, "0")}>
										{String(i + 1).padStart(2, "0")}
									</option>
								))}
							</select>
							<span>:</span>
							<select
								value={minutes}
								onChange={(e) => setMinutes(e.target.value)}
							>
								{Array.from({ length: 60 }, (_, i) => (
									<option key={i} value={String(i).padStart(2, "0")}>
										{String(i).padStart(2, "0")}
									</option>
								))}
							</select>
							<select value={ampm} onChange={(e) => setAmPm(e.target.value)}>
								<option value="AM">AM</option>
								<option value="PM">PM</option>
							</select>
						</div>
						<div className="time-picker-buttons">
							<button
								className="save-btn"
								onClick={() => handleCheckExistingTask(selectedDay)}
							>
								Save
							</button>
							<button
								className="cancel-btn"
								onClick={() => setShowTimePicker(false)}
							>
								Cancel
							</button>
						</div>
					</div>
				</div>
			)}
		</div>
	);
}

export default ScheduleTable;
