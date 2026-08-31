# 🗼 UrbanPulse Tokyo — Developer Debugging Challenge

Welcome to the **UrbanPulse Tokyo** Developer Challenge! 

You have been tasked with auditing and repairing **UrbanPulse Tokyo**, a modern metropolitan city guide web application. At first glance, the website loads cleanly with an aesthetic editorial design, responsive layout, interactive Tokyo spots directory, trip budgeting calculator, and visitor itinerary planner.

However, beneath the surface, **10 real-world bugs** are breaking key functionality, user experience, and data persistence.

Your mission is to find, diagnose, and fix all 10 broken parts without breaking existing features.

---

## 🎯 Contest Rules & Guidelines

1. **No External Libraries Required**: The codebase is written in pure vanilla HTML5, CSS3 (Modern Custom Properties & Grid), and modern ES6+ JavaScript. Do not introduce massive external frameworks (React, Vue, jQuery) unless instructed by the contest organizer.
2. **Preserve the Design & Structure**: Maintain the layout, styling aesthetics, and visual structure. Your fixes should target logic flaws, event handling, CSS stacking / overflow issues, and type coercion.
3. **Clean Code**: Write clean, commented, and robust fixes. Avoid quick "hacky" workarounds that might break edge cases.
4. **Independent Investigation**: There are no artificial comments (e.g. `// FIX BUG HERE`) in the source code. You will need to interact with the UI, open your browser's Developer Tools (Console, Elements, Network, Application tabs), test edge cases, and inspect the code.

---

## 🚀 How to Run the Project

No build step, `npm install`, or bundler is needed! You can run the project in any of the following ways:

### Option 1: VS Code Live Server (Recommended)
1. Open the project folder in VS Code.
2. Right-click `index.html` and select **"Open with Live Server"**.

### Option 2: Python Static Server
Run the following command in your terminal:
```bash
# Python 3
python -m http.server 3000
```
Then navigate to `http://localhost:3000` in your browser.

### Option 3: Direct Browser File Opening
Double-click `index.html` to open it directly in Google Chrome, Firefox, Edge, or Safari.

---

## 📋 What to Test

The broken areas span across the entire user journey:
- 🔍 **Search & Category Filtering**: Searching for famous places, districts, or landmarks.
- 🗂️ **Pagination & Load More**: Browsing past the initial batch of places.
- 📍 **Personalized Itinerary Planner**: Saving places to your day plan and refreshing the page.
- 🖼️ **Place Quick-View Modal Dialog**: Clicking into details, interacting with dialog content, and viewing modals while scrolling.
- ⭐ **Visitor Rating System**: Adding visitor ratings to Tokyo destinations.
- 💴 **Tokyo Trip Budget Estimator**: Calculating estimated trip costs across different stays and transit passes.
- 📝 **Traveler Inquiry Form**: Submitting questions and validating input fields.
- 🌙 **Tokyo Day/Night Theme Switcher**: Toggling dark mode and persisting preferences across browser reloads.
- 📱 **Mobile Responsiveness & Stacking**: Inspecting card layouts and navigation indicators.

---

## 📦 Submission Deliverables

When you have solved the issues:
1. Commit your changes with descriptive commit messages explaining what you fixed.
2. Create a summary document (`SOLUTIONS.md` or Pull Request description) listing:
   - The symptom / broken behavior you discovered.
   - The root cause in the code.
   - The file and lines you modified.
3. Submit your repository link or Pull Request to the contest host.

Good luck, traveler! ⛩️🌸
