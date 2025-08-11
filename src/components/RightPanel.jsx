import React, { useState } from 'react';
import { DndContext } from '@dnd-kit/core';  // Import DndContext
import BoardColumn from './BoardColumn';
import TaskModal from './TaskModal';

const RightPanel = () => {
  const [boardData, setBoardData] = useState([
    {
      columnId: 'backlog',
      title: 'Backlog',
      tasks: [
        { id: '1', text: 'Try dragging issues to different columns to transition their status.' },
        { id: '2', text: '2nd task' },
      ],
    },
    {
      columnId: 'selected',
      title: 'Selected for Development',
      tasks: [{ id: '3', text: '3rd task' }],
    },
    {
      columnId: 'inprogress',
      title: 'In Progress',
      tasks: [{ id: '4', text: '4th task' }],
    },
    {
      columnId: 'done',
      title: 'Done',
      tasks: [{ id: '5', text: '5th task' }],
    },
  ]);

  const [selectedTask, setSelectedTask] = useState(null);

  const handleCardClick = (task) => {
    console.log('Task clicked:', task);
    setSelectedTask(task);
    };


  const handleModalClose = () => {
    setSelectedTask(null);
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return; // dropped outside droppable area

    const [activeColumnId, activeTaskId] = active.id.split(':');
    const [overColumnId] = over.id.split(':');

    if (activeColumnId !== overColumnId) {
      setBoardData((current) => {
        // Remove task from the source column
        const newBoard = current.map((column) => {
          if (column.columnId === activeColumnId) {
            return {
              ...column,
              tasks: column.tasks.filter((task) => task.id !== activeTaskId),
            };
          }
          return column;
        });

        // Find the moved task object
        const movedTask = current
          .find((col) => col.columnId === activeColumnId)
          .tasks.find((task) => task.id === activeTaskId);

        // Add the moved task to the target column
        return newBoard.map((column) => {
          if (column.columnId === overColumnId) {
            return {
              ...column,
              tasks: [...column.tasks, movedTask],
            };
          }
          return column;
        });
      });
    }
  };
console.log('Selected Task in RightPanel:', selectedTask);
  return (
    <div className="right">
      <div className="right1">
        <p>Projects</p>
        <span className="slash">/</span>
        <p>singularity 2</p>
        <span className="slash">/</span>
        <p>Kanban Board</p>
      </div>

      <div className="right2">
        <p className="kanban">Kanban board</p>
        <a href="https://github.com/oldboyxx/jira_clone" className="link">
          <button className="github">
            <img src="/github.png" alt="" />
            <p>Github Repo</p>
          </button>
        </a>
      </div>

      <div className="right3">
        <div className="right31">
          <img src="/search1.png" alt="" />
          <input type="text" />
        </div>
        <div className="right32">
          <img src="/img1.png" alt="" />
          <img src="/img2.png" alt="" />
          <img src="/img3.png" alt="" />
        </div>
        <div className="right33">
          <button>Only My Issues</button>
        </div>
        <div className="right33">
          <button>Recently Updated</button>
        </div>
      </div>

      <DndContext onDragEnd={handleDragEnd}>
        <div className="right4">
          {boardData.map((column) => (
            <BoardColumn
              key={column.columnId}
              columnId={column.columnId}
              title={column.title}
              tasks={column.tasks}
              onCardClick={handleCardClick}
            />
          ))}
        </div>
      </DndContext>
        {selectedTask && (
        <TaskModal task={selectedTask} onClose={handleModalClose} />
        )}        {/* <TaskModal task={{ id: 'test', text: 'Test task' }} onClose={handleModalClose} />  */}
    </div>
  );
};

export default RightPanel;
