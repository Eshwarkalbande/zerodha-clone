import { createConfig } from "./config";

test("development config supplies local API and dashboard defaults", () => {
  expect(createConfig({}, "development", jest.fn())).toEqual({
    apiUrl: "http://localhost:3002",
    dashboardUrl: "http://localhost:3003",
  });
});

test("production config reports missing URLs without local fallbacks", () => {
  const logError = jest.fn();
  expect(createConfig({}, "production", logError)).toEqual({
    apiUrl: "",
    dashboardUrl: "",
  });
  expect(logError).toHaveBeenCalledTimes(2);
});

test("config uses URLs supplied by the deployment", () => {
  expect(
    createConfig(
      {
        REACT_APP_API_URL: "https://api.example",
        REACT_APP_DASHBOARD_URL: "https://dashboard.example",
      },
      "production",
      jest.fn()
    )
  ).toEqual({
    apiUrl: "https://api.example",
    dashboardUrl: "https://dashboard.example",
  });
});
