import React from "react";
import {
  FaPlus,
  FaGraduationCap,
  FaBookOpen,
  FaClock,
  FaCalendarAlt,
  FaUserGraduate,
  FaPen,
  FaRupeeSign,
  FaTrash,
  FaUsers,
  FaBook,
  FaChartBar,
  FaCog,
  FaFileAlt,
  FaClipboardCheck,
  FaBell,
  FaSearch,

} from "react-icons/fa";

import "./AcademicManagement.css";
import { Link,NavLink } from "react-router-dom";

const classesData = [
  {
    id: 1,
    title: "Grade 5 - Section A",
    room: "Room 101",
    students: 32,
    grade: "Grade 5",
    teacher: "Sarah Connor",
    schedule: "Mon - Fri 8:00-15:00",
  },
  {
    id: 2,
    title: "Grade 6 - Section B",
    room: "Room 205",
    students: 28,
    grade: "Grade 6",
    teacher: "Robert Chen",
    schedule: "Mon - Fri 8:00-15:30",
  },
  {
    id: 3,
    title: "Grade 4 - Section A",
    room: "Room 103",
    students: 30,
    grade: "Grade 5",
    teacher: "Maria Santos",
    schedule: "Mon - Fri 8:00-14:30",
  },
  {
    id: 4,
    title: "Grade 7 - Section C",
    room: "Room 101",
    students: 32,
    grade: "Grade 7",
    teacher: "James Porter",
    schedule: "Mon - Fri 8:00-15:00",
  },
  {
    id: 5,
    title: "Grade 5 - Section B",
    room: "Room 205",
    students: 28,
    grade: "Grade 5",
    teacher: "Lisa Park",
    schedule: "Mon - Fri 8:00-15:30",
  },
  {
    id: 6,
    title: "Grade 8 - Section A",
    room: "Room 103",
    students: 30,
    grade: "Grade 8",
    teacher: "Alice Johnson",
    schedule: "Mon - Fri 8:00-14:30",
  },
];

function AcademicManagement() {
  return (
   <div className="dashboard-container">
         <div className="sidebar">
        <div className="logo">
          <h2>EduSmart</h2>
        </div>

        <ul>
          <li>
           <NavLink
  to="/" end
  className={({ isActive }) =>
    isActive ? "sidebar-link active" : "sidebar-link"
  }
>
  📊 Dashboard
</NavLink></li>
                 <li> <NavLink
  to="/user_management" end
  className={({ isActive }) =>
    isActive ? "sidebar-link active" : "sidebar-link"
  }
>
  <FaUsers/>UserManagement
</NavLink></li>
         <li> <NavLink
  to="/academic" end
  className={({ isActive }) =>
    isActive ? "sidebar-link active" : "sidebar-link"
  }
>
  <FaBook/>Academic
</NavLink></li>
          {/* <li><FaClipboardCheck /> Attendance</li>
          <li><FaRupeeSign /> Fees</li>
          <li>💬 Communication</li>
          <li><FaChartBar /> Reports</li>
          <li><FaFileAlt /> Documents</li>
          <li><FaCog /> Settings</li>
          <li>✔ Approvals</li> */}
          
                     <li> <NavLink
                     to="/fee" end
                     className={({ isActive }) =>
                       isActive ? "sidebar-link active" : "sidebar-link"
                     }
                   ><FaRupeeSign /> Fees
                   </NavLink></li>
                    
          
                    
                
                    
                    {/* <li>💬 Communication</li> */}
                    <li> <NavLink
                     to="/report" end
                     className={({ isActive }) =>
                       isActive ? "sidebar-link active" : "sidebar-link"
                     }
                   ><FaBook/> Reports
                   </NavLink></li>
        </ul>
      </div>

      {/* Header */}
     <div className="academic-page">
      <div className="academic-header">
        <div>
          <h1>Academic Management</h1>
          <p>Classes, Subject, Timetable and Exams</p>
        </div> 

        <button className="add-class-btn">
          <FaPlus /> Add Class
        </button>
      </div>

      {/* Tabs */}

      <div className="academic-tabs">
        <button className="active-tab">
          <FaGraduationCap />
          Classes & Sections
        </button>

        <button>
          <Link to="/academic/subjects">       <FaBookOpen />
          Subjects</Link>
   
        </button>

        <button>
          <FaClock />
          Timetable
        </button>

        <button>
          <FaCalendarAlt />
          Exams & Results
        </button>
      </div>

      {/* Cards */}

      <div className="class-grid">

        {classesData.map((item) => (
          <div className="class-card" key={item.id}>

            <div className="card-top">

              <div className="card-icon">
                <FaGraduationCap />
              </div>

              <div className="actions">
                <FaPen />
                <FaTrash />
              </div>

            </div>

            <h2>{item.title}</h2>

            <p className="room">{item.room}</p>

            <div className="student-row">
              <span>
                <FaUserGraduate />
                {item.students} Students
              </span>

              <span className="grade-badge">
                {item.grade}
              </span>
            </div>

            <hr />

            <div className="teacher-info">
              <p>
                Class Teacher:
                <strong> {item.teacher}</strong>
              </p>

              <p>
                Schedule:
                <strong> {item.schedule}</strong>
              </p>
            </div>

          </div>
        ))}

      </div>
    </div>
    </div>
  );
}

export default AcademicManagement;