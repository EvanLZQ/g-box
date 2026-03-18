import { useMemo, useState } from "react";
import { Routes, Route } from "react-router-dom";
import { Currency } from "../config/pricing";
import { TopBar } from "../components/layout/TopBar";
import { Nav } from "../components/layout/Nav";
import { Footer } from "../components/layout/Footer";

import { HomePage } from "../routes/pages/HomePage";
import { ModelsPage } from "../routes/pages/ModelsPage";
import { CustomizationPage } from "../routes/pages/CustomizationPage";
import { UseCasesPage } from "../routes/pages/UseCasesPage";
import { GalleryPage } from "../routes/pages/GalleryPage";
import { FAQPage } from "../routes/pages/FAQPage";
import { ContactPage } from "../routes/pages/ContactPage";
import { NotFoundPage } from "../routes/pages/NotFoundPage";
import { ScrollProgress } from "../components/ui/ScrollProgress";

export function App() {
  const [currency, setCurrency] = useState<Currency>("CAD");

  const ctx = useMemo(() => ({ currency }), [currency]);

  return (
    <div className="min-h-screen">
      <ScrollProgress />
      <TopBar currency={currency} onCurrencyChange={setCurrency} />
      <Nav />

      <Routes>
        <Route path="/" element={<HomePage {...ctx} />} />
        <Route path="/models" element={<ModelsPage {...ctx} />} />
        <Route path="/customization" element={<CustomizationPage {...ctx} />} />
        <Route path="/use-cases" element={<UseCasesPage {...ctx} />} />
        <Route path="/gallery" element={<GalleryPage {...ctx} />} />
        <Route path="/faq" element={<FAQPage {...ctx} />} />
        <Route path="/contact" element={<ContactPage {...ctx} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <Footer />
    </div>
  );
}
