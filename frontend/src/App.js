import React from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";

import Navbar from "./landing_page/Navbar";
import Footer from "./landing_page/Footer";
import HomePage from "./landing_page/home/HomePage";
import Signup from "./landing_page/signup/Signup";
import AboutPage from "./landing_page/about/AboutPage";
import ProductPage from "./landing_page/products/ProductsPage";
import PricingPage from "./landing_page/pricing/PricingPage";
import SupportPage from "./landing_page/support/SupportPage";
import NotFound from "./landing_page/NotFound";
import Login from "./landing_page/login/Login";
import CalculatorsPage from "./landing_page/calculators/CalculatorsPage";
import MarketsPage from "./landing_page/markets/MarketsPage";
import LearnPage from "./landing_page/learn/LearnPage";
import LearnArticlePage from "./landing_page/learn/LearnArticlePage";
import ComparePage from "./landing_page/compare/ComparePage";
import MarketTicker from "./landing_page/MarketTicker";
import { AuthProvider } from "./AuthContext";
import { ThemeProvider } from "./ThemeContext";
import { BRAND } from "@stocknest/brand";

const pageTitles = {
  "/signup": "Sign up",
  "/login": "Log in",
  "/about": "About",
  "/product": "Product",
  "/pricing": "Pricing",
  "/support": "Support",
  "/calculators": "Calculators",
  "/markets": "Markets",
  "/learn": "Learn",
  "/compare": "Compare",
};

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function AppRoutes() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (pathname === "/") {
      document.title = `${BRAND.name} | ${BRAND.tagline}`;
      return;
    }

    const pageName =
      pageTitles[pathname] ||
      (pathname.startsWith("/learn/") ? "Learn article" : "Not Found");
    document.title = `${pageName} | ${BRAND.name}`;
  }, [pathname]);

  return (
    <div key={pathname} className="page-fade-in">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/product" element={<ProductPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/calculators" element={<CalculatorsPage />} />
        <Route path="/markets" element={<MarketsPage />} />
        <Route path="/learn" element={<LearnPage />} />
        <Route path="/learn/:slug" element={<LearnArticlePage />} />
        <Route path="/compare" element={<ComparePage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <ScrollToTop />
        <Navbar />
        <MarketTicker />
        <AppRoutes />
        <Footer />
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;
