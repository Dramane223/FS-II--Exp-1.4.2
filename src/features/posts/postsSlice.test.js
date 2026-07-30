import postsReducer, {
  addPost,
  updatePost,
  movePost,
  removePost,
} from './postsSlice';

describe('postsSlice reducer', () => {
  const initialTestState = {
    items: [
      {
        id: '1',
        title: 'Test Post',
        date: '2026-07-14',
        time: '10:00',
        platform: 'Instagram',
      },
    ],
  };

  test('should add a new post', () => {
    const newPost = {
      id: '2',
      title: 'New Post',
      date: '2026-07-20',
      time: '15:00',
      platform: 'Twitter',
    };

    const nextState = postsReducer(initialTestState, addPost(newPost));

    expect(nextState.items).toHaveLength(2);
    expect(nextState.items[1]).toEqual(newPost);
  });

  test('should update an existing post', () => {
    const nextState = postsReducer(
      initialTestState,
      updatePost({
        id: '1',
        title: 'Updated Title',
        time: '11:00',
        platform: 'Facebook',
        date: '2026-07-14',
      })
    );

    expect(nextState.items[0].title).toBe('Updated Title');
    expect(nextState.items[0].time).toBe('11:00');
    expect(nextState.items[0].platform).toBe('Facebook');
  });

  test('should move a post to a new date', () => {
    const nextState = postsReducer(
      initialTestState,
      movePost({ id: '1', newDate: '2026-07-25' })
    );

    expect(nextState.items[0].date).toBe('2026-07-25');
  });

  test('should remove a post', () => {
    const nextState = postsReducer(initialTestState, removePost('1'));

    expect(nextState.items).toHaveLength(0);
  });

  test('should not modify state when updating a non-existent post', () => {
    const nextState = postsReducer(
      initialTestState,
      updatePost({
        id: 'non-existent-id',
        title: 'Should not appear',
        time: '00:00',
        platform: 'LinkedIn',
        date: '2026-01-01',
      })
    );

    expect(nextState.items).toEqual(initialTestState.items);
  });
});