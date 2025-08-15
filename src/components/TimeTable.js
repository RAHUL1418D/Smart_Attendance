import React from "react";
import "./cssStyles/TimeTable.css";

function TimeTable() {
  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const periods = [
    "8:00 - 9:00",
    "9:00 - 10:00",
    "10:30 - 11:30",
    "11:30 - 12:30",
    "2:30 - 3:30",
    "3:30 - 4:30",
  ];

  const timetable = [
    [
      { subject: "OOSMD" },
      { subject: "ADSA" },
      { subject: "ATCD" },
      { subject: "CC/NM/C++" },
      { subject: "Data Science" },
      { subject: "AdHoc/Unix" },
    ],
    [
      { subject: "CC/NM/C++" },
      { subject: "ATCD" },
      { subject: "CN/AIML (LAB)", colspan2: true },
      { subject: "OOSMD" },
      { subject: "AIML" },
    ],
    [
      { subject: "AIML/CN (LAB)", colspan2: true },
      { subject: "OOSMD" },
      { subject: "CC/NM/C++" },
      { subject: "Minor Proj-II", colspan2: true },
    ],
    [
      { subject: "ADSA" },
      { subject: "AIML" },
      { subject: "Data Science" },
      { subject: "Adhoc/Unix" },
      { subject: "NSS", colspan2: true },
    ],
    [
      { subject: "Data Science" },
      { subject: "OOSMD" },
      { subject: "AIML" },
      { subject: "ATCD" },
      { subject: "AIML/CN (LAB)", colspan2: true },
    ],
    [
      { subject: "AdHoc/Unix" },
      { subject: "ATCD" },
      { subject: "ADSA" },
      { subject: "Minor Proj-II" },
      { subject: "", colspan2: true },
    ],
  ];

  return (
    <div className="time-table">
      <h2>Time Table</h2>
      <div className="timetable-grid">
        <div className="header-row">
          <div className="header-cell"></div>
          {periods.map((period, i) => (
            <div key={i} className="header-cell">
              {period}
            </div>
          ))}
        </div>
        {timetable.map((daySchedule, dayIndex) => (
          <div key={dayIndex} className="day-row">
            <div className="day-cell">{days[dayIndex]}</div>
            {daySchedule.map((cell, periodIndex) => (
              <div
                key={periodIndex}
                className="timetable-cell"
                style={{
                  gridColumn: cell.colspan2 ? "span 2" : "span 1", // Apply span2 if colspan2 is present
                }}
              >
                <div className="subject">{cell.subject}</div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default TimeTable;
