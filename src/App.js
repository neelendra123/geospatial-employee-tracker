import React, { useState, useMemo } from 'react';
import './App.css';
import { employeeData } from './data/mockData';
import EmployeeList from './components/EmployeeList';
import MapView from './components/MapView';

function App() {
  const [employees] = useState(employeeData);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  
  // New States for Search and Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  // Derive filtered data based on search and dropdown
  const filteredEmployees = useMemo(() => {
    return employees.filter(emp => {
      const matchesSearch = emp.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            emp.role.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = filterStatus === 'All' || emp.status === filterStatus;
      return matchesSearch && matchesStatus;
    });
  }, [employees, searchQuery, filterStatus]);

  // KPI Calculations
  const activeCount = employees.filter(e => e.status === 'Active').length;
  const transitCount = employees.filter(e => e.status === 'In Transit').length;

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="logo-section">
          <h1>Geospatial Employee Tracker</h1>
          <p>Live Operations Dashboard</p>
        </div>
        
        {/* KPI Metrics Dashboard */}
        <div className="kpi-dashboard">
          <div className="kpi-card">
            <span className="kpi-value">{employees.length}</span>
            <span className="kpi-label">Total Fleet</span>
          </div>
          <div className="kpi-card active-kpi">
            <span className="kpi-value">{activeCount}</span>
            <span className="kpi-label">Active on Site</span>
          </div>
          <div className="kpi-card transit-kpi">
            <span className="kpi-value">{transitCount}</span>
            <span className="kpi-label">Moving</span>
          </div>
        </div>
      </header>
      
      <main className="dashboard-layout">
        <EmployeeList 
          employees={filteredEmployees} 
          onSelectEmployee={setSelectedEmployee}
          selectedEmployeeId={selectedEmployee?.id}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          filterStatus={filterStatus}
          setFilterStatus={setFilterStatus}
        />
        <MapView 
          employees={filteredEmployees} 
          selectedEmployee={selectedEmployee} 
        />
      </main>
    </div>
  );
}

export default App;