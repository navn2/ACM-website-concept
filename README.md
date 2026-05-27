# 🌐 Website Project

A premium, interactive web portal built with React, Vite, TailwindCSS v4, Three.js, and custom animations. This project is configured for seamless team collaboration (coworking).

---

## 🛠️ Technology Stack

- **Framework**: [React](https://react.dev/) + [Vite](https://vite.dev/) (Fast HMR & build optimization)
- **Styling**: [TailwindCSS v4](https://tailwindcss.com/)
- **Animations**: [GSAP](https://gsap.com/) + [Framer Motion](https://www.framer.com/motion/)
- **3D Graphics**: [Three.js](https://threejs.org/) + [React Three Fiber](https://r3f.docs.pmnd.rs/) + [Drei](https://github.com/pmndrs/drei)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 🚀 Getting Started (Onboarding Guide)

Follow these steps to set up the project locally and begin contributing:

### 1. Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v18+ recommended).

### 2. Clone the Repository
```bash
git clone <repository-url>
cd website
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Start the Development Server
```bash
npm run dev
```
The application will run locally at [http://localhost:5173/](http://localhost:5173/).

---

## 👥 Team Collaboration (Coworking) Workflow

To maintain a clean codebase, prevent merge conflicts, and collaborate smoothly, all team members should follow this workflow:

```mermaid
graph TD
    A[main branch] -->|1. git pull| B(Local main branch)
    B -->|2. git checkout -b feature/xyz| C(Feature Branch)
    C -->|3. Local Commit & Test| D(Push Feature Branch)
    D -->|4. Open Pull Request| E{Code Review}
    E -->|Approved| F[Merge into main]
    E -->|Changes Requested| C
```

### 1. Never Commit Directly to `main`
The `main` branch represents our stable production-ready code. Always work in a feature branch.

### 2. Standard Branch Naming Convention
Create descriptive branch names prefixing your feature or fix:
- Features: `feature/header-animation`, `feature/contact-form`
- Bug Fixes: `fix/navbar-mobile-lag`, `fix/broken-footer-links`
- Chore/Cleanup: `chore/dependency-upgrade`

### 3. Start Each Work Session by Pulling
Before creating a branch or resuming work, pull the latest changes from `main` to prevent drift:
```bash
# Switch to main and get latest changes
git checkout main
git pull origin main

# Create your new feature branch
git checkout -b feature/your-feature-name
```

### 4. Keeping Your Branch Up to Date
If other team members have merged changes into `main` while you were working on your feature branch, merge `main` into your feature branch periodically to resolve conflicts early:
```bash
# Ensure your main is up to date
git checkout main
git pull origin main

# Go back to your feature branch and merge main
git checkout feature/your-feature-name
git merge main
```

### 5. Committing Guidelines
- Write clear, imperative-style commit messages:
  - `feat: add custom shader background particle system`
  - `fix: correct alignment issue on mobile navbar`
  - `chore: update dependencies in package.json`
- Test your changes locally (`npm run dev` and `npm run build`) before making a commit to ensure the build succeeds.

### 6. Create a Pull Request (PR)
1. Push your branch to GitHub:
   ```bash
   git push origin feature/your-feature-name
   ```
2. Navigate to the repository on GitHub and open a **Pull Request**.
3. Select a team member as a reviewer.
4. Once approved, merge the Pull Request.

---

## 📁 Project Structure

```text
website/
├── public/              # Static assets
└── src/
    ├── assets/          # Project specific media & svgs
    ├── components/      # React components
    │   ├── About.jsx
    │   ├── Backbones.jsx
    │   ├── Contact.jsx
    │   ├── Events.jsx
    │   ├── Footer.jsx
    │   ├── GridBackground.jsx
    │   ├── Hero.jsx
    │   ├── HeroCanvas.jsx
    │   ├── Marquee.jsx
    │   ├── Navbar.jsx
    │   ├── Projects.jsx
    │   ├── ShaderBackground.jsx
    │   └── Team.jsx
    ├── App.css
    ├── App.jsx          # Main application component
    ├── index.css        # Global CSS stylesheet (Tailwind configuration)
    └── main.jsx         # React application entry point
```

---

## 🎨 Design System & Code Style
- **Tailwind v4**: Use utility classes for layouts and responsive structures.
- **Micro-animations**: Use Framer Motion for UI micro-interactions, GSAP for custom scroll/timeline animations, and Three.js for interactive Canvas shaders.
- **Component Guidelines**: Keep components modular, self-contained, and reusable. Put common structural styles inside `index.css` or Tailwind custom utilities when necessary.
