
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  LayoutDashboard,
  ScanSearch,
  History,
  ChartNoAxesCombined,
  Info,
  BrainCircuit,
  Settings,
  UserRound,
  X,
  CornerDownLeft,
} from "lucide-react";

const commands = [
  {
    title: "Dashboard",
    description: "View your workspace overview",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Detect News",
    description: "Analyze a news headline or article",
    path: "/detect",
    icon: ScanSearch,
  },
  {
    title: "Prediction History",
    description: "View your previous predictions",
    path: "/history",
    icon: History,
  },
  {
    title: "Analytics",
    description: "Explore prediction statistics",
    path: "/analytics",
    icon: ChartNoAxesCombined,
  },
  {
    title: "About Platform",
    description: "Learn about News Suraksha",
    path: "/about",
    icon: Info,
  },
  {
    title: "Similar News Finder",
    description: "Explore related news",
    path: "/similar-news",
    icon: Search,
  },
  {
    title: "Explainable AI",
    description: "Understand model predictions",
    path: "/explainable-ai",
    icon: BrainCircuit,
  },
  {
    title: "Settings",
    description: "Manage workspace settings",
    path: "/settings",
    icon: Settings,
  },
  {
    title: "My Account",
    description: "View account information",
    path: "/account",
    icon: UserRound,
  },
];

function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const filteredCommands = commands.filter((command) => {
    const searchText =
      `${command.title} ${command.description}`.toLowerCase();

    return searchText.includes(query.trim().toLowerCase());
  });

  const openCommand = (path) => {
    navigate(path);
    setQuery("");
    onClose();
  };

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }

      if (event.key === "Enter" && filteredCommands.length > 0) {
        openCommand(filteredCommands[0].path);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, filteredCommands, onClose]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      return;
    }

    const timer = setTimeout(() => {
      document.getElementById("command-palette-input")?.focus();
    }, 50);

    return () => clearTimeout(timer);
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="command-palette-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="command-palette"
        role="dialog"
        aria-modal="true"
        aria-label="Workspace command palette"
      >
        <div className="command-palette-search">
          <Search size={21} />

          <input
            id="command-palette-input"
            type="text"
            placeholder="Search pages and actions..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search workspace commands"
          />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
          >
            <X size={19} />
          </button>
        </div>

        <div className="command-palette-results">
          <p className="command-palette-label">
            WORKSPACE NAVIGATION
          </p>

          {filteredCommands.length > 0 ? (
            filteredCommands.map((command) => {
              const Icon = command.icon;

              return (
                <button
                  type="button"
                  className="command-item"
                  key={command.path}
                  onClick={() => openCommand(command.path)}
                >
                  <span className="command-item-icon">
                    <Icon size={19} />
                  </span>

                  <span className="command-item-text">
                    <strong>{command.title}</strong>
                    <small>{command.description}</small>
                  </span>

                  <CornerDownLeft
                    size={15}
                    className="command-item-enter"
                  />
                </button>
              );
            })
          ) : (
            <div className="command-empty">
              <Search size={24} />
              <strong>No matching pages found</strong>
              <span>Try another search keyword.</span>
            </div>
          )}
        </div>

        <div className="command-palette-footer">
          <span>
            <kbd>↑</kbd> <kbd>↓</kbd> Navigate
          </span>
          <span>
            <kbd>Enter</kbd> Open
          </span>
          <span>
            <kbd>Esc</kbd> Close
          </span>
        </div>
      </div>
    </div>
  );
}

export default CommandPalette;
