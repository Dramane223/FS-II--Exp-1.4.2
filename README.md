# DRAMANE TRAORE
# 24BCY70270
# Calendar Performance Optimization & Testing

A React application demonstrating rendering performance optimization and automated testing strategies applied to an interactive post scheduling calendar.

## Features
- Memoized components using `React.memo` (`DayCell`, `PostEvent`)
- Stable function references using `useCallback` for all event handlers
- Cached expensive computations using `useMemo` (calendar grid generation, post grouping by date)
- Stable default reference to prevent unnecessary re-renders on empty arrays
- Unit tests for Redux logic (add, update, move, delete posts)
- Component tests for rendering and user interactions (click, create, edit, delete)

## Optimization Techniques
```text
React.memo
- Skips re-rendering a component if its props haven't changed

useCallback
- Keeps function references stable across renders
- Prevents React.memo from being invalidated by new function props

useMemo
- Caches the generated calendar grid
- Caches posts grouped by date

Stable empty reference
- Avoids creating a new array on every render for days with no posts
```

## Technologies
- React
- Redux Toolkit
- date-fns
- Jest
- React Testing Library

## Run the Project
```bash
npm install
npm start
```

## Run the Tests
```bash
npm test
```

## Note
This project is an educational demonstration of frontend performance optimization and testing practices. Rendering behavior was observed using browser DevTools before and after applying memoization techniques. Testing was performed at both the state logic level (Redux reducers) and the component interaction level (React Testing Library).