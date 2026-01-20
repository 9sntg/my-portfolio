# My Portfolio

A personal portfolio website and blog built with [React 19](https://react.dev/) and [Vite](https://vitejs.dev/), hosted on [Cloudflare Pages](https://pages.cloudflare.com/).

## Tech Stack

- **Core:** React 19, Vite 6
- **Routing:** React Router v7
- **Styling:** CSS Modules / Standard CSS
- **Utilities:** React Icons, React Draggable, dnd-kit
- **Linting:** ESLint (Flat Config)

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── ProjectCard.jsx
│   ├── BlogPostCard.jsx
│   └── ExperienceItem.jsx
├── pages/            # Application routes
│   ├── Home (App.jsx)
│   ├── About.jsx
│   ├── Projects.jsx
│   ├── Experience.jsx
│   ├── Contact.jsx
│   ├── Blog.jsx
│   └── PostDetail.jsx
├── data/             # Static data files
├── App.jsx           # Main layout and routing setup
└── main.jsx          # Entry point
```

## Getting Started

1.  **Install dependencies:**
    ```bash
    npm install
    ```

2.  **Start the development server:**
    ```bash
    npm run dev
    ```

3.  **Build for production:**
    ```bash
    npm run build
    ```

4.  **Preview locally:**
    ```bash
    npm run preview
    ```
