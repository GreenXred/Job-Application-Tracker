# Job Application Tracker

A small but complete React application for tracking job applications during a job search process.

The app allows users to add, edit, delete, filter, search and sort job applications. Data is persisted in `localStorage`, so applications remain available after page reload.

## Features

* Add new job applications
* Edit existing applications
* Delete applications
* Clear rejected applications
* Filter applications by status
* Search by company or position
* Sort by newest, oldest or company name
* View application statistics
* Persist data in localStorage
* Responsive UI with Tailwind CSS

## Tech Stack

* React
* TypeScript
* Tailwind CSS
* Vite
* localStorage

## Project Structure

```txt
src/
  components/
    ApplicationCard.tsx
    ApplicationForm.tsx
    ApplicationStats.tsx
    SearchInput.tsx
    SortSelect.tsx
    StatusFilter.tsx

  constants/
    statuses.ts

  data/
    initialApplications.ts

  types/
    application.ts

  App.tsx
  main.tsx
  index.css
```

## What I Practiced

This project was built to practice core React and TypeScript concepts:

* Component composition
* Props and callback props
* Controlled forms
* Form validation
* State management with `useState`
* Side effects with `useEffect`
* Derived state
* Array methods: `map`, `filter`, `some`, `sort`
* TypeScript union types
* Typed component props
* Reusable constants
* Basic UI architecture

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build the project:

```bash
npm run build
```

## Future Improvements

* Add dark mode
* Add status change history
* Add confirmation modal before deleting
* Add drag-and-drop status columns
* Add import/export JSON
* Add backend and authentication
* Add tests with React Testing Library

## Screenshots

![Job Application Tracker screenshot](public/screenshots/first.png)
![Job Application Tracker screenshot](public/screenshots/second.png)

## Live Demo

[View live project](https://job-application-tracker-theta-seven.vercel.app)

