import { useEffect, useRef, useState } from "react";
import { Accessibility, X } from "lucide-react";

const STORAGE_KEY = "xrx-accessibility-preferences";
const DEFAULT_PREFERENCES = {
  animations: false,
  autoMovement: false,
  hoverEffects: false,
  hidden: false,
};

function getInitialPreferences() {
  if (typeof window === "undefined") return DEFAULT_PREFERENCES;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) return { ...DEFAULT_PREFERENCES, ...JSON.parse(saved) };
    const oldSaved = window.localStorage.getItem("xrx-reduced-motion");
    if (oldSaved === "true") {
      return { ...DEFAULT_PREFERENCES, animations: true, autoMovement: true };
    }
  } catch {
    // Continue with the browser preference when storage is unavailable.
  }
  const reduced =
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  return { ...DEFAULT_PREFERENCES, animations: reduced, autoMovement: reduced };
}

function applyPreferences(preferences) {
  const root = document.documentElement;
  root.toggleAttribute("data-motion-reduced", preferences.animations);
  root.toggleAttribute("data-auto-motion-reduced", preferences.autoMovement);
  root.toggleAttribute("data-hover-reduced", preferences.hoverEffects);
  document.dispatchEvent(
    new CustomEvent("xrx-motion-change", {
      detail: { reduced: preferences.animations || preferences.autoMovement },
    }),
  );
}

export default function MotionToggle() {
  const [preferences, setPreferences] = useState(DEFAULT_PREFERENCES);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const buttonRef = useRef(null);

  useEffect(() => {
    const initial = getInitialPreferences();
    setPreferences(initial);
    applyPreferences(initial);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function updatePreference(name, value) {
    const next = { ...preferences, [name]: value };
    setPreferences(next);
    applyPreferences(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // The control still works for the current visit without storage.
    }
    if (name === "hidden" && value) setOpen(false);
  }

  function updateAllEffects(value) {
    const next = {
      ...preferences,
      animations: value,
      autoMovement: value,
      hoverEffects: value,
    };
    setPreferences(next);
    applyPreferences(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // The control still works for the current visit without storage.
    }
  }

  if (!ready || preferences.hidden) return null;

  return (
    <div className="motion-settings">
      {open && (
        <section
          id="motion-settings-panel"
          className="motion-panel"
          role="dialog"
          aria-modal="false"
          aria-labelledby="motion-panel-title"
        >
          <div className="motion-panel-heading">
            <div>
              <p className="motion-panel-kicker">Accessibility</p>
              <h2 id="motion-panel-title">Motion settings</h2>
            </div>
            <button
              type="button"
              className="motion-close"
              aria-label="Close motion settings"
              onClick={() => {
                setOpen(false);
                buttonRef.current?.focus();
              }}
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
          <fieldset className="motion-options">
            <legend className="sr-only">Motion preferences</legend>
            <label>
              <input
                type="checkbox"
                checked={
                  preferences.animations &&
                  preferences.autoMovement &&
                  preferences.hoverEffects
                }
                onChange={(event) => updateAllEffects(event.target.checked)}
              />
              <span>
                <strong>Reduce all effects</strong>
              </span>
            </label>
            <label>
              <input
                type="checkbox"
                checked={preferences.animations}
                onChange={(event) =>
                  updatePreference("animations", event.target.checked)
                }
              />
              <span>
                <strong>Reduce animations</strong>
              </span>
            </label>
            <label>
              <input
                type="checkbox"
                checked={preferences.autoMovement}
                onChange={(event) =>
                  updatePreference("autoMovement", event.target.checked)
                }
              />
              <span>
                <strong>Stop automatic movement</strong>
              </span>
            </label>
            <label>
              <input
                type="checkbox"
                checked={preferences.hoverEffects}
                onChange={(event) =>
                  updatePreference("hoverEffects", event.target.checked)
                }
              />
              <span>
                <strong>Reduce hover effects</strong>
              </span>
            </label>
            <label>
              <input
                type="checkbox"
                checked={preferences.hidden}
                onChange={(event) =>
                  updatePreference("hidden", event.target.checked)
                }
              />
              <span>
                <strong>Hide this button</strong>
              </span>
            </label>
          </fieldset>
        </section>
      )}
      <button
        ref={buttonRef}
        type="button"
        className="motion-toggle"
        aria-expanded={open}
        aria-controls="motion-settings-panel"
        aria-label="Open accessibility motion settings"
        title="Open accessibility motion settings"
        onClick={() => setOpen((current) => !current)}
      >
        <Accessibility size={17} aria-hidden="true" />
      </button>
    </div>
  );
}
