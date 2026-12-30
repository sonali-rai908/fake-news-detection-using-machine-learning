
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  Info,
  ScanSearch,
  History,
  ChartNoAxesCombined,
  UserRound,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Settings,
  GitCompareArrows,
  BrainCircuit,
  LogOut,
  LoaderCircle,
} from "lucide-react";

import { supabase } from "../lib/supabase";

function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  const navigate = useNavigate();

  const menuItems = [
    {
      group: "OVERVIEW",
      items: [
        {
          name: "Dashboard",
          path: "/dashboard",
          icon: LayoutDashboard,
        },
        {
          name: "About Platform",
          path: "/about",
          icon: Info,
        },
      ],
    },
    {
      group: "INTELLIGENCE",
      items: [
        {
          name: "News Scanner",
          path: "/detect",
          icon: ScanSearch,
        },
        {
          name: "Prediction History",
          path: "/history",
          icon: History,
        },
        {
          name: "Analytics",
          path: "/analytics",
          icon: ChartNoAxesCombined,
        },
        {
          name: "Similar News Finder",
          path: "/similar-news",
          icon: GitCompareArrows,
        },
        {
          name: "Explainable AI",
          path: "/explainable-ai",
          icon: BrainCircuit,
        },
      ],
    },
  ];

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);
    setLogoutError("");

    try {
      const { error } = await supabase.auth.signOut();

      if (error) {
        throw error;
      }

      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      localStorage.removeItem("user");

      navigate("/", { replace: true });

    } catch (error) {
      console.error("Logout error:", error);

      setLogoutError(
        error?.message || "Unable to log out. Please try again."
      );

    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <aside
      className={`sidebar ${collapsed ? "sidebar-collapsed" : ""}`}
    >

      {/* Brand */}
      <div className="sidebar-brand">

        <div className="brand-logo">
          <ShieldCheck size={25} />
        </div>

        {!collapsed && (
          <div className="brand-details">
            <h2>News Suraksha</h2>
            <span>AI NEWS INTELLIGENCE</span>
          </div>
        )}

      </div>

      {/* Collapse Button */}
      <button
        type="button"
        className="sidebar-toggle"
        onClick={() => setCollapsed(!collapsed)}
        title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {collapsed ? (
          <ChevronRight size={17} />
        ) : (
          <ChevronLeft size={17} />
        )}
      </button>

      {/* Navigation */}
      <nav className="sidebar-navigation">

        {menuItems.map((group) => (
          <div className="nav-group" key={group.group}>

            {!collapsed && (
              <p className="nav-group-title">
                {group.group}
              </p>
            )}

            {group.items.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : ""}`
                  }
                  title={collapsed ? item.name : ""}
                >
                  <Icon size={19} />

                  {!collapsed && (
                    <span>{item.name}</span>
                  )}
                </NavLink>
              );
            })}

          </div>
        ))}

      </nav>

      {/* Sidebar Bottom */}
      <div className="sidebar-bottom">

        <NavLink
          to="/welcome"
          className={({ isActive }) =>
            `nav-link ${isActive ? "active" : ""}`
          }
          title={collapsed ? "My Account" : ""}
        >
          <UserRound size={19} />
          {!collapsed && <span>My Account</span>}
        </NavLink>

        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `nav-link ${isActive ? "active" : ""}`
          }
          title={collapsed ? "Settings" : ""}
        >
          <Settings size={19} />
          {!collapsed && <span>Settings</span>}
        </NavLink>

        {/* Logout */}
        <button
          type="button"
          className="nav-link sidebar-logout-link"
          onClick={handleLogout}
          disabled={loggingOut}
          title={collapsed ? "Log Out" : ""}
          style={{
            width: "100%",
            border: "none",
            background: "transparent",
            textAlign: "left",
            font: "inherit",
            cursor: loggingOut ? "wait" : "pointer",
            opacity: loggingOut ? 0.65 : 1,
          }}
        >
          {loggingOut ? (
            <LoaderCircle size={19} className="loading-spinner" />
          ) : (
            <LogOut size={19} />
          )}

          {!collapsed && (
            <span>{loggingOut ? "Logging out..." : "Log Out"}</span>
          )}
        </button>

        {logoutError && !collapsed && (
          <p
            style={{
              color: "#f87171",
              fontSize: "11px",
              padding: "4px 10px",
              overflowWrap: "anywhere",
            }}
          >
            {logoutError}
          </p>
        )}

      </div>

      {/* Footer */}
      {!collapsed && (
        <div className="sidebar-footer">
          <span className="status-dot"></span>
          <span>News Suraksha Workspace</span>
        </div>
      )}

    </aside>
  );
}

export default Sidebar;
