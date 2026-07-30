import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addPost, updatePost, removePost } from '../../features/posts/postsSlice';
import { nanoid } from '@reduxjs/toolkit';

// mode: 'create' or 'edit'
// existingPost: post object when editing, null when creating
function PostModal({ mode, date, existingPost, onClose }) {
  const dispatch = useDispatch();

  const [title, setTitle] = useState(existingPost ? existingPost.title : '');
  const [time, setTime] = useState(existingPost ? existingPost.time : '09:00');
  const [platform, setPlatform] = useState(
    existingPost ? existingPost.platform : 'Instagram'
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      alert('Title is required');
      return;
    }

    if (mode === 'create') {
      dispatch(
        addPost({
          id: nanoid(),
          title,
          time,
          platform,
          date,
        })
      );
    } else {
      dispatch(
        updatePost({
          id: existingPost.id,
          title,
          time,
          platform,
          date: existingPost.date, // date change is handled via drag-and-drop, not the form
        })
      );
    }

    onClose();
  };

  const handleDelete = () => {
    if (existingPost) {
      dispatch(removePost(existingPost.id));
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h3>{mode === 'create' ? 'New Post' : 'Edit Post'}</h3>
        <p className="modal-date">{date}</p>

        <form onSubmit={handleSubmit}>
          <label>
            Title
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Post title"
            />
          </label>

          <label>
            Time
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
          </label>

          <label>
            Platform
            <select
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
            >
              <option value="Instagram">Instagram</option>
              <option value="Twitter">Twitter</option>
              <option value="Facebook">Facebook</option>
              <option value="LinkedIn">LinkedIn</option>
            </select>
          </label>

          <div className="modal-actions">
            <button type="submit" className="btn-primary">
              {mode === 'create' ? 'Add Post' : 'Save Changes'}
            </button>

            {mode === 'edit' && (
              <button
                type="button"
                className="btn-danger"
                onClick={handleDelete}
              >
                Delete
              </button>
            )}

            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PostModal;