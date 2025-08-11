import React, { useState } from 'react';
import { useDraggable } from '@dnd-kit/core';

const TestDraggable = () => {
  const [isDragging, setIsDragging] = useState(false);

  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: 'test-draggable',
    onDragStart: () => {
      setIsDragging(true);
      console.log('Drag started');
    },
    onDragEnd: () => {
      setIsDragging(false);
      console.log('Drag ended');
    },
    onDragCancel: () => {
      setIsDragging(false);
      console.log('Drag cancelled');
    },
  });

  const style = {
    transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
    opacity: isDragging ? 0.5 : 1,
    cursor: 'grab',
    userSelect: 'none',
    padding: '20px',
    backgroundColor: '#eee',
    width: '200px',
    textAlign: 'center',
    margin: '40px auto',
    borderRadius: '4px',
  };

  const handleClick = () => {
    if (!isDragging) {
      console.log('Clicked!');
    }
  };

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      style={style}
      onClick={handleClick}
    >
      Draggable Click Me
    </div>
  );
};

export default TestDraggable;
