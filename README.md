# Cemanes_IndustryElective_Lab10_DeclarativeRouting
single-page Student Learning Portal with public course browsing, dynamic course details, URL-based filtering, login  simulation, and a nested dashboard

## Setup & Running
1. Clone the repo and enter the directory.
```bash
    git clone https://github.com/kfc-emanes/Cemanes_IndustryElective_Lab10_DeclarativeRouting
    cd student-learning-portal
```
As usual, alternatively, just extract the zip folder and go straight to step 2.

2. Install Dependencies and then start the dev server.
```bash
    npm install
    npm run dev
```

3. Go to http://localhost:5173/, or ctrl+left click, as usual

## Reflection Questions

## Reflection Questions

1. When should you use `Link`, `NavLink`, or `useNavigate`?

    `Link` is for standard links like the course cards, `NavLink` is for menus that need active styling, and `useNavigate` is for redirecting via code (e.g., after submitting the login form).

2. What is the difference between `useParams` and `useSearchParams`?

   `useParams` grabs the required path variables like `:courseId`, while `useSearchParams` reads and updates the optional `?key=value` strings used for filtering or searching.

3. What does `Outlet` do, and what happens when it is omitted?

   `Outlet` marks where the child routes render inside a parent layout (`MainLayout` or `DashboardLayout`). Without it, the outer layout shows up, but none of the nested child pages appear.

4. How does `useLocation` support return navigation?

   `ProtectedRoute` uses `useLocation()` to save the page the user tried to visit (`pathname`, `search`, and `hash`) in `state.from`, letting `Login` send them right back after signing in.

5. Why is a client-side route guard not real authorization?

   All React code runs in the browser and can be edited or bypassed in DevTools, so the real security here requires checking the auth tokens on the backend server.

6. What does `replace: true` do to browser history?

   It overwrites `/login` in the browser history instead of adding a new entry, so hitting the Back button after logging in returns to the page before the redirect instead of bouncing back to login.

7. Why is `useEffect` suitable for `document.title` but unnecessary for normal filtering?

   Changing `document.title` updates the browser tab outside React's DOM (a side effect), whereas filtering courses is just plain array math calculated directly from the URL state.

8. Which legacy-note claims were false, and how did you validate them?

   Older notes claimed that you needed `react-router-dom`, `<Switch>`, `component={...}`, or `exact` on `NavLink`. To validate this, checking the installed `react-router` package confirms everything imports directly from `react-router` and uses `<Routes>`, `element`, and `end` instead.