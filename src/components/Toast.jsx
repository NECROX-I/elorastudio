import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

// A small message that appears above the bottom bar ("Link copied", "A new version is ready") and goes away by itself.
// toast("Link copied")  or  toast("A new version is ready", { label: "Refresh", action: () => ... })
const Ctx = createContext(() => {});
export const useToast = () => useContext(Ctx);

export function ToastProvider({ children }) {
  const [item, setItem] = useState(null);
  const timer = useRef(0);
  const n = useRef(0);

  const toast = useCallback((message, opts = {}) => {
    clearTimeout(timer.current);
    setItem({ id: ++n.current, message, ...opts });
    timer.current = setTimeout(() => setItem(null), opts.ms ?? (opts.action ? 12000 : 3200));
  }, []);
  useEffect(() => () => clearTimeout(timer.current), []);
  const value = useMemo(() => toast, [toast]);

  return (
    <Ctx.Provider value={value}>
      {children}
      <div className="toasts" role="status" aria-live="polite">
        {item && (
          <div className="toast" key={item.id}>
            <span>{item.message}</span>
            {item.action && (
              <button
                type="button"
                onClick={() => {
                  item.action();
                  setItem(null);
                }}
              >
                {item.label}
              </button>
            )}
          </div>
        )}
      </div>
    </Ctx.Provider>
  );
}
