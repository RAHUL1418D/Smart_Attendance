import React from "react";
import ScheduleTable from "./ScheduleTable";
import Today from "./Today";
import InfoBar from "./InfoBar";
import Sidebar from "./Sidebar";
import "./cssStyles/MainContent.css";

function MainContent({ scheduleData, selectedCourse, teacherId }) {
	return (
		<div className="main-content">

			<Sidebar/>
			<ScheduleTable
				scheduleData={scheduleData}
				selectedCourse={selectedCourse}
				teacherId={teacherId}
			/>
			<InfoBar
				selectedCourse={selectedCourse}
			/>
			<Today/>
		</div>
	);
}

export default MainContent;
