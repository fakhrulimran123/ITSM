import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import AssetList from "./components/AssetList";
import "./App.css";

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved ? saved === "dark" : true;
  });

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.style.colorScheme = "dark";
      document.body.style.backgroundColor = "#31363F";
      document.body.style.color = "#EEEEEE";
    } else {
      root.style.colorScheme = "light";
      document.body.style.backgroundColor = "#ffffff";
      document.body.style.color = "#1f2937";
    }
    localStorage.setItem("theme", isDarkMode ? "dark" : "light");
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <Router>
      <div className={`app-container ${isDarkMode ? "dark-mode" : "light-mode"} ${isSidebarCollapsed ? "sidebar-collapsed" : ""}`}>
        <Sidebar 
          isDarkMode={isDarkMode} 
          toggleTheme={toggleTheme}
          onCollapseChange={setIsSidebarCollapsed}
        />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<AssetList isDarkMode={isDarkMode} />} />
            <Route path="/assets" element={<AssetList isDarkMode={isDarkMode} />} />
            <Route path="/dashboard" element={<h2>Dashboard Page</h2>} />
            <Route path="/about" element={<h2>About Page</h2>} />
            <Route path="/contact" element={<h2>Contact Page</h2>} />
            <Route path="/settings" element={<h2>Settings Page</h2>} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
