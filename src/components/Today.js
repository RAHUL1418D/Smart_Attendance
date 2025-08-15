//SmartAttendance\src\components\Today.js
import React, { useEffect, useState } from "react";
import "./cssStyles/Today.css";

function Today() {
	const [schedule, setSchedule] = useState({
		"8:0": null,
		"9:0": null,
		"10:30": null,
		"11:30": null,
		"2:30": null,
		"3:30": null,
	});

	const today = new Date();
	const formattedDate = today.toLocaleDateString(undefined, {
		weekday: "long",
		year: "numeric",
		month: "long",
		day: "numeric",
	});

	useEffect(() => {
		const fetchTodaySchedule = async () => {
			try {
				const response = await fetch("http://localhost:5000/today-schedule");
				const tasks = await response.json();

				const updatedSchedule = {
					"8:0": null,
					"9:0": null,
					"10:30": null,
					"11:30": null,
					"2:30": null,
					"3:30": null,
				};

				tasks.forEach((task) => {
					const { taskName, taskTime } = task;
					const courseName = taskName.split("-").slice(0, 2).join("-");
					const slot = getSlotForTime(taskTime);
					if (slot) updatedSchedule[slot] = courseName;
				});

				setSchedule(updatedSchedule);
			} catch (error) {
				console.error("Error fetching today's schedule:", error);
			}
		};

		fetchTodaySchedule();
	}, []);

	const getSlotForTime = (timeStr) => {
		const [time, meridiem] = timeStr.split(" ");
		const [hourStr, minuteStr] = time.split(":");
		let hour = parseInt(hourStr);
		const minute = parseInt(minuteStr);

		if (meridiem === "PM" && hour !== 12) hour += 12;
		if (meridiem === "AM" && hour === 12) hour = 0;

		const timeInMinutes = hour * 60 + minute;

		if (timeInMinutes >= 480 && timeInMinutes < 540) return "8:0";
		if (timeInMinutes >= 540 && timeInMinutes < 600) return "9:0";
		if (timeInMinutes >= 630 && timeInMinutes < 690) return "10:30";
		if (timeInMinutes >= 690 && timeInMinutes < 750) return "11:30";
		if (timeInMinutes >= 870 && timeInMinutes < 930) return "2:30";
		if (timeInMinutes >= 930 && timeInMinutes <= 990) return "3:30";

		return null;
	};

	const timeLabels = {
		"8:0": "8:00 AM",
		"9:0": "9:00 AM",
		"10:30": "10:30 AM",
		"11:30": "11:30 AM",
		"2:30": "2:30 PM",
		"3:30": "3:30 PM",
	};

	return (
		<div className="today">
			<div className="cell today-date">{formattedDate}</div>
			{Object.keys(schedule).map((slot) => (
				<div key={slot} className="cell">
					<strong>{timeLabels[slot]}</strong>
					<br />
					{schedule[slot] ? schedule[slot] : <span style={{ color: "#aaa" }}>Free</span>}
				</div>
			))}
		</div>
	);
}

export default Today;
