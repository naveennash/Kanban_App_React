import React, { useRef } from 'react';
import { useDraggable } from '@dnd-kit/core';

const TaskCard = ({ id, text, onClick }) => {
  const isDragging = useRef(false);
  const clickTimeout = useRef(null);

  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id,
    onDragStart: () => {
      console.log('Drag started');
      isDragging.current = true;
      if (clickTimeout.current) {
        clearTimeout(clickTimeout.current);
        clickTimeout.current = null;
      }
    },
    onDragEnd: () => {
      console.log('Drag ended');
      clickTimeout.current = setTimeout(() => {
        isDragging.current = false;
        console.log('Dragging flag reset');
      }, 200);
    },
    onDragCancel: () => {
      console.log('Drag canceled');
      isDragging.current = false;
      if (clickTimeout.current) {
        clearTimeout(clickTimeout.current);
        clickTimeout.current = null;
      }
    },
  });

  const style = {
    transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
    userSelect: 'none',
    padding: '10px',
    marginBottom: '8px',
    backgroundColor: 'white',
    borderRadius: '4px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    display: 'flex',
    alignItems: 'center',
    cursor: 'default',
  };

  const dragHandleStyle = {
    cursor: 'grab',
    padding: '8px',
    marginRight: '10px',
    backgroundColor: '#eee',
    borderRadius: '4px',
    userSelect: 'none',
  };

  const handleClick = (e) => {
    console.log('Clicked. Is dragging?', isDragging.current);
    if (isDragging.current) {
      e.preventDefault();
      e.stopPropagation();
      console.log('Click suppressed due to dragging');
      return;
    }
    if (onClick) onClick();
  };

  return (
    <div ref={setNodeRef} style={style}>
      {/* Drag handle: only this area can be dragged */}
      <div {...listeners} {...attributes} style={dragHandleStyle} aria-label="Drag handle">
        ☰
      </div>

      {/* Rest of card clickable */}
      <div style={{ flex: 1 }} onClick={handleClick}>
        <div className="right4121">
          <div className="right41211">
            <p className="para">{text}</p>
            <div className="right412111">
              <div className="right4121111">
                <img src="/mark1.png" alt="" />
                <img src="/mark2.png" alt="" />
              </div>
              <div className="right4121112">
                <img src="/img2.png" alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
