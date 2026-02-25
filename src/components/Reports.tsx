import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

const Reports: React.FC = () => {
  const { state } = useApp();
  const [reportType, setReportType] = useState('daily_summary');

  const generateReport = () => {
    const reportData = {
      title: 'Daily Operations Report',
      date: new Date().toLocaleDateString(),
      shift: 'Morning Shift (06:00 - 14:00)',
      attendance: {
        total: state.attendance.length,
        present: state.attendance.filter(a => a.status === 'present').length,
        late: state.attendance.filter(a => a.status === 'late').length,
        absent: state.attendance.filter(a => a.status === 'absent').length,
      },
      assignments: state.assignments.map(a => ({
        truck: a.truck.truckNumber,
        spot: a.spotLocation.spotCode,
        driver: a.driver ? `${a.driver.firstName} ${a.driver.lastName}` : 'Not Assigned',
        sprayer: a.sprayer ? `${a.sprayer.firstName} ${a.sprayer.lastName}` : 'Not Assigned',
        status: a.status,
      })),
    };

    return reportData;
  };

  const exportToCSV = () => {
    const report = generateReport();
    
    let csvContent = 'Daily Operations Report\n';
    csvContent += `Date,${report.date}\n`;
    csvContent += `Shift,${report.shift}\n\n`;
    
    csvContent += 'ATTENDANCE\n';
    csvContent += `Total Workers,${report.attendance.total}\n`;
    csvContent += `Present,${report.attendance.present}\n`;
    csvContent += `Late,${report.attendance.late}\n`;
    csvContent += `Absent,${report.attendance.absent}\n\n`;
    
    csvContent += 'TRUCK ASSIGNMENTS\n';
    csvContent += 'Truck,Spot,Driver,Sprayer,Status\n';
    report.assignments.forEach(a => {
      csvContent += `${a.truck},${a.spot},"${a.driver}","${a.sprayer}",${a.status}\n`;
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `deicing_report_${report.date.replace(/\//g, '-')}.csv`;
    link.click();
  };

  const exportToPDF = () => {
    alert('PDF export would be implemented with a PDF library like jsPDF or react-pdf');
  };

  const report = generateReport();

  return (
    <div className="reports">
      <div className="section-header">
        <h2>📄 Reports & Export</h2>
        <p>Generate and export daily operations reports</p>
      </div>

      <div className="report-controls">
        <div className="report-type-selector">
          <label>Report Type:</label>
          <select 
            value={reportType} 
            onChange={(e) => setReportType(e.target.value)}
          >
            <option value="daily_summary">Daily Summary</option>
            <option value="attendance">Attendance Report</option>
            <option value="assignments">Truck Assignments</option>
          </select>
        </div>

        <div className="export-buttons">
          <button className="btn btn-primary" onClick={exportToCSV}>
            📊 Export CSV
          </button>
          <button className="btn btn-secondary" onClick={exportToPDF}>
            📄 Export PDF
          </button>
        </div>
      </div>

      <div className="report-preview">
        <h3>📋 Report Preview</h3>
        
        <div className="report-header-info">
          <h4>{report.title}</h4>
          <p><strong>Date:</strong> {report.date}</p>
          <p><strong>Shift:</strong> {report.shift}</p>
        </div>

        <div className="report-section">
          <h5>ATTENDANCE SUMMARY</h5>
          <div className="report-stats">
            <div className="report-stat">
              <span className="stat-number">{report.attendance.total}</span>
              <span className="stat-desc">Total Scheduled</span>
            </div>
            <div className="report-stat present">
              <span className="stat-number">{report.attendance.present}</span>
              <span className="stat-desc">Present</span>
            </div>
            <div className="report-stat late">
              <span className="stat-number">{report.attendance.late}</span>
              <span className="stat-desc">Late</span>
            </div>
            <div className="report-stat absent">
              <span className="stat-number">{report.attendance.absent}</span>
              <span className="stat-desc">Absent</span>
            </div>
          </div>
        </div>

        <div className="report-section">
          <h5>TRUCK ASSIGNMENTS</h5>
          <table className="report-table">
            <thead>
              <tr>
                <th>Truck</th>
                <th>Spot</th>
                <th>Driver</th>
                <th>Sprayer</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {report.assignments.length === 0 ? (
                <tr>
                  <td colSpan={5} className="empty-message">No assignments yet</td>
                </tr>
              ) : (
                report.assignments.map((assignment, index) => (
                  <tr key={index}>
                    <td>{assignment.truck}</td>
                    <td>{assignment.spot}</td>
                    <td>{assignment.driver}</td>
                    <td>{assignment.sprayer}</td>
                    <td>{assignment.status}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Reports;
