import React, { useEffect } from "react";
import "./Dashboard.css"
import { data, Link,NavLink } from "react-router-dom";
import { useState } from "react";
import {
  FaUsers,
  FaBook,
  FaRupeeSign,
  FaUserGraduate,
  FaChartBar,
  FaCog,
  FaPen,
  FaTrash,
  FaFileAlt,
  FaClipboardCheck,
  FaBell,
  FaSearch,
  FaPlus,
  FaUpload,
} from "react-icons/fa";
import "./Dashboard.css";
function UserManagement() {
  const [students, setStudents] = useState([
    {
    id: "STU-24001",
    name: "Alex Johnson",
    email: "alex.j@example.com",
    grade: "Grade 5 - A",
    guardian: "Michael Johnson",
    relation: "Father",
    status: "Active",
    joined: "Oct 24, 2023",
    image: "https://i.pravatar.cc/40?img=11",
  },
  {
    id: "STU-24002",
    name: "Sarah Williams",
    email: "sarah.w@example.com",
    grade: "Grade 6 - B",
    guardian: "Emma Williams",
    relation: "Mother",
    status: "Inactive",
    joined: "Oct 22, 2023",
    image: "https://i.pravatar.cc/40?img=32",
  },
  {
    id: "STU-24003",
    name: "David Chen",
    email: "david.c@example.com",
    grade: "Grade 4 - A",
    guardian: "Robert Chen",
    relation: "Father",
    status: "Active",
    joined: "Oct 18, 2023",
    image: "https://i.pravatar.cc/40?img=15",
  },
  {
    id: "STU-24004",
    name: "Maya Patel",
    email: "maya.p@example.com",
    grade: "Grade 7 - C",
    guardian: "Sanjay Patel",
    relation: "Father",
    status: "Active",
    joined: "Oct 15, 2023",
    image: "https://i.pravatar.cc/40?img=44",
  },
  ]);
   const [showModal, setShowModal] = useState(false);

  const [newStudent, setNewStudent] = useState({
    id: "",
    name: "",
    grade: "",
    guardian: "",
    status: "",
    date: "",
  });

  const handleChange = (e) => {
    setNewStudent({
      ...newStudent,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddStudent = () => {
    setStudents([...students, newStudent]);

    setNewStudent({
      id: "",
      name: "",
      grade: "",
      guardian: "",
      status: "",
      date: "",
    });

    setShowModal(false);
  };


 

  return (
    <div className="dashboard-container">

      {/* Sidebar */}
      <div className="sidebar">
        <div className="logo">
          <h1>EduSmart</h1>
        </div>

        <ul className="menu">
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
{/* <li>Attendance</li> */}
          {/* <li>Fees</li> */}
          {/* <li>Communication</li> */}
          {/* <li>Reports</li> */}
          {/* <li>Documents</li> */}
          {/* <li>Settings</li> */}
          {/* <li>Approvals</li> */}
          
                     <li> <NavLink
                     to="/fee" end
                     className={({ isActive }) =>
                       isActive ? "sidebar-link active" : "sidebar-link"
                     }
                   ><FaBook/><FaRupeeSign /> Fees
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
      <div className="user-page">

      <div className="top-bar">
        <div>
          <h1>User Management</h1>
          <p>Manage Students, Staffs and Parents across the school</p>
        </div>

        <div className="header-btns">
          <button className="import-btn">
            <FaUpload /> Import Excel
          </button>

          <button className="add-btn">
            <FaPlus /> Add Student
          </button>
        </div>
      </div>

      {/* Tabs */}

      <div className="tabs">
        <button className="active-tab">
          Students <span>25</span>
        </button>

        <button>
          Staff <span>10</span>
        </button>

        <button>
          Parents <span>05</span>
        </button>
      </div>

      {/* Filters */}

      <div className="filter-row">

        <div className="search-box">
          <FaSearch />
          <input
            type="text"
            placeholder="Search by name or ID..."
          />
        </div>

        <div className="filters">

          <select>
            <option>All Grade</option>
            <option>Grade 4</option>
            <option>Grade 5</option>
            <option>Grade 6</option>
          </select>

          <select>
            <option>All Status</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>

        </div>

      </div>

      {/* Table */}
     <div className="table-container">

        <table>

          <thead>
            <tr>
              <th>STUDENT DETAILS</th>
              <th>STUDENT ID</th>
              <th>GRADE/CLASS</th>
              <th>GUARDIAN</th>
              <th>STATUS</th>
              <th>JOINED DATE</th>
              <th>ACTIONS</th>
            </tr>
          </thead>

          <tbody>

            {students.map((student) => (
              <tr key={student.id}>

                <td>
                  <div className="student-info">
                    <img
                      src={student.image}
                      alt=""
                    />

                    <div>
                      <h4>{student.name}</h4>
                      <p>{student.email}</p>
                    </div>
                  </div>
                </td>

                <td>{student.id}</td>

                <td>
                  <span className="grade-badge">
                    {student.grade}
                  </span>
                </td>

                <td>
                  <strong>{student.guardian}</strong>
                  <br />
                  {student.relation}
                </td>

                <td>
                  <span
                    className={
                      student.status === "Active"
                        ? "status active"
                        : "status inactive"
                    }
                  >
                    ● {student.status}
                  </span>
                </td>

                <td>{student.joined}</td>

                <td>
                  <div className="actions">
                    <FaPen />
                    <FaTrash />
                  </div>
                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>
       {/* Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Add Student</h2>

            <input
              type="text"
              name="name"
              placeholder="Student Name"
              value={newStudent.name}
              onChange={handleChange}
            />

            <input
              type="text"
              name="id"
              placeholder="Student ID"
              value={newStudent.id}
              onChange={handleChange}
            />

            <input
              type="text"
              name="grade"
              placeholder="Grade"
              value={newStudent.grade}
              onChange={handleChange}
            />

            <input
              type="text"
              name="guardian"
              placeholder="Guardian Name"
              value={newStudent.guardian}
              onChange={handleChange}
            />

            <select
              name="status"
              value={newStudent.status}
              onChange={handleChange}
            >
              <option value="">Select Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

            <input
              type="date"
              name="date"
              value={newStudent.date}
              onChange={handleChange}
            />

            <div className="modal-buttons">
              <button
                className="cancel-btn"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>

              <button
                className="save-btn"
                onClick={handleAddStudent}
              >
                Add Student
              </button>
            </div>
          </div>
        </div>
      )}

      

    </div>

</div>
  )}
export default UserManagement