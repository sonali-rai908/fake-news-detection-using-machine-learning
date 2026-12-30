import { useEffect, useState } from "react";
import {
  Settings as SettingsIcon,
  Palette,
  LayoutDashboard,
  UserRound,
  ShieldCheck,
  Save,
  RotateCcw,
  CheckCircle2,
  Moon,
  Sun,
  Monitor,
  Eye,
  EyeOff,
  Info,
} from "lucide-react";

const STORAGE_KEY = "news_suraksha_settings";

const DEFAULT_SETTINGS = {
  theme: "emerald",
  compactMode: false,
  showWelcome: true,
  showModelMetrics: true,
  showRecentActivity: true,
  showQuickActions: true,
};

const THEMES = [
  {
    id: "emerald",
    name: "Emerald Gold",
    description: "Dark emerald with champagne accents",
    colors: ["#102A27", "#24534A", "#D9AD61"],
    icon: ShieldCheck,
  },
  {
    id: "midnight",
    name: "Midnight Blue",
    description: "Deep blue with cool highlights",
    colors: ["#14243B", "#29486C", "#8CB9E8"],
    icon: Moon,
  },
  {
    id: "ivory",
    name: "Ivory Light",
    description: "Warm light surfaces and soft contrast",
    colors: ["#F4F0E6", "#D9D0BC", "#A27A3F"],
    icon: Sun,
  },
  {
    id: "plum",
    name: "Plum Night",
    description: "Deep plum with muted violet accents",
    colors: ["#292034", "#59436D", "#C6A5D9"],
    icon: Monitor,
  },
];

// Apply the saved appearance as soon as the Settings module is loaded.
// Settings is statically imported by App.jsx, so this also restores the theme
// on refresh before the user opens the Settings page.
try {
  const initialSettings = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  const allowedThemes = ["emerald", "midnight", "ivory", "plum"];
  if (allowedThemes.includes(initialSettings.theme)) {
    document.documentElement.setAttribute("data-theme", initialSettings.theme);
  }
  document.documentElement.setAttribute(
    "data-compact",
    initialSettings.compactMode ? "true" : "false"
  );
} catch {
  document.documentElement.setAttribute("data-theme", "emerald");
}

function readSavedSettings() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(stored);
    const validTheme = THEMES.some((theme) => theme.id === parsed.theme);
    return {
      ...DEFAULT_SETTINGS,
      ...parsed,
      theme: validTheme ? parsed.theme : DEFAULT_SETTINGS.theme,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function applyWorkspaceSettings(settings) {
  const root = document.documentElement;
  root.setAttribute("data-theme", settings.theme || "emerald");
  root.setAttribute("data-compact", settings.compactMode ? "true" : "false");
}

function Settings() {
  const [settings, setSettings] = useState(readSavedSettings);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    applyWorkspaceSettings(settings);
  }, [settings.theme, settings.compactMode]);

  const updateSetting = (key, value) => {
    setSettings((previous) => {
      const updated = { ...previous, [key]: value };

      // Theme selection and compact mode take effect immediately and persist
      // even if the user navigates away without pressing Save Preferences.
      if (key === "theme" || key === "compactMode") {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        } catch {
          // The current in-memory selection still works if storage is blocked.
        }
      }

      return updated;
    });
    setSaved(false);
  };

  const handleSave = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
      applyWorkspaceSettings(settings);
      setSaved(true);
    } catch {
      setSaved(false);
    }
  };

  const handleReset = () => {
    setSettings(DEFAULT_SETTINGS);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_SETTINGS));
    } catch {
      // Reset still applies to the current page if storage is unavailable.
    }
    applyWorkspaceSettings(DEFAULT_SETTINGS);
    setSaved(true);
  };

  return (
    <div className="settings-page">
      <header className="settings-heading">
        <div>
          <span className="section-eyebrow">
            <SettingsIcon size={15} />
            WORKSPACE CONFIGURATION
          </span>
          <h1>Settings</h1>
          <p>Customize your News Suraksha workspace and manage your preferences.</p>
        </div>
      </header>

      <section className="settings-hero">
        <div className="settings-hero-icon">
          <SettingsIcon size={27} />
        </div>
        <div>
          <span className="settings-kicker">PERSONALIZATION</span>
          <h2>Make your workspace work your way.</h2>
          <p>
            Choose your preferred appearance and control your workspace
            preferences from one place.
          </p>
        </div>
      </section>

      <section className="settings-section">
        <div className="settings-section-heading">
          <div className="settings-heading-icon"><Palette size={21} /></div>
          <div>
            <h2>Appearance &amp; Themes</h2>
            <p>Select a theme. Your choice is applied immediately across the workspace.</p>
          </div>
        </div>

        <div className="settings-theme-grid">
          {THEMES.map((theme) => {
            const ThemeIcon = theme.icon;
            const selected = settings.theme === theme.id;

            return (
              <button
                type="button"
                key={theme.id}
                className={`settings-theme-card ${selected ? "selected" : ""}`}
                onClick={() => updateSetting("theme", theme.id)}
                aria-pressed={selected}
              >
                <div className="settings-theme-preview" aria-hidden="true">
                  {theme.colors.map((color, index) => (
                    <span key={index} style={{ backgroundColor: color }} />
                  ))}
                </div>
                <div className="settings-theme-details">
                  <div className="settings-theme-name">
                    <ThemeIcon size={18} />
                    <strong>{theme.name}</strong>
                  </div>
                  <p>{theme.description}</p>
                </div>
                <span className="settings-theme-check">
                  {selected ? <CheckCircle2 size={20} /> : null}
                </span>
              </button>
            );
          })}
        </div>
        <p className="settings-inline-hint">
          Active theme: <strong>{THEMES.find((theme) => theme.id === settings.theme)?.name}</strong>
        </p>
      </section>

      <section className="settings-section">
        <div className="settings-section-heading">
          <div className="settings-heading-icon"><LayoutDashboard size={21} /></div>
          <div>
            <h2>Dashboard Preferences</h2>
            <p>Choose the dashboard sections you want to display.</p>
          </div>
        </div>

        <div className="settings-options-list">
          {[
            {
              key: "showWelcome",
              title: "Welcome Section",
              description: "Display the dashboard introduction.",
              Icon: Monitor,
            },
            {
              key: "showModelMetrics",
              title: "Model Performance",
              description: "Show model evaluation metrics.",
              Icon: Eye,
            },
            {
              key: "showRecentActivity",
              title: "Recent Activity",
              description: "Display recent news analysis activity.",
              Icon: LayoutDashboard,
            },
            {
              key: "showQuickActions",
              title: "Quick Actions",
              description: "Show shortcuts to important features.",
              Icon: ShieldCheck,
            },
            {
              key: "compactMode",
              title: "Compact Layout",
              description: "Reduce spacing across the workspace.",
              Icon: EyeOff,
            },
          ].map(({ key, title, description, Icon }) => (
            <div className="settings-option" key={key}>
              <div className="settings-option-info">
                <span className="settings-option-icon"><Icon size={19} /></span>
                <div>
                  <strong>{title}</strong>
                  <span>{description}</span>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                className={`settings-toggle ${settings[key] ? "enabled" : ""}`}
                onClick={() => updateSetting(key, !settings[key])}
                aria-label={`${settings[key] ? "Disable" : "Enable"} ${title}`}
                aria-checked={settings[key]}
              >
                <span />
              </button>
            </div>
          ))}
        </div>
        <p className="settings-inline-hint">
          These preferences are saved in this browser. Dashboard section visibility
          will take effect when the Dashboard page is connected to these settings.
        </p>
      </section>

      <section className="settings-section settings-account-section">
        <div className="settings-section-heading">
          <div className="settings-heading-icon"><UserRound size={21} /></div>
          <div>
            <h2>Account Preferences</h2>
            <p>Manage your account-related workspace preferences.</p>
          </div>
        </div>
        <div className="settings-account-note">
          <ShieldCheck size={22} />
          <div>
            <strong>Account security</strong>
            <p>
              Authentication and password management are available from the
              My Account section.
            </p>
          </div>
        </div>
      </section>

      <section className="settings-bottom">
        <div className="settings-save-info">
          <Info size={18} />
          <span>Theme and compact layout apply immediately. Other preferences are stored in this browser when saved.</span>
        </div>
        <div className="settings-buttons">
          <button type="button" className="settings-reset-button" onClick={handleReset}>
            <RotateCcw size={17} />
            Reset Defaults
          </button>
          <button type="button" className="settings-save-button" onClick={handleSave}>
            <Save size={18} />
            Save Preferences
          </button>
        </div>
        {saved && (
          <div className="settings-success" role="status">
            <CheckCircle2 size={18} />
            Preferences saved successfully.
          </div>
        )}
      </section>
    </div>
  );
}

export default Settings;
