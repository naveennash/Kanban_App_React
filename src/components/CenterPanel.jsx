import React from 'react';

const CenterPanel = () => {
  return (
    <div className="center">
      <div className="center1">
        <div className="center11">
          <img src="/singularity_icon.png" alt="" />
        </div>
        <div className="center12">
          <p>singularity 2</p>
          <p>Software project</p>
        </div>
      </div>
      <div className="center2">
        <img src="/kanban_board.png" alt="" />
        <p>Kanban Board</p>
      </div>
      <div className="center2">
        <img src="/project_settings.png" alt="" />
        <p>Project settings</p>
      </div>
      <div className="center_border"></div>
      <div className="center2">
        <img src="/Releases.png" alt="" />
        <p>Releases</p>
      </div>
      <div className="center2">
        <img src="/Issues.png" alt="" />
        <p>Issues and filters</p>
      </div>
      <div className="center2">
        <img src="/Pages.png" alt="" />
        <p>Pages</p>
      </div>
      <div className="center2">
        <img src="/Reports.png" alt="" />
        <p>Reports</p>
      </div>
      <div className="center2">
        <img src="/Components.png" alt="" />
        <p>Components</p>
      </div>
    </div>
  );
};

export default CenterPanel;
