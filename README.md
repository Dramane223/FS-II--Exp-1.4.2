# DRAMANE TRAORE
# 24BCY70270
# Interactive Post Scheduling Calendar

A React application that demonstrates an interactive calendar interface for scheduling and managing social media posts, with drag-and-drop rescheduling.

## Features
- Monthly calendar view with previous/next navigation
- Posts mapped dynamically to their scheduled dates
- Click on an empty date to create a new post
- Click on an existing post to view, edit, or delete it
- Drag-and-drop to reschedule posts between dates
- Hover shadow effect on calendar cells for visual feedback
- Centralized state management with Redux Toolkit

## Demo Actions
```text
Create
- Click any empty day cell
- Fill in title, time, and platform

Edit
- Click an existing post
- Update fields and save changes

Delete
- Click an existing post
- Use the delete button in the modal

Reschedule
- Drag a post onto a different day cell
```

## Technologies
- React
- Redux Toolkit
- date-fns
- HTML5 Drag-and-Drop API
- JavaScript
- CSS

## Run the Project
```bash
npm install
npm start
```

## Note
This project is an educational frontend-only demonstration of an interactive scheduling calendar. Post data is managed entirely on the client side via Redux. In a production environment, scheduled posts would be persisted through a backend API and synced with a database.