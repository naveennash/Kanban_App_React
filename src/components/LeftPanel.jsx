// src/components/LeftPanel.jsx
import React from 'react';

const LeftPanel = () => {
  return (
    <div className="left">
      <div className="left1">
        <img src="/kanban icon.png" alt="" />
      </div>
      <div className="left2">
        <img src="/search.png" alt="" />
        <p>Search Issue</p>
      </div>
      <div className="left3">
        <img src="/plus.png" alt="" />
        <p>Create Issue</p>
      </div>
      <div className="left4">
        <img src="/about.png" alt="" />
        <p>About</p>
      </div>
    </div>
  );
};

export default LeftPanel;
