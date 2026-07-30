import React, { useState, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import DayCell from './DayCell';
import PostModal from './PostModal';
import { movePost } from '../../features/posts/postsSlice';
import {
  generateCalendarDays,
  formatDateKey,
  isSameMonth,
  format,
} from './dateUtils';
import './Calendar.css';

const WEEKDAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [modalState, setModalState] = useState(null);

  const dispatch = useDispatch();
  const posts = useSelector((state) => state.posts.items);

  const days = useMemo(() => generateCalendarDays(currentDate), [currentDate]);

  const postsByDate = useMemo(() => {
    const map = {};
    posts.forEach((post) => {
      if (!map[post.date]) map[post.date] = [];
      map[post.date].push(post);
    });
    return map;
  }, [posts]);

  const goToPreviousMonth = () => {
    setCurrentDate(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1)
    );
  };

  const goToNextMonth = () => {
    setCurrentDate(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1)
    );
  };

  const handleDayClick = (date) => {
    setModalState({
      mode: 'create',
      date: formatDateKey(date),
      existingPost: null,
    });
  };

  const handlePostClick = (post) => {
    setModalState({
      mode: 'edit',
      date: post.date,
      existingPost: post,
    });
  };

  const handlePostDrop = (postId, newDate) => {
    dispatch(movePost({ id: postId, newDate: formatDateKey(newDate) }));
  };

  const closeModal = () => setModalState(null);

  return (
    <div className="calendar">
      <div className="calendar__header">
        <button onClick={goToPreviousMonth}>&lt; Prev</button>
        <h2>{format(currentDate, 'MMMM yyyy')}</h2>
        <button onClick={goToNextMonth}>Next &gt;</button>
      </div>

      <div className="calendar__weekdays">
        {WEEKDAY_LABELS.map((label) => (
          <div key={label} className="calendar__weekday">
            {label}
          </div>
        ))}
      </div>

      <div className="calendar__grid">
        {days.map((day) => {
          const dateKey = formatDateKey(day);
          return (
            <DayCell
              key={dateKey}
              date={day}
              isCurrentMonth={isSameMonth(day, currentDate)}
              posts={postsByDate[dateKey] || []}
              onDayClick={handleDayClick}
              onPostClick={handlePostClick}
              onPostDrop={handlePostDrop}
            />
          );
        })}
      </div>

      {modalState && (
        <PostModal
          mode={modalState.mode}
          date={modalState.date}
          existingPost={modalState.existingPost}
          onClose={closeModal}
        />
      )}
    </div>
  );
}

export default Calendar;