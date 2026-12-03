export function createConfig(env, nodeEnv, logError = console.error) {
  const isProduction = nodeEnv === "production";
  const apiUrl =
    env.REACT_APP_API_URL || (isProduction ? "" : "http://localhost:3002");
  const landingUrl =
    env.REACT_APP_LANDING_URL || (isProduction ? "" : "http://localhost:3001");

  if (isProduction && !env.REACT_APP_API_URL) {
    logError("Missing REACT_APP_API_URL; dashboard API requests will fail.");
  }
  if (isProduction && !env.REACT_APP_LANDING_URL) {
    logError("Missing REACT_APP_LANDING_URL; landing-page links will fail.");
  }

  return { apiUrl, landingUrl };
}

const config = createConfig(
  {
    REACT_APP_API_URL: process.env.REACT_APP_API_URL,
    REACT_APP_LANDING_URL: process.env.REACT_APP_LANDING_URL,
  },
  process.env.NODE_ENV
);

export default config;
