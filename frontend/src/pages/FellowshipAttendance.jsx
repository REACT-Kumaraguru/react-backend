import React from 'react';

const FellowshipAttendance = () => {
  const [iframeSrc] = React.useState(() => `/student-workspace.html?_t=${Date.now()}`);

  return (
    <div style={{ width: '100vw', height: '100vh', margin: 0, padding: 0, overflow: 'hidden' }}>
      <iframe
        src={iframeSrc}
        title="Student Workspace"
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

export default FellowshipAttendance;
