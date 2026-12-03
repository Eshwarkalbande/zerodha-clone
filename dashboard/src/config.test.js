import { createConfig } from "./config";

test("development config supplies local defaults", () => {
  expect(createConfig({}, "development", jest.fn())).toEqual({
    apiUrl: "http://localhost:3002",
    landingUrl: "http://localhost:3001",
  });
});

test("production config reports missing URLs and does not use localhost", () => {
  const logError = jest.fn();
  expect(createConfig({}, "production", logError)).toEqual({
    apiUrl: "",
    landingUrl: "",
  });
  expect(logError).toHaveBeenCalledTimes(2);
});

test("config respects supplied URLs", () => {
  expect(
    createConfig(
      {
        REACT_APP_API_URL: "https://api.example",
        REACT_APP_LANDING_URL: "https://landing.example",
      },
      "production",
      jest.fn()
    )
  ).toEqual({
    apiUrl: "https://api.example",
    landingUrl: "https://landing.example",
  });
});
