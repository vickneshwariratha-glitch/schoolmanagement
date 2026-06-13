import React from 'react'
import { useState, useEffect } from 'react'
import axios from 'axios'


const Home = () => {
    const[data,setData]=useState([])
    useEffect(()=>{

        axios.get("http://localhost:3000/students")
        .then(res=>setData(res.data))
        .catch(err=>console.log(err));
    },[])

    
      
    
  return (
   <div className="chart-section">

          <div className="chart-card">
            <h2>Attendance Overview</h2>
            <p>Last 7 days across all classes</p>

            <div className="fake-chart">
              <svg viewBox="0 0 300 120">
                <polyline
                  fill="none"
                  stroke="#3d4cff"
                  strokeWidth="4"
                  points="10,80 50,75 90,40 130,55 170,30 210,50 260,20"
                />
              </svg>
            </div>
          </div>

          <div className="chart-card">
            <h2>Fee Collection</h2>
            <p>Monthly Collection</p>

            <div className="bars">
              <div style={{ height: "80px" }}></div>
              <div style={{ height: "130px" }}></div>
              <div style={{ height: "120px" }}></div>
              <div style={{ height: "90px" }}></div>
              <div style={{ height: "170px" }}></div>
              <div style={{ height: "100px" }}></div>
            </div>
          </div>

        </div>
  )
}

export default Home