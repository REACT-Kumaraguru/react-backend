import React from 'react';

const PblAttendance = () => {
  return (
    <div style={{ width: '100vw', height: '100vh', margin: 0, padding: 0, overflow: 'hidden' }}>
      <iframe
        src="/pbl-attendance.html"
        title="PBL Attendance System"
        style={{
          width: '100%',
          height: '100%',
          border: 'none',
          display: 'block'
        }}
        allowFullScreen
      />
    </div>
  );
};

export default PblAttendance;
