import React, { useEffect, useState } from "react";
import { BRAND } from "@stocknest/brand";

import Dashboard from "./Dashboard";
import TopBar from "./TopBar";
import config from "../config";

const Home = () => {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("checking");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    let token = "";
    try {
      token = window.localStorage.getItem("zerodha_auth_token") || "";
    } catch {
      token = "";
    }

    fetch(`${config.apiUrl}/api/me`, {
      credentials: "include",
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    })
      .then(async (response) => {
        const data = await response.json().catch(() => ({}));
        if (response.status === 401) {
          try {
            window.localStorage.removeItem("zerodha_auth_token");
          } catch {
            // The session cookie will be cleared when the user signs out.
          }
          const next = encodeURIComponent(window.location.href);
          window.location.replace(`${config.landingUrl}/login?next=${next}`);
          return;
        }
        if (!response.ok) throw new Error(data.error || "Could not verify your session.");
        if (active) {
          setUser(data);
          setStatus("ready");
        }
      })
      .catch((requestError) => {
        if (active) {
          setError(requestError instanceof Error ? requestError.message : "Could not verify your session.");
          setStatus("error");
        }
      });

    return () => {
      active = false;
    };
  }, []);

  if (status === "checking") {
    return (
      <main className="auth-loading" role="status">
        <p>Checking your sign-in…</p>
        <p className="dashboard-tagline">{BRAND.tagline}</p>
      </main>
    );
  }
  if (status === "error") {
    return (
      <main className="auth-loading" role="alert">
        <p>{error}</p>
        <a href={`${config.landingUrl}/login`}>Sign in</a>
        <p className="dashboard-tagline">{BRAND.tagline}</p>
      </main>
    );
  }
  if (status !== "ready") return null;

  return (
    <>
      <TopBar user={user} />
      <Dashboard />
    </>
  );
};

export default Home;
