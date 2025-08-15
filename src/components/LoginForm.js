import React, { useState } from 'react';
import './cssStyles/LoginForm.css';

   const LoginForm = ({ onLogin }) => {
     const [showLogin] = useState(true);

     return (
       <div className='home'>
         {showLogin && (
           <div id="loginForm" className='login-form'>
             <label>Course :</label>
             <select id="course">
               <option value="0">Select your course</option>
               <option value="course-1">Data Science and Apllications</option>
               <option value="course-2">dvanced Data Structures and Algorithms</option>
             </select>
             <label htmlFor="teacherId">Teacher ID :</label>
             <input type="text" id="teacherId" name="teacherId" />
             <label htmlFor="password">Password :</label>
             <input type="password" id="password" name="password" />
             <button onClick={onLogin}>Login</button>
           </div>
         )}
       </div>
     );
   };

   export default LoginForm;
