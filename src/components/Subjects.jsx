import React from "react";
import {
  FaSearch,
  FaPlus,
  FaFilter,
  FaPen,
  FaTrash,
  FaBookOpen,
  FaGraduationCap,
  FaClock,
  FaCalendarAlt,
  
  FaUsers,
  FaBook,
  FaRupeeSign,
 
  FaChartBar,
  FaCog,
  FaFileAlt,
  FaClipboardCheck,
  FaBell,

} from "react-icons/fa";
import { Link } from "react-router-dom";
import AcademicManagement from "./AcademicManagement";

import "./Subjects.css";

const subjects = [
  {
    name: "Mathematics",
    code: "MATH101",
    teacher: "Sarah Connor",
    hours: "5h",
    grade: "Grade 5",
  },
  {
    name: "Science",
    code: "SCI101",
    teacher: "Robert Chen",
    hours: "5h",
    grade: "Grade 3",
  },
  {
    name: "English",
    code: "ENG101",
    teacher: "Maria Santos",
    hours: "5h",
    grade: "Grade 7",
  },
  {
    name: "History",
    code: "HIS101",
    teacher: "James Porter",
    hours: "5h",
    grade: "Grade 4",
  },
  {
    name: "Arts",
    code: "ART101",
    teacher: "Lisa Park",
    hours: "5h",
    grade: "Grade 8",
  },
  {
    name: "Physical Education",
    code: "PE101",
    teacher: "David Kim",
    hours: "5h",
    grade: "Grade 6",
  },
];

function Subjects() {
  return (
     <div className="dashboard-container">
         <div className="sidebar">
        <div className="logo">
          <h2>EduSmart</h2>
        </div>

        <ul>
          <li className="active">
            <Link to="/">📊 Dashboard</Link></li>
          <li><Link to="/user_management"><FaUsers /> User Management</Link></li>
          <li><Link to="/academic"><FaBook /> Academic</Link></li>
          <li><FaClipboardCheck /> Attendance</li>
          <li><FaRupeeSign /> Fees</li>
          <li>💬 Communication</li>
          <li><FaChartBar /> Reports</li>
          <li><FaFileAlt /> Documents</li>
          <li><FaCog /> Settings</li>
          <li>✔ Approvals</li>
        </ul>
      </div>

    <div className="subjects-page">

      {/* Header */}

      <div className="subjects-header">
        <div>
          <h1>Academic Management</h1>
          <p>Classes, Subject, Timetable and Exams</p>
        </div>

        <button className="add-subject-btn">
          <FaPlus />
          Add Subject
        </button>
      </div>

      {/* Tabs */}

      <div className="academic-tabs">

        <button>
            <Link to="/academic"><FaGraduationCap />
          Classes & Sections</Link>
          
        </button>

        <button className="active-tab">
          <FaBookOpen />
          <Link to="/academic/subjects">Subjects</Link>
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

      {/* Search */}

      <div className="filter-row">

        <div className="search-box">
          <FaSearch />
          <input
            type="text"
            placeholder="Search by name or ID..."
          />
        </div>

        <select className="grade-filter">
          <option>All Grade</option>
          <option>Grade 4</option>
          <option>Grade 5</option>
          <option>Grade 6</option>
          <option>Grade 7</option>
          <option>Grade 8</option>
        </select>

      </div>

      {/* Table */}

      <div className="table-wrapper">

        <table>

          <thead>
            <tr>
              <th>SUBJECT NAME</th>
              <th>CODE</th>
              <th>TEACHER</th>
              <th>HRS/WK</th>
              <th>GRADE</th>
              <th>ACTIONS</th>
            </tr>
          </thead>

          <tbody>

            {subjects.map((subject, index) => (
              <tr key={index}>

                <td>{subject.name}</td>

                <td>
                  <span className="code-badge">
                    {subject.code}
                  </span>
                </td>

                <td>
                  <span className="teacher-badge">
                    {subject.teacher}
                  </span>
                </td>

                <td>
                  <span className="hours-badge">
                    ● {subject.hours}
                  </span>
                </td>

                <td>{subject.grade}</td>

                <td>
                  <div className="action-icons">
                    <FaPen />
                    <FaTrash />
                  </div>
                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
    </div>
  );
}

export default Subjects;