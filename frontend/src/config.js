function trimTrailingSlash(url) {
  return typeof url === "string" ? url.trim().replace(/\/+$/, "") : "";
}

export function createConfig(env, nodeEnv, logError = console.error) {
  const isProduction = nodeEnv === "production";
  const apiUrl =
    trimTrailingSlash(env.REACT_APP_API_URL) ||
    (isProduction ? "" : "http://localhost:3002");
  const dashboardUrl =
    trimTrailingSlash(env.REACT_APP_DASHBOARD_URL) ||
    (isProduction ? "" : "http://localhost:3003");

  if (isProduction && !apiUrl) {
    logError("Missing REACT_APP_API_URL; signup requests will fail.");
  }
  if (isProduction && !dashboardUrl) {
    logError("Missing REACT_APP_DASHBOARD_URL; dashboard links will fail.");
  }

  return { apiUrl, dashboardUrl };
}

const config = createConfig(
  {
    REACT_APP_API_URL: process.env.REACT_APP_API_URL,
    REACT_APP_DASHBOARD_URL: process.env.REACT_APP_DASHBOARD_URL,
  },
  process.env.NODE_ENV
);

export default config;