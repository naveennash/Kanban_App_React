import React, { useState, useEffect, useMemo } from 'react';

const TaskModal = ({ task, onClose }) => {
  // Memoize safeTask to avoid recreating on every render
  const safeTask = useMemo(() => task || {}, [task]);

  // Now use safeTask as before
  const [title, setTitle] = useState(safeTask.title || 'STORY-1767370');
  const [description, setDescription] = useState(
    safeTask.description || 'Try dragging issues to different columns to transition their status.'
  );
  const [comments, setComments] = useState(safeTask.comments || []);
  const [newComment, setNewComment] = useState('');
  const [status, setStatus] = useState(safeTask.status || 'BACKLOG');
  const [assignee, setAssignee] = useState(safeTask.assignee || 'Unassigned');
  const [reporter, setReporter] = useState(safeTask.reporter || 'Assign Reporter');
  const [priority, setPriority] = useState(safeTask.priority || 'Assign Priority');
  const [originalEstimate, setOriginalEstimate] = useState(safeTask.originalEstimate || 14);
  const [loggedHours, setLoggedHours] = useState(safeTask.loggedHours || 12);

  useEffect(() => {
    setTitle(safeTask.title || 'STORY-1767370');
    setDescription(
      safeTask.description || 'Try dragging issues to different columns to transition their status.'
    );
    setComments(safeTask.comments || []);
    setStatus(safeTask.status || 'BACKLOG');
    setAssignee(safeTask.assignee || 'Unassigned');
    setReporter(safeTask.reporter || 'Assign Reporter');
    setPriority(safeTask.priority || 'Assign Priority');
    setOriginalEstimate(safeTask.originalEstimate || 14);
    setLoggedHours(safeTask.loggedHours || 12);
    setNewComment('');
  }, [safeTask]);

  // Add new comment handler
  const handleAddComment = () => {
    if (newComment.trim() === '') return;
    setComments([
      ...comments,
      {
        author: 'You',
        date: 'Just now',
        text: [newComment],
      },
    ]);
    setNewComment('');
  };

  // Cancel comment input
  const handleCancelComment = () => setNewComment('');

  // Handlers for selecting status, assignee, reporter, priority (basic example)
  const selectStatus = (newStatus) => setStatus(newStatus);
  const selectAssignee = (newAssignee) => setAssignee(newAssignee);
  const selectReporter = (newReporter) => setReporter(newReporter);
  const selectPriority = (newPriority) => setPriority(newPriority);

  return (
    <div className="first1">
      <div className="first">
        {/* Left panel */}
        <div className="firstleft">
          <div className="firstleft1">
            <img src="mark1.png" alt="Mark" />
            <p>{title}</p>
          </div>
          <div className="firstleft2">
            <p>{description}</p>
          </div>
          <div className="firstleft3">
            <p className="head">Description</p>
            <div className="firstleft3A">
              <p>
                An issue's status indicates its current place in the project's workflow. Here's a
                list of the statuses that come with JIRA products, depending on what projects you've
                created on your site.
              </p>
              <h4>Jira software issue statuses:</h4>
              <h3 className="background">Backlog</h3>
              <p>The issue is waiting to be picked up in a future sprint.</p>
              <h3 className="background">Selected</h3>
              <p>The issue is open and ready for the assignee to start work on it.</p>
              <h3 className="blue">In Progress</h3>
              <p>This issue is being actively worked on at the moment by the assignee.</p>
              <h3 className="green">Done</h3>
              <p>Work has finished on the issue.</p>
            </div>
          </div>

          <div className="firstleft4">
            <p className="head">Comments</p>
            {/* New comment input */}
            <div className="firstleft41">
              <img src="img1.png" alt="User" />
              <div className="firstleft411A">
                <textarea
                  cols="50"
                  rows="2"
                  className="textarea"
                  placeholder="Add a comment..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                />
                <p>
                  <span className="bold">Pro tip:</span> press <span className="m">M</span> to comment
                </p>
                <div className="firstleft3B">
                  <button className="save" onClick={handleAddComment}>
                    Save
                  </button>
                  <button className="cancel" onClick={handleCancelComment}>
                    Cancel
                  </button>
                </div>
              </div>
            </div>

            {/* Existing comments */}
            {comments.map((comment, i) => (
              <div key={i} className="firstleft41 firstleft41a">
                <img src="img1.png" alt="User" />
                <div className="firstleft411B">
                  <p className="gray">
                    <span className="bold">{comment.author}</span> {comment.date}
                  </p>
                  {comment.text.map((line, idx) => (
                    <p key={idx} className="B">
                      {line}
                    </p>
                  ))}
                  <p className="gray">Edit . Delete</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right panel */}
        <div className="firstright">
          <div className="firstright1">
            <div className="firstright11">
              <img src="feedback.png" alt="Feedback" />
              <p>Give feedback</p>
            </div>
            <div className="firstright11">
              <img src="copylink.png" alt="Copy link" />
              <p>Copy link</p>
            </div>
            <div className="firstright11">
              <img src="delete.png" alt="Delete" />
            </div>
            <div className="firstright11">
              <img
                src="close.png"
                alt="Close"
                className="close"
                style={{ cursor: 'pointer' }}
                onClick={onClose}
              />
            </div>
          </div>

          <div className="firstright2">
            <p className="headbold">STATUS</p>
            <div className="nash">
              <p className="background1 answer">{status}</p>
            </div>
            <div className="firstright31">
              <div className="firstright311">
                <p style={{ marginBottom: 0 }}>Search</p>
              </div>
              <div
                className="firstright311"
                onClick={() => selectStatus('BACKLOG')}
                style={{ cursor: 'pointer' }}
              >
                <p className="background1 opt1">BACKLOG</p>
              </div>
              <div
                className="firstright311"
                onClick={() => selectStatus('SELECTED FOR DEVELOPMENT')}
                style={{ cursor: 'pointer' }}
              >
                <p className="background1 opt2">SELECTED FOR DEVELOPMENT</p>
              </div>
              <div
                className="firstright311"
                onClick={() => selectStatus('IN PROGRESS')}
                style={{ cursor: 'pointer' }}
              >
                <p className="blue opt3">IN PROGRESS</p>
              </div>
              <div
                className="firstright311"
                onClick={() => selectStatus('DONE')}
                style={{ cursor: 'pointer' }}
              >
                <p className="green opt4">DONE</p>
              </div>
            </div>
          </div>

          <div className="firstright3">
            <p className="headbold">ASSIGNEES</p>
            <p className="gray unassigned ans1">{assignee}</p>
            <div className="firstright31a">
              <div className="firstright311a">
                <p style={{ marginBottom: 0 }}>Search</p>
              </div>
              <div
                className="firstright311a opt1a"
                onClick={() => selectAssignee('Pickle Rick')}
                style={{ cursor: 'pointer' }}
              >
                <img src="img3.png" alt="" />
                <p>Pickle Rick</p>
              </div>
              <div
                className="firstright311a opt2b"
                onClick={() => selectAssignee('Baby Yoda')}
                style={{ cursor: 'pointer' }}
              >
                <img src="img2.png" alt="" />
                <p>Baby Yoda</p>
              </div>
              <div
                className="firstright311a opt3c"
                onClick={() => selectAssignee('Lord Gaben')}
                style={{ cursor: 'pointer' }}
              >
                <img src="img1.png" alt="" />
                <p>Lord Gaben</p>
              </div>
            </div>
          </div>

          <div className="firstright4">
            <p className="headbold">REPORTER</p>
            <p className="gray unassigned1 ans2">{reporter}</p>
            <div className="firstright31b">
              <div className="firstright311b">
                <p style={{ marginBottom: 0 }}>Search</p>
              </div>
              <div
                className="firstright311b opt1d"
                onClick={() => selectReporter('Pickle Rick')}
                style={{ cursor: 'pointer' }}
              >
                <img src="img3.png" alt="" />
                <p>Pickle Rick</p>
              </div>
              <div
                className="firstright311b opt2e"
                onClick={() => selectReporter('Baby Yoda')}
                style={{ cursor: 'pointer' }}
              >
                <img src="img2.png" alt="" />
                <p>Baby Yoda</p>
              </div>
              <div
                className="firstright311b opt3f"
                onClick={() => selectReporter('Lord Gaben')}
                style={{ cursor: 'pointer' }}
              >
                <img src="img1.png" alt="" />
                <p>Lord Gaben</p>
              </div>
            </div>
          </div>

          <div className="firstright5">
            <p className="headbold">PRIORITY</p>
            <p className="gray unassigned2 ans3">{priority}</p>
            <div className="firstright31c">
              <div className="firstright311c">
                <p style={{ marginBottom: 0 }}>Search</p>
              </div>
              <div
                className="firstright311c opt1g"
                onClick={() => selectPriority('Highest')}
                style={{ cursor: 'pointer' }}
              >
                <img src="Highest.png" alt="" />
                <p>Highest</p>
              </div>
              <div
                className="firstright311c opt2h"
                onClick={() => selectPriority('High')}
                style={{ cursor: 'pointer' }}
              >
                <img src="High.png" alt="" />
                <p>High</p>
              </div>
              <div
                className="firstright311c opt3i"
                onClick={() => selectPriority('Medium')}
                style={{ cursor: 'pointer' }}
              >
                <img src="Medium.png" alt="" />
                <p>Medium</p>
              </div>
              <div
                className="firstright311c opt4j"
                onClick={() => selectPriority('Low')}
                style={{ cursor: 'pointer' }}
              >
                <img src="Low.png" alt="" />
                <p>Low</p>
              </div>
              <div
                className="firstright311c opt5k"
                onClick={() => selectPriority('Lowest')}
                style={{ cursor: 'pointer' }}
              >
                <img src="Lowest.png" alt="" />
                <p>Lowest</p>
              </div>
            </div>
          </div>

          <div className="firstright6">
            <p className="headbold">ORIGINAL ESTIMATE(HOURS)</p>
            <input
              type="number"
              className="hours"
              value={originalEstimate}
              onChange={(e) => setOriginalEstimate(Number(e.target.value))}
              min={0}
            />
          </div>

          <div className="firstright7">
            <div className="firstright7a">
              <p className="headbold">TIME TRACKING</p>
            </div>
            <div className="firstright7b">
              <div className="firstright71">
                <img src="Time.png" alt="Time" />
              </div>
              <div className="firstright72">
                <div className="firstright72a">
                  <div
                    className="firstright721"
                    style={{
                      width: `${(loggedHours / originalEstimate) * 100}%`,
                      backgroundColor: '#0052cc',
                      height: '8px',
                      borderRadius: '4px',
                    }}
                  />
                </div>
                <div className="firstright722">
                  <p style={{ marginTop: 5 }}>{loggedHours}h logged</p>
                  <p style={{ marginTop: 5 }} className="esthours">
                    {originalEstimate}h estimated
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="firstright8">
            <p className="gray" style={{ marginBottom: 8, fontSize: 13 }}>
              Created at 4 months ago
            </p>
            <p className="gray" style={{ marginTop: 0, fontSize: 13 }}>
              Updated at 2 days ago
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskModal;
