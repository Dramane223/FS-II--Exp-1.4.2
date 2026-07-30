import React, { useState } from 'react';
import { format } from 'date-fns';
import PostEvent from './PostEvent';

function DayCell({ date, isCurrentMonth, posts, onDayClick, onPostClick, onPostDrop }) {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault(); // required to allow dropping
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const postId = e.dataTransfer.getData('text/plain');
    if (postId) {
      onPostDrop(postId, date);
    }
  };

  return (
    <div
      className={`day-cell ${isCurrentMonth ? '' : 'day-cell--outside'} ${
        isDragOver ? 'day-cell--drag-over' : ''
      }`}
      onClick={() => onDayClick(date)}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="day-cell__number">{format(date, 'd')}</div>

      <div className="day-cell__events">
        {posts.map((post) => (
          <PostEvent
            key={post.id}
            post={post}
            onClick={(e) => {
              e.stopPropagation();
              onPostClick(post);
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default DayCell;