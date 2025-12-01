# React UserList App

A React application that fetches and displays a list of users from an API.  
Includes unit tests with **Jest**, **React Testing Library**, and **MSW (Mock Service Worker)** for realistic API mocking.

---

## 🚀 Features
- Fetches user data from a public API (`jsonplaceholder.typicode.com/users`)
- Handles **loading** and **error** states gracefully
- Unit tests for:
  - ✅ Successful API call and data rendering
  - ✅ Failed API call and error handling
  - ✅ Loading state while API call is in progress
- Uses **MSW** for API mocking in both tests and development mode

---

## 🛠 Tech Stack
- **React 19 + Vite** (frontend framework & bundler)
- **Jest** (test runner)
- **React Testing Library** (component testing)
- **MSW** (mocking API calls)
- **ESLint** (linting)

---

## 📂 Project Structure
react-userlist-app/ ├── src/ │   ├── components/ │   │   ├── UserList.jsx │   │   └── UserList.test.jsx │   ├── mocks/ │   │   ├── handlers.js │   │   ├── server.js │   │   └── browser.js │   ├── App.jsx │   ├── main.jsx │   └── setupTests.cjs ├── package.json ├── jest.config.js ├── babel.config.js └── README.md

---

## ⚙️ Setup & Installation

Clone the repository:
```bash
git clone https://github.com/YourUsername/react-userlist-app.git
cd react-userlist-app


Install dependencies:
npm install


Run the app locally:
npm run dev



🧪 Running Tests
npm test


Tests cover:
- Rendering users after a successful API call
- Error message on failed API call
- Loading state while fetching

🔮 Future Improvements
- Add dynamic API URL support via props
- Display more user details (address, company, etc.)
- Deploy demo on GitHub Pages or Vercel
- Add CI/CD pipeline for automated testing

👨‍💻 Author
Akash Chandra
B.Tech Computer Science student at KIIT University
Focused on web development, deployment, and portfolio projects

