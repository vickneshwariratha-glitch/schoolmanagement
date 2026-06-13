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
  FaCalendarCheck,
  FaGraduationCap,
  FaClock,
} from "react-icons/fa";
import { Link,NavLink } from "react-router-dom";
import { Chart as ChartJS, defaults } from 'chart.js/auto'
import { Bar,Line } from 'react-chartjs-2'

import "./Dashboard.css";

const Reports = () => {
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
          
      
          
          {/* <li>💬 Communication</li>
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

      <div className="academic-page">
            <div className="academic-header">
              <div>
                <h1>Report & Analysis</h1>
                <p>Comprehensive school performance insights and export tools</p>
              </div> 
      
              <button className="add-class-btn">
                <FaPlus /> Export Excel
              </button>
            </div>
      
            {/* Tabs */}
      
            <div className="academic-tabs">
              <button className="active-tab">
                <FaGraduationCap />
                Academic Reports
              </button>
      
              <button>
                Financial Reports
         
              </button>
      
              <button>
                <FaClock />
                Attendance Analysis
              </button>
      
              
            </div>
             {/* Cards */}
                    <div className="cards">
            
                      <div className="card">
                        <FaCalendarCheck className="card-icon" />
                        
                        <h2>81.2%</h2>
                        <p>Overall Average <br/>2.3% increased vs last term</p>
                      </div>
            
                      <div className="card">
                        <FaCalendarCheck className="card-icon" />
                        {/* <span className="growth">+1.2%</span> */}
                        <h2>92.6%</h2>
                        <p>Pass Rate <br/>1.8% increased vs last term</p>
                      </div>
            
                      <div className="card green">
                        <FaCalendarCheck className="card-icon" />
                        {/* <span className="growth">+0.8%</span> */}
                        <h2>Olivia W.</h2>
                        <p>Top Score<br/>Avg 96.4%</p>
                      </div>
            
                      <div className="card">
                        <FaCalendarCheck className="card-icon" />
                        {/* <span className="growth">+5.1%</span> */}
                        <h2>14</h2>
                        <p>Risk students<br/>Below 60% avg</p>
                      </div>
            
                    </div>
                    <div>
                              <Bar data={{labels:["Maths","English","History","Arts","PE","Science"],
                                  datasets:[
                                    {label:"Avg",
                                      data:[78,74,68,90,95,82],
                                    },
                                  ]
                              }}
                              options={{
                                plugins:{
                                  title:{
                                    text:"Subject Wise Average Performance",
                                  },
                                    
                                },
                              }}/>
                            </div>

                    
            </div>
</div>
  );
};
export default Reports