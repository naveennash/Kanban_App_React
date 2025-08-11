import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import TaskCard from './TaskCard';

const BoardColumn = ({ columnId, title, tasks, onCardClick }) => {
  const { setNodeRef, isOver } = useDroppable({ id: columnId });

  return (
    <div
      className="right41"
      ref={setNodeRef}
      style={{ backgroundColor: isOver ? '#e3f2fd' : undefined }}
    >
      <div className="right411">
        {title} <span className="number">{tasks.length}</span>
      </div>
      <div className="right412">
        {tasks.map((task) => (
            // <div onClick={() => { console.log('Task clicked:', task); onCardClick(task); }} style={{ padding: '10px', background: 'lightgray', marginBottom: '8px', cursor: 'pointer' }}>
            //     {task.text}
            // </div>
            // <div onClick={() => onCardClick(task)}>{task.text}</div>
        <TaskCard
             key={task.id}
             id={`${columnId}:${task.id}`}
             text={task.text}
             onClick={() => {
                 console.log('BoardColumn onCardClick:', task);
                 onCardClick(task);
             }}
        />
        ))}
      </div>
    </div>
  );
};

export default BoardColumn;
