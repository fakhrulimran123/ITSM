import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";
import {
  Menu,
  X,
  Home,
  Info,
  Mail,
  LayoutDashboard,
  Settings,
  Moon,
  Sun,
  ChevronLeft,
  ChevronRight,
  HardDrive,
} from "lucide-react";

interface SidebarProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  onCollapseChange?: (isCollapsed: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isDarkMode, toggleTheme, onCollapseChange }) => {
  const [isMobileOpen, setIsMobileOpen] = useState(true);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleMobileSidebar = () => setIsMobileOpen(!isMobileOpen);
  const toggleCollapseSidebar = () => {
    const newState = !isCollapsed;
    setIsCollapsed(newState);
    onCollapseChange?.(newState);
  };

  return (
    <div className="sidebar-container">
      {/* ✅ Hamburger for mobile */}
      <button className="hamburger" onClick={toggleMobileSidebar}>
        {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* ✅ Sidebar */}
      <aside className={`sidebar ${isMobileOpen ? "open" : "closed"} ${isCollapsed ? "collapsed" : ""}`}>
        <div className="sidebar-header">
          {!isCollapsed && <h2 className="logo">IT System</h2>}
          <button className="collapse-btn" onClick={toggleCollapseSidebar} title={isCollapsed ? "Expand" : "Collapse"}>
            {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          </button>
        </div>

        <nav className="nav">
          <NavLink
            to="/assets"
            className={({ isActive }) => (isActive ? "link active" : "link")}
            title="Assets"
          >
            <HardDrive size={18} />
            {!isCollapsed && <span>Assets</span>}
          </NavLink>

          <NavLink
            to="/dashboard"
            className={({ isActive }) => (isActive ? "link active" : "link")}
            title="Dashboard"
          >
            <LayoutDashboard size={18} />
            {!isCollapsed && <span>Dashboard</span>}
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? "link active" : "link")}
            title="About"
          >
            <Info size={18} />
            {!isCollapsed && <span>About</span>}
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) => (isActive ? "link active" : "link")}
            title="Contact"
          >
            <Mail size={18} />
            {!isCollapsed && <span>Contact</span>}
          </NavLink>

          <NavLink
            to="/settings"
            className={({ isActive }) => (isActive ? "link active" : "link")}
            title="Settings"
          >
            <Settings size={18} />
            {!isCollapsed && <span>Settings</span>}
          </NavLink>
        </nav>

        {/* Theme Toggle Button */}
        <div className="theme-toggle">
          <div className="toggle-icons">
            {isDarkMode ? <Moon size={16} /> : <Sun size={16} />}
          </div>
          {!isCollapsed && (
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={!isDarkMode}
                onChange={toggleTheme}
                aria-label="Toggle light/dark mode"
              />
              <span className="slider"></span>
            </label>
          )}
        </div>
      </aside>
    </div>
  );
};

export default Sidebar;