import React from "react";
import {
  FaUsers,
  FaBook,
  FaRupeeSign,
  FaUserGraduate,
  FaChartBar,
  FaCog,
  FaFileAlt,
  FaClipboardCheck,
  FaBell,
  FaSearch,
  FaPlus,
  FaGraduationCap
} from "react-icons/fa";
import { Link,NavLink } from "react-router-dom";
import { Chart as ChartJS, defaults } from 'chart.js/auto'
import { Bar,Line } from 'react-chartjs-2'

import "./Dashboard.css";

const Dashboard = () => {
  defaults.maintainAspectRatio=false;
  defaults.responsive=true;
  defaults.plugins.title.display=true;
  defaults.plugins.title.align="start";
  defaults.plugins.title.font.size=20;
  defaults.plugins.title.color="black"; 
  return (
    <div className="dashboard-container">

      {/* Sidebar */}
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
         ><FaBook/>Academic
         </NavLink></li>
          {/* <li><FaClipboardCheck /> Attendance</li> */}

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
          {/* <li><FaFileAlt /> Documents</li> */}
          {/* <li><FaCog /> Settings</li> */}
          {/* <li>✔ Approvals</li> */}
        </ul>
      </div>

      {/* Main Content */}
      <div className="main-content">

        {/* Header */}
        <div className="header">
          <div className="search-box">
            <FaSearch />
            <input type="text" placeholder="Search..." />
          </div>

          <div className="header-right">
            <FaBell className="bell" />

            <div className="profile">
              <img
                src="https://i.pravatar.cc/50"
                alt="profile"
              />
              <div>
                <h4>Sarah Johnson</h4>
                <p>Teacher</p>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Title */}
        <div className="title-section">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome Back, Elena Here's What's happening today.</p>
          </div>

          <div className="buttons">
            <button className="btn-light">
              <FaPlus /> Add Student
            </button>

            <button className="btn-primary">
              🔔 New Announcement
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="cards">

          <div className="card">
            <FaUserGraduate className="card-icon" />
            <span className="growth">+3.5%</span>
            <h2>1,250</h2>
            <p>Total Students</p>
          </div>

          <div className="card">
            <FaUsers className="card-icon" />
            <span className="growth">+1.2%</span>
            <h2>85</h2>
            <p>Total Staff</p>
          </div>

          <div className="card green">
            <FaBook className="card-icon" />
            <span className="growth">+0.8%</span>
            <h2>48</h2>
            <p>Total Classes</p>
          </div>

          <div className="card">
            <FaRupeeSign className="card-icon" />
            <span className="growth">+5.1%</span>
            <h2>152k</h2>
            <p>Total Revenue</p>
          </div>

        </div>

        {/* Charts */}
        <div>
          <Line data={{labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
                      datasets:[
                        {label:"Attendance",
                          data:[48,52 ,75,62,82,68,92],
                          backgroundColor:"#2837d4",
                          borderColor:"#2837d4"
                        },
                      ]
          }}
           options={{
            elements:{
              line:{
                tension:0.5,
              },
            },
            plugins:{
              title:{
                text:"Attendance overview",
              },
              subtitle: {
                display: true,
               
                text: '(Last 7 days across all classes)'
            },
            },
          }}/>

        </div>
        <div>
          <Bar data={{labels:["Jan","Feb","Mar","Apr","May","Jun"],
              datasets:[
                {label:"Collected",
                  data:[38,65,58,42,88,45],
                },
              ]
          }}
          options={{
            plugins:{
              title:{
                text:"Fee Collection",
              },
                 subtitle: {
                display: true,
               
                text: '(Monthly Collection K)'
            },
            },
          }}/>
        </div>
      
        {/* Bottom Section */}

<div className="bottom-section">

  {/* Recent Activity */}

  <div className="activity-card">
    <div className="card-header">
      <h2>Recent Activity</h2>
      <p>Live update from today</p>
    </div>

    <div className="activity-list">

      <div className="activity-item">
        <div className="activity-icon green">🎓</div>
        <div>
          <h4>Liam Smith admitted to Grade 5</h4>
          <span>Admin Elena • 3 minutes ago</span>
        </div>
      </div>

      <div className="activity-item">
        <div className="activity-icon purple">₹</div>
        <div>
          <h4>Emily Brown paid fee for Term 1</h4>
          <span>Emily Brown • 12 minutes ago</span>
        </div>
      </div>

      <div className="activity-item">
        <div className="activity-icon green">🎓</div>
        <div>
          <h4>Emily Brown admitted to Grade 6</h4>
          <span>Admin Elena • 25 minutes ago</span>
        </div>
      </div>

      <div className="activity-item">
        <div className="activity-icon purple">₹</div>
        <div>
          <h4>Emily Brown paid fee for Term 2</h4>
          <span>Emily Brown • 1 hour ago</span>
        </div>
      </div>

      <div className="activity-item">
        <div className="activity-icon success">✓</div>
        <div>
          <h4>Attendance marked for Grade 5A</h4>
          <span>Sarah Connor • 2 hours ago</span>
        </div>
      </div>

      <div className="activity-item">
        <div className="activity-icon violet">🔔</div>
        <div>
          <h4>Annual Sports Day Announcement</h4>
          <span>Principal Johnson • 3 hours ago</span>
        </div>
      </div>

    </div>
  </div>

  {/* Alert Section */}

  <div className="alert-card">

    <div className="card-header alert-header">
      <div>
        <h2>Alert</h2>
        <p>4 unread notifications</p>
      </div>

      <span className="badge">4 New</span>
    </div>

    <div className="alert-item">
      <div className="alert-icon">🔔</div>
      <div>
        <h4>New Admission Request</h4>
        <span>A new admission request has been submitted.</span>
      </div>
    </div>

    <div className="alert-item">
      <div className="alert-icon">🔔</div>
      <div>
        <h4>Approval Request</h4>
        <span>Leave request submitted.</span>
      </div>
    </div>

    <div className="alert-item warning">
      <div className="alert-icon">⚠️</div>
      <div>
        <h4>Fee Payment Overdue</h4>
        <span>12 students have overdue fee payments.</span>
      </div>
    </div>

    <div className="alert-item warning">
      <div className="alert-icon">⚠️</div>
      <div>
        <h4>Attendance Alert</h4>
        <span>Attendance below 75% this week.</span>
      </div>
    </div>

  </div>

  {/* Pending Approval */}

  <div className="approval-card">

    <div className="card-header">
      <h2>Pending Approvals</h2>
      <p>Require your action</p>
    </div>

    <div className="approval-item">
      <h3>Sarah Connor</h3>
      <span className="tag">Leave</span>

      <p>Medical leave request for 3 days</p>

      <div className="action-buttons">
        <button className="approve">Approve</button>
        <button className="reject">Reject</button>
      </div>
    </div>

    <div className="approval-item">
      <h3>James Porter</h3>
      <span className="tag">Attendance Edit</span>

      <p>Request to correct attendance</p>

      <div className="action-buttons">
        <button className="approve">Approve</button>
        <button className="reject">Reject</button>
      </div>
    </div>

    <div className="approval-item">
      <h3>Robert Chen</h3>
      <span className="tag">Attendance Edit</span>

      <p>Attendance correction</p>

      <div className="action-buttons">
        <button className="approve">Approve</button>
        <button className="reject">Reject</button>
      </div>
    </div>

  </div>

</div>
      
      </div>
      
    </div>
  );
};

export default Dashboard;