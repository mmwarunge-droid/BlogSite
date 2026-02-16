## Tech BlogSite – React SPA

A modern static personal tech blog built with React.
This project demonstrates component-based architecture, reusable UI patterns, and dynamic rendering using props and JavaScript methods.

## Overview

Tech BlogSite is a simple Single Page Application (SPA) that displays tech-focused blog articles using reusable components. Blog content is stored externally and rendered dynamically.

## Features

Component-based architecture

Blog data imported from an external file

Dynamic rendering using .map()

Props for clean data flow

Client-side routing (React Router)

Custom CSS styling

Expandable "Read More" functionality

Tech Stack

React

JavaScript (ES6+)

JSX

React Router DOM

CSS

## Project Structure

src/
├── components/
│ ├── Header.jsx
│ ├── ArticleList.jsx
│ ├── Article.jsx
│ └── Footer.jsx
│
├── data/
│ └── articles.js
│
├── pages/
│ └── About.jsx
│
├── style/
│ └── Article.css
│
└── App.jsx

## Installation & Setup

1️⃣ Clone the repository
git clone https://github.com/mmwarunge-droid/BlogSite.git

2️⃣ Navigate into the project
cd BlogSite

3️⃣ Install dependencies
npm install

4️⃣ Start the development server
npm run dev

(Or npm start if using Create React App)

## Deployment

To create a production build:

npm run build

## Future Improvements

Add backend CMS integration

Add search and filtering

Add pagination

Add authentication for admin posting

Deploy to Vercel / Netlify

Author

Mark Warunge
Tech & Fintech Enthusiast

GitHub: https://github.com/mmwarunge-droid
