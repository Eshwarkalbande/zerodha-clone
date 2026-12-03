import { useEffect, useState } from "react";
import axios from "axios";
import config from "../config";

export function useSlowFlag(active, delay = 3000) {
  const [isSlow, setIsSlow] = useState(false);

  useEffect(() => {
    if (!active) {
      setIsSlow(false);
      return undefined;
    }

    const timer = window.setTimeout(() => setIsSlow(true), delay);
    return () => window.clearTimeout(timer);
  }, [active, delay]);

  return isSlow;
}

export function useApiData(path, fallback) {
  const [data, setData] = useState(fallback);
  const [loading, setLoading] = useState(true);
  const [usingFallback, setUsingFallback] = useState(false);
  const [showFallbackNotice, setShowFallbackNotice] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setUsingFallback(false);
    setShowFallbackNotice(true);

    axios
      .get(`${config.apiUrl}${path}`, { timeout: 45000 })
      .then((response) => {
        if (active) setData(response.data);
      })
      .catch((error) => {
        console.error(`Failed to load ${path}:`, error);
        if (active) {
          setData(fallback);
          setUsingFallback(true);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [path, fallback]);

  return {
    data,
    loading,
    usingFallback,
    showFallbackNotice,
    dismissFallbackNotice: () => setShowFallbackNotice(false),
  };
}

export function ApiLoadingState({ loading }) {
  const isSlow = useSlowFlag(loading);
  if (!loading) return null;

  return (
    <div className="api-loading" role="status">
      {isSlow && (
        <p>Waking up the demo server, this can take up to 30 seconds.</p>
      )}
      <span className="visually-hidden">Loading data</span>
      {[0, 1, 2, 3].map((row) => (
        <div className="skeleton-row" key={row} />
      ))}
    </div>
  );
}

export function ApiFallbackNotice({ visible, onDismiss }) {
  if (!visible) return null;

  return (
    <div className="demo-fallback-banner" role="status">
      <span>Showing sample data (demo server offline)</span>
      <button type="button" aria-label="Dismiss sample data notice" onClick={onDismiss}>
        ×
      </button>
    </div>
  );
}
