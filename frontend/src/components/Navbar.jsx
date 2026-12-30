
import { useCallback, useEffect, useState } from "react";
import {
  Search,
  Bell,
  Command,
  Sun,
  Moon,
} from "lucide-react";

import { useTheme } from "../context/ThemeContext";
import CommandPalette from "./CommandPalette";

function Navbar() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const closePalette = useCallback(() => {
    setPaletteOpen(false);
  }, []);

  useEffect(() => {
    const handleShortcut = (event) => {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        setPaletteOpen(true);
      }
    };

    document.addEventListener("keydown", handleShortcut);

    return () => {
      document.removeEventListener("keydown", handleShortcut);
    };
  }, []);

  return (
    <>
      <header className="topbar">
        <div className="topbar-left">
          <div className="breadcrumb">
            <span>Workspace</span>
            <span className="breadcrumb-divider">/</span>
            <strong>News Intelligence</strong>
          </div>
        </div>

        <div className="topbar-right">
          <button
            type="button"
            className="topbar-search"
            onClick={() => setPaletteOpen(true)}
            aria-label="Open workspace search"
            title="Search workspace (Ctrl + K)"
          >
            <Search size={17} />

            <span className="topbar-search-placeholder">
              Search workspace...
            </span>

            <span className="search-shortcut">
              <Command size={12} /> K
            </span>
          </button>

          <button
            type="button"
            className="theme-toggle-button"
            onClick={toggleTheme}
            aria-label={
              theme === "light"
                ? "Switch to dark theme"
                : "Switch to light theme"
            }
            title={
              theme === "light"
                ? "Switch to dark theme"
                : "Switch to light theme"
            }
          >
            {theme === "light" ? (
              <Moon size={19} />
            ) : (
              <Sun size={19} />
            )}
          </button>

          <button
            type="button"
            className="notification-button"
            aria-label="Notifications"
            title="Notifications"
          >
            <Bell size={19} />
            <span className="notification-dot"></span>
          </button>

          <div className="system-status">
            <span className="status-dot"></span>
            <span>System Online</span>
          </div>
        </div>
      </header>

      <CommandPalette
        open={paletteOpen}
        onClose={closePalette}
      />
    </>
  );
}

export default Navbar;
