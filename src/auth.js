export const validateUser = async () => {
  const teacherId = document.getElementById('teacherId').value;
  const selectedCourse = document.getElementById('course').value;
  const password = document.getElementById('password').value;

  if (!teacherId || !password || selectedCourse === '0') {
    alert('Please fill all fields and select a course');
    return false;
  }

  try {
    const response = await fetch('http://localhost:5000/users/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        TeacherId: teacherId,
        Course: selectedCourse,
        Password: password,
      }),
    });

    const result = await response.json();
    if (result.message === 'Login successful!') {
      return true;
    } else {
      alert('Invalid credentials! Please try again.');
      return false;
    }
  } catch (error) {
    console.error('Error during login:', error);
    alert('An error occurred during login. Please try again.');
    return false;
  }
};
