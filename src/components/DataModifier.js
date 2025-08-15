// // schedule-dashboard/src/components/DataModifier.js
import React, { useState, useEffect } from 'react';
import "./cssStyles/DataModifier.css"

const DataModifier = ({ student, course, teacherId }) => {
    const [studentDetails, setStudentDetails] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedDate, setSelectedDate] = useState('');
    const [showAttendanceControls, setShowAttendanceControls] = useState(false);
    
    const usn = student?.usn;

    useEffect(() => {
        const fetchStudentDetails = async () => {
            if (!usn) {
                setError('No USN provided');
                setLoading(false);
                return;
            }

            try {
                const response = await fetch(`http://localhost:5000/students/${usn}`);
                if (!response.ok) throw new Error('Student not found');
                const data = await response.json();
                setStudentDetails(data);
                setError('');
            } catch (err) {
                setError(err.message);
                setStudentDetails(null);
            } finally {
                setLoading(false);
            }
        };

        fetchStudentDetails();
    }, [usn]);

    const handleAttendanceAction = async (action) => {
        if (!selectedDate) {
            setError('Please select a date');
            return;
        }

        // Format date to DD-MM-YYYY
        const formattedDate = selectedDate.split('-').reverse().join('-');
        //const teacherId = {teacherId}; // Replace with actual teacher ID from context/session

        try {
            // Check if date exists
            const checkRes = await fetch(
                `http://localhost:5000/attendance/${course}/${teacherId}/${formattedDate}`
            );

            if (checkRes.ok) {
                // Get the response data
                const responseData = await checkRes.json();
                const existingUSNs = responseData.usns || []; // Extract the array
                
                const updatedUSNs = action === 'present'
                    ? [...existingUSNs, usn]
                    : existingUSNs.filter(u => u !== usn);
            
                const updateRes = await fetch(
                    `http://localhost:5000/attendance/${course}/${teacherId}/${formattedDate}`,
                    {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ usns: updatedUSNs }),
                    }
                );

                if (!updateRes.ok) throw new Error('Failed to update attendance');
                alert('Attendance updated successfully!');
            } else if (checkRes.status === 404) {
                // Create new date entry
                const confirm = window.confirm(
                    `Create new attendance entry for ${formattedDate} with "${action}" status?`
                );

                if (confirm) {
                    const newUSNs = action === 'present' ? [usn] : [];
                    const createRes = await fetch(
                        `http://localhost:5000/attendance/${course}/${teacherId}/${formattedDate}`,
                        {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ usns: newUSNs }),
                        }
                    );

                    if (!createRes.ok) throw new Error('Failed to create attendance entry');
                    alert('Attendance entry created successfully!');
                }
            } else {
                throw new Error('Error checking attendance');
            }
        } catch (err) {
            setError(err.message);
        }
    };

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div className="data-modifier">
            <h1>{course}</h1>
            <h1>{usn}</h1>
            
            {studentDetails ? (
                <>
                    <h2>{studentDetails.name}</h2>
                    <p>USN: {studentDetails.usn}</p>
                    <p>Email: {studentDetails.email}</p>
                    <p>DOB: {studentDetails.dob}</p>
                    <p>Phone: {studentDetails.phone}</p>
                </>
            ) : (
                <p>No student data available.</p>
            )}

            <button 
                className="modify-button"
                onClick={() => setShowAttendanceControls(!showAttendanceControls)}
            >
                Modify Attendance
            </button>

            {showAttendanceControls && (
                <div className="attendance-controls">
                    <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        required
                    />
                    <div className="attendance-buttons">
                        <button 
                            className="present-button"
                            onClick={() => handleAttendanceAction('present')}
                        >
                            Mark Present
                        </button>
                        <button 
                            className="absent-button"
                            onClick={() => handleAttendanceAction('absent')}
                        >
                            Mark Absent
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DataModifier;