export function createConfig(env, nodeEnv, logError = console.error) {
  const isProduction = nodeEnv === "production";
  const apiUrl =
    env.REACT_APP_API_URL || (isProduction ? "" : "http://localhost:3002");
  const dashboardUrl =
    env.REACT_APP_DASHBOARD_URL || (isProduction ? "" : "http://localhost:3003");

  if (isProduction && !env.REACT_APP_API_URL) {
    logError("Missing REACT_APP_API_URL; signup requests will fail.");
  }
  if (isProduction && !env.REACT_APP_DASHBOARD_URL) {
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
