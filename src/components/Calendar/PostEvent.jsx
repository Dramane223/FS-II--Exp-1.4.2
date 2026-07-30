import React from 'react';

function PostEvent({ post, onClick }) {
  const handleDragStart = (e) => {
    // Store the post id so the drop target knows which post is being moved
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

export default PostEvent;