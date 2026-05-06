# Task Board

A modern, responsive task management application built with React, Redux Toolkit, and Tailwind CSS.

## Features

- **Task Management**: Create, edit, delete, and organize tasks
- **Kanban Board**: Visual task board with columns for different statuses
- **Drag & Drop**: Move tasks between columns by dragging and dropping
- **Search & Filter**: Find tasks quickly with search and filtering options
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Works on desktop and mobile devices
- **Local Storage**: Tasks are saved locally in your browser

## Drag & Drop Functionality

The application includes full drag and drop support for moving tasks between different status columns:

### How to Use Drag & Drop:

1. **Grab a task**: Click and hold on any task card
2. **Drag to column**: Drag the task to the desired status column
3. **Drop**: Release the mouse button to move the task
4. **Visual feedback**: Columns highlight when you can drop tasks on them
5. **Toast notification**: Get confirmation when a task is moved

### Supported Drag Operations:

- Move tasks between any status columns (Backlog → In Progress → In Review → Done)
- Visual drag overlay shows the task being moved
- Smooth animations and transitions
- Keyboard accessibility support

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd task-board
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open [http://localhost:5174](http://localhost:5174) in your browser

### Build for Production

```bash
npm run build
```

## Tech Stack

- **React 18** - UI library
- **Redux Toolkit** - State management
- **Framer Motion** - Animations
- **@dnd-kit** - Drag and drop functionality
- **Tailwind CSS** - Styling
- **Vite** - Build tool
- **Local Storage** - Data persistence

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Column.jsx      # Kanban column component
│   ├── TaskCard.jsx    # Individual task card
│   ├── TaskForm.jsx    # Task creation/editing form
│   ├── SearchBar.jsx   # Search functionality
│   └── Filters.jsx     # Task filtering
├── features/           # Redux slices and logic
│   └── tasks/
│       ├── taskSlice.js
│       └── selectors.js
├── pages/              # Page components
│   └── Board.jsx       # Main task board
├── utils/              # Utility functions
│   └── storage.js      # Local storage helpers
└── app/                # Redux store setup
    └── store.js
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
