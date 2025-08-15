// //schedule-dashboard\src\components\AttendanceViewer.js
// import React, { useState, useEffect } from 'react';
// import './cssStyles/AttendanceViewer.css';
// import DataModifier from './DataModifier';

// const AttendanceViewer = ({ selectedCourse, teacherId }) => {
//     const [data, setData] = useState(null);
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState('');
//     const [selectedStudent, setSelectedStudent] = useState(null);
//     const [isModalOpen, setIsModalOpen] = useState(false);
//     const [course, setCourse] = useState(null);

//     useEffect(() => {
//         const fetchAttendance = async () => {
//             if (!selectedCourse || !teacherId) {
//                 setError('Selected course or user ID is missing');
//                 return;
//             }

//             try {
//                 setLoading(true);
//                 setError('');
//                 const response = await fetch(
//                     `http://localhost:5000/attendance?courseId=${selectedCourse}&teacherId=${teacherId}`
//                 );
//                 const result = await response.json();

//                 if (!response.ok) {
//                     throw new Error(result.message || 'Failed to fetch data');
//                 }

//                 if (!result.length) {
//                     setError(`No records found for Course: ${selectedCourse}, Teacher: ${teacherId}`);
//                     setData(null);
//                     return;
//                 }

//                 setData(result);
//             } catch (err) {
//                 setError(err.message);
//                 setData(null);
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchAttendance();
//     }, [selectedCourse, teacherId]);

//     const handleStudentClick = (student) => {
//         setSelectedStudent(student);
//         setIsModalOpen(true);
//     };

//     const closeModal = () => {
//         setIsModalOpen(false);
//         setSelectedStudent(null);
//     };


//     useEffect(() => {
//             async function fetchCourse() {
//                 try {
//                     const response = await fetch(
//                         `http://localhost:5000/courses/${selectedCourse}`
//                     );
//                     if (response.ok) {
//                         const data = await response.json();
//                         setCourse(data);
//                     }
//                 } catch (err) {
//                     console.error("Error fetching course:", err);
//                 }
//             }
    
//             if (selectedCourse) fetchCourse();
//         }, [selectedCourse]);
//     if (!course) return <div className="info-bar">Loading course info...</div>;

//     return (
//         <div className="attendance-container">
//             <h2 className="header-title">📋 Attendance Viewer</h2>
//             <h2>{course.courseName}</h2>

//             {error && <div className="error-message">{error}</div>}
//             {loading && <div className="loading-message">Loading attendance...</div>}

//             {data && (
//                 <div className="table-wrapper">
//                     <table className="attendance-table">
//                         <thead>
//                             <tr>
//                                 <th>USN</th>
//                                 <th>Student Name</th>
//                                 {data[0].attendanceDates.map((d) => (
//                                     <th key={d.date}>{d.date}</th>
//                                 ))}
//                             </tr>
//                         </thead>
//                         <tbody>
//                             {data.map((student) => (
//                                 <tr key={student.usn}>
//                                     <td
//                                         className="student-name"
//                                         onClick={() => handleStudentClick(student)}
//                                         title="Click to modify attendance"
//                                     >
//                                         {student.usn}
//                                     </td>
//                                     <td>{student.studentName}</td>
//                                     {student.attendanceDates.map((d) => (
//                                         <td key={d.date} className="attendance-status">
//                                             {d.isPresent ? 'P' : 'A'}
//                                         </td>
//                                     ))}
//                                 </tr>
//                             ))}
//                         </tbody>
//                     </table>
//                 </div>
//             )}

//             {isModalOpen && (
//                 <div className="modal-overlay">
//                     <div className="modal-content">
//                         <button className="close-button" onClick={closeModal} aria-label="Close">&times;</button>
//                         <DataModifier student={selectedStudent} course={selectedCourse} teacherId={teacherId} />
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// };

// export default AttendanceViewer;
// schedule-dashboard\src\components\AttendanceViewer.js
import React, { useState, useEffect } from 'react';
import './cssStyles/AttendanceViewer.css';
import DataModifier from './DataModifier';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';

const AttendanceViewer = ({ selectedCourse, teacherId }) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [course, setCourse] = useState(null);

    useEffect(() => {
        const fetchAttendance = async () => {
            if (!selectedCourse || !teacherId) {
                setError('Selected course or user ID is missing');
                return;
            }

            try {
                setLoading(true);
                setError('');
                const response = await fetch(
                    `http://localhost:5000/attendance?courseId=${selectedCourse}&teacherId=${teacherId}`
                );
                const result = await response.json();

                if (!response.ok) {
                    throw new Error(result.message || 'Failed to fetch data');
                }

                if (!result.length) {
                    setError(`No records found for Course: ${selectedCourse}, Teacher: ${teacherId}`);
                    setData(null);
                    return;
                }

                setData(result);
            } catch (err) {
                setError(err.message);
                setData(null);
            } finally {
                setLoading(false);
            }
        };

        fetchAttendance();
    }, [selectedCourse, teacherId]);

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

    const handleStudentClick = (student) => {
        setSelectedStudent(student);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedStudent(null);
    };

    const exportToExcel = () => {
        if (!data || !data.length) return;

        const worksheetData = [];

        const headers = ['USN', 'Student Name', ...data[0].attendanceDates.map((d) => d.date)];
        worksheetData.push(headers);

        data.forEach((student) => {
            const row = [
                student.usn,
                student.studentName,
                ...student.attendanceDates.map((d) => (d.isPresent ? 'P' : 'A')),
            ];
            worksheetData.push(row);
        });

        const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Attendance');

        const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
        const blob = new Blob([excelBuffer], { type: 'application/octet-stream' });

        saveAs(blob, `${course?.courseName || 'attendance'}_report.xlsx`);
    };

    if (!course) return <div className="info-bar">Loading course info...</div>;

    return (
        <div className="attendance-container">
            <h2 className="header-title">📋 Attendance Viewer</h2>
            <h2>{course.courseName}</h2>

            <button className="export-button" onClick={exportToExcel}>📥 Export to Excel</button>

            {error && <div className="error-message">{error}</div>}
            {loading && <div className="loading-message">Loading attendance...</div>}

            {data && (
                <div className="table-wrapper">
                    <table className="attendance-table">
                        <thead>
                            <tr>
                                <th>USN</th>
                                <th>Student Name</th>
                                {data[0].attendanceDates.map((d) => (
                                    <th key={d.date}>{d.date}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {data.map((student) => (
                                <tr key={student.usn}>
                                    <td
                                        className="student-name"
                                        onClick={() => handleStudentClick(student)}
                                        title="Click to modify attendance"
                                    >
                                        {student.usn}
                                    </td>
                                    <td>{student.studentName}</td>
                                    {student.attendanceDates.map((d) => (
                                        <td key={d.date} className="attendance-status">
                                            {d.isPresent ? 'P' : 'A'}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {isModalOpen && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <button className="close-button" onClick={closeModal} aria-label="Close">&times;</button>
                        <DataModifier student={selectedStudent} course={selectedCourse} teacherId={teacherId} />
                    </div>
                </div>
            )}
        </div>
    );
};

export default AttendanceViewer;
