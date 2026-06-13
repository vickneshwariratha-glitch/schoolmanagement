import React from 'react';
import './Fees.css'; // Importing the pure CSS styled architecture

// Standard explicit icon assets setup
import { 
  LayoutDashboard, Users, BookOpen, Calendar, CircleDollarSign, 
  MessageSquare, BarChart3, Folder, Settings, CheckSquare, 
  Search, Bell, Download, CheckCircle2, AlertCircle, 
  FileText, Pencil, Trash2, Layers 
} from 'lucide-react';

export default function Fees() {
  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard },
    { name: 'User Management', icon: Users },
    { name: 'Academic', icon: BookOpen },
    { name: 'Attendance', icon: Calendar },
    { name: 'Fees', icon: CircleDollarSign, active: true },
    { name: 'Communication', icon: MessageSquare },
    { name: 'Reports', icon: BarChart3 },
    { name: 'Documents', icon: Folder },
    { name: 'Settings', icon: Settings },
    { name: 'Approvals', icon: CheckSquare },
  ];

  const metrics = [
    { label: 'Total collected', amount: '$25,200', icon: CheckCircle2, status: 'collected' },
    { label: 'Pending/Partial', amount: '$11,800', icon: CircleDollarSign, status: 'pending' },
    { label: 'Total overdue', amount: '$6,6000', icon: AlertCircle, status: 'overdue' }, // Replicated typing variant directly from screen capture
  ];

  const tabs = [
    { name: 'Fee Structure', icon: FileText, active: true },
    { name: 'Payments', icon: CircleDollarSign },
    { name: 'Pending dues', icon: AlertCircle },
  ];

  const feeCategories = [
    { id: 1, title: 'Tution Fee', grade: 'Grade 3-5', amount: '$5,200', frequency: 'Annual' },
    { id: 2, title: 'Activity Fee', grade: 'Grade 3-8', amount: '$800', frequency: 'Annual' },
    { id: 3, title: 'Transport Fee', grade: 'Grade 3-8', amount: '$1,200', frequency: 'Annual' },
    { id: 4, title: 'Library Fee', grade: 'Grade 3-8', amount: '$400', frequency: 'Annual' },
    { id: 5, title: 'Lab Fee', grade: 'Grade 6-8', amount: '$600', frequency: 'Annual' },
    { id: 6, title: 'Sports Fee', grade: 'Grade 3-8', amount: '$350', frequency: 'Quarterly', isSpecial: true },
  ];

  return (
    <div className="dashboard-container">
      
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="brand-section">
          <div className="brand-icon-box">
            <BookOpen size={24} style={{ fill: 'currentColor' }} />
          </div>
          <span className="brand-name">EDUSMART</span>
        </div>

        <nav className="nav-list">
          {navItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <button key={idx} className={`nav-btn ${item.active ? 'active' : ''}`}>
                <Icon size={20} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* MAIN LAYOUT WRAPPER */}
      <div className="main-content">
        
        {/* TOP BAR */}
        <header className="top-header">
          <div className="search-wrapper">
            <span className="search-icon">
              <Search size={20} />
            </span>
            <input type="text" placeholder="Search...... /" className="search-input" />
          </div>

          <div className="header-actions">
            <button className="notification-btn">
              <Bell size={20} />
              <span className="notification-dot"></span>
            </button>
            
            <div className="user-profile">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150&auto=format&fit=crop" 
                alt="Sarah Johnson" 
                className="avatar" 
              />
              <div className="profile-info">
                <span className="user-name">Sarah Johnson</span>
                <span className="user-role">Teacher</span>
              </div>
            </div>
          </div>
        </header>

        {/* WORKSPACE PANELS */}
        <main className="page-body">
          
          <div className="heading-row">
            <div>
              <h1 className="page-title">Fee Management</h1>
              <p className="page-subtitle">Track fees structure, payments and pending.</p>
            </div>
            <button className="btn-export">
              <Download size={16} />
              Export Excel
            </button>
          </div>

          {/* TOP METRICS DASHBOARD CARDS */}
          <div className="metrics-grid">
            {metrics.map((metric, i) => {
              const Icon = metric.icon;
              return (
                <div key={i} className={`metric-card metric-card-left ${metric.status}`}>
                  <div className="metric-content">
                    <div className={`metric-icon-box ${metric.status}`}>
                      <Icon size={24} />
                    </div>
                    <div className="metric-data">
                      <span className="metric-value">{metric.amount}</span>
                      <span className="metric-label">{metric.label}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* SUB MENU FILTER CONTROLS */}
          <div className="sub-tabs">
            {tabs.map((tab, i) => {
              const Icon = tab.icon;
              return (
                <button key={i} className={`tab-btn ${tab.active ? 'active' : ''}`}>
                  <Icon size={16} />
                  {tab.name}
                </button>
              );
            })}
          </div>

          {/* BOTTOM SECTION CARDS GRID */}
          <div>
            <h2 className="section-title">Fee Categories</h2>
            <p className="section-subtitle">Define and manage school fee categories</p>

            <div className="cards-grid">
              {feeCategories.map((card) => (
                <div key={card.id} className="fee-card">
                  <div className="fee-card-top">
                    <div className="fee-info-block">
                      <div className="fee-icon-container">
                        <Layers size={20} />
                      </div>
                      <div>
                        <h3 className="fee-title">{card.title}</h3>
                        <span className="fee-grade">{card.grade}</span>
                      </div>
                    </div>
                    
                    <div className="action-buttons">
                      <button className="action-btn">
                        <Pencil size={16} />
                      </button>
                      <button className="action-btn delete">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="fee-card-bottom">
                    <span className="fee-amount">{card.amount}</span>
                    <span className={`frequency-badge ${card.isSpecial ? 'purple' : ''}`}>
                      {card.frequency}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}