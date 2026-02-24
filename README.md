
# Remote Internship Management & Evaluation System

A modern, responsive frontend platform built with React.js for managing and evaluating remote internships.

## Features

### For Employers (Admin)
- **Dashboard**: High-level analytics with charts showing application trends and task completion.
- **Post Internship**: Intuitive form to create and publish new internship opportunities.
- **Applicants**: Table view to manage and review student applications.
- **Task Management**: Assign tasks to interns and track their progress in real-time.
- **Reports**: Detailed analytics with bar, pie, and line charts using Recharts.

### For Students (Intern)
- **Dashboard**: Overview of assigned tasks, progress, and supervisor feedback.
- **Browse Internships**: Search and apply for remote internship listings.
- **My Tasks**: View detailed task requirements and update completion status.
- **Feedback**: View evaluation scores and written feedback from employers.

## Tech Stack
- **React.js**: Frontend framework.
- **React Router DOM**: Client-side routing.
- **Tailwind CSS**: Utility-first styling.
- **Context API**: Role-based authentication and state management.
- **Recharts**: Data visualization.
- **Lucide React**: Icon library.
- **Motion**: Smooth animations.

## Getting Started
1. Run `npm install` to install dependencies.
2. Run `npm run dev` to start the development server.
3. Login as **Student** or **Employer** to explore the different portals.

## Folder Structure
- `src/components`: Reusable UI components (Sidebar, Navbar, Cards, etc.)
- `src/pages`: Role-specific pages for Admin and Student.
- `src/context`: Authentication and global state.
- `src/data`: Mock JSON data for demonstration.
- `src/lib`: Utility functions.
