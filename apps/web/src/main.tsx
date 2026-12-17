import Profile from "./pages/Profile";
import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Shell from "./components/WorkspaceShell";
import Landing from "./pages/Landing";
import Auth from "./pages/Auth";
import Home from "./pages/Home";
import Lesson from "./Lesson";
import { ProjectForm, Project, Learn, Setup, Preferences } from "./workspace";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/700.css";
import "./styles.css";
import "./refinements.css";
import "./workspace-updates.css";
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/register" element={<Auth />} />
        <Route path="/lesson/:topic" element={<Lesson />} />
        <Route path="/lesson/:projectId/:topic" element={<Lesson />} />
        <Route path="/app" element={<Shell />}>
          <Route index element={<Home />} />
          <Route path="new" element={<ProjectForm />} />
          <Route path="setup" element={<Setup />} />
          <Route path="learn" element={<Learn />} />
          <Route path="settings" element={<Preferences />} />
          <Route path="profile" element={<Profile />} />
          <Route path="projects/:id/edit" element={<ProjectForm />} />
          <Route path="projects/:id/:tab" element={<Project />} />
        </Route>
        <Route
          path="*"
          element={
            <div className="page">
              <h1>Page not found</h1>
              <Link to="/">Return to Tinker</Link>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
