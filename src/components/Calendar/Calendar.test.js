import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import postsReducer from '../../features/posts/postsSlice';
import Calendar from './Calendar';

// Helper to create a fresh Redux store for each test, so tests don't
// leak state into one another
function renderWithStore(initialItems = []) {
  const store = configureStore({
    reducer: { posts: postsReducer },
    preloadedState: { posts: { items: initialItems } },
  });

  return {
    ...render(
      <Provider store={store}>
        <Calendar />
      </Provider>
    ),
    store,
  };
}

describe('Calendar component', () => {
  test('renders the current month and weekday labels', () => {
    renderWithStore();

    expect(screen.getByText('Sun')).toBeInTheDocument();
    expect(screen.getByText('Sat')).toBeInTheDocument();
    // Header shows a month + year, e.g. "July 2026"
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
  });

  test('renders an existing post on its correct date', () => {
    renderWithStore([
      {
        id: '1',
        title: 'Existing Post',
        date: '2026-07-14',
        time: '10:00',
        platform: 'Instagram',
      },
    ]);

    expect(screen.getByText('Existing Post')).toBeInTheDocument();
    expect(screen.getByText('10:00')).toBeInTheDocument();
  });

  test('opens create modal when clicking an empty day cell', () => {
    renderWithStore();

    // "1" is a day number that exists in every month
    const dayCells = screen.getAllByText('1');
    fireEvent.click(dayCells[0]);

    expect(screen.getByText('New Post')).toBeInTheDocument();
  });

  test('creates a new post through the modal form', () => {
    renderWithStore();

    const dayCells = screen.getAllByText('1');
    fireEvent.click(dayCells[0]);

    const titleInput = screen.getByPlaceholderText('Post title');
    fireEvent.change(titleInput, { target: { value: 'My New Post' } });

    const submitButton = screen.getByText('Add Post');
    fireEvent.click(submitButton);

    expect(screen.getByText('My New Post')).toBeInTheDocument();
  });

  test('opens edit modal when clicking an existing post', () => {
    renderWithStore([
      {
        id: '1',
        title: 'Editable Post',
        date: '2026-07-14',
        time: '10:00',
        platform: 'Instagram',
      },
    ]);

    fireEvent.click(screen.getByText('Editable Post'));

    expect(screen.getByText('Edit Post')).toBeInTheDocument();
    expect(screen.getByText('Delete')).toBeInTheDocument();
  });

  test('deletes a post from the edit modal', () => {
    renderWithStore([
      {
        id: '1',
        title: 'Post To Delete',
        date: '2026-07-14',
        time: '10:00',
        platform: 'Instagram',
      },
    ]);

    fireEvent.click(screen.getByText('Post To Delete'));
    fireEvent.click(screen.getByText('Delete'));

    expect(screen.queryByText('Post To Delete')).not.toBeInTheDocument();
  });
});