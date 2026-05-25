import React from 'react';

const EmployeeList = ({ 
  employees, 
  onSelectEmployee, 
  selectedEmployeeId,
  searchQuery,
  setSearchQuery,
  filterStatus,
  setFilterStatus 
}) => {
  return (
    <div className="employee-sidebar">
      <div className="sidebar-header">
        <h2>Team Roster</h2>
        
        {/* Search & Filter Controls */}
        <div className="filters">
          <input 
            type="text" 
            placeholder="Search employees..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          <select 
            value={filterStatus} 
            onChange={(e) => setFilterStatus(e.target.value)}
            className="status-filter"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="In Transit">In Transit</option>
            <option value="Offline">Offline</option>
          </select>
        </div>
      </div>

      <div className="employee-list">
        {employees.length === 0 ? (
          <p className="no-results">No employees match your search.</p>
        ) : (
          employees.map((emp) => (
            <div 
              key={emp.id} 
              className={`employee-card ${selectedEmployeeId === emp.id ? 'selected' : ''}`}
              onClick={() => onSelectEmployee(emp)}
            >
              <img src={emp.avatar} alt={emp.name} className="avatar" />
              <div className="employee-info">
                <h3>{emp.name}</h3>
                <p className="role">{emp.role}</p>
                <div className="status-container">
                  <span className={`status-indicator ${emp.status.replace(/\s+/g, '-').toLowerCase()}`}></span>
                  <span className="status-text">{emp.status}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default EmployeeList;