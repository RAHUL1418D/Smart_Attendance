import React, { useEffect, useState } from 'react';
import './cssStyles/PhotoGallery.css';

function PhotoGallery() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await fetch('http://localhost:5000/courses');
        const data = await response.json();
        setCourses(data);
      } catch (error) {
        console.error('Error fetching courses:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  if (loading) return <p>Loading photos...</p>;

  return (
    <div className="photo-gallery">
      <h2>Classroom Photos at the Time of Ongoing Classes</h2>
      {courses.map((course) => (
        <div key={course.courseId} className="subject-section">
          <h3 className="subject-header">{course.courseName}</h3>
          <div className="photo-grid">
            {course.capturedFrames.map((frame, index) => (
              <div key={index} className="photo-item">
                <img
                  src={`data:image/jpeg;base64,${frame.image}`}
                  alt={`Course ${course.courseName} - frame ${index + 1}`}
                />
                <p className="photo-date">
                  {new Date(frame.timestamp).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default PhotoGallery;
