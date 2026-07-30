import React from 'react';

function PostEvent({ post, onClick }) {
  const handleDragStart = (e) => {
    e.dataTransfer.setData('text/plain', post.id);
    e.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className="post-event"
      draggable
      onDragStart={handleDragStart}
      onClick={onClick}
    >
      <span className="post-event__time">{post.time}</span>
      <span className="post-event__title">{post.title}</span>
    </div>
  );
}

export default React.memo(PostEvent);