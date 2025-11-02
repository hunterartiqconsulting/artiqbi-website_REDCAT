// src/App.jsx
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/Products";
import About from "./pages/About";
import Contact from "./pages/Contact";
import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Dashboard from "./pages/admin/Dashboard";
import ProductsContent  from "./pages/admin/ContentBlocks/MainPages/Products";
import AboutContent from "./pages/admin/ContentBlocks/MainPages/About";
import ContactContent  from "./pages/admin/ContentBlocks/MainPages/Contact";
import IntelligenceContent  from "./pages/admin/ContentBlocks/MainPages/IntelligencePlan";
import HomeContent  from "./pages/admin/ContentBlocks/MainPages/Home";
import FeatureTable from "./pages/admin/ContentBlocks/MainPages/FeatureTable";
import ResetPassword from "./pages/ResetPassword";
import { supabase } from "./lib/supabaseClient";
import Foundation from "./pages/products/Foundation";
import UseCases from "./pages/products/UseCases";
import Insight from "./pages/products/Insight";
import Intelligence from "./pages/products/Intelligence";
import InsightContent from "./pages/admin/ContentBlocks/MainPages/InsightPlan";
import FoundationContent from "./pages/admin/ContentBlocks/MainPages/FoundationPlan";
import Ops from "./pages/products/Intelligence/Ops";
import FoundationReport from "./pages/products/Foundation/FoundationReport"; 
import Sales from "./pages/products/Intelligence/Sales";
import Labour from "./pages/products/Intelligence/Labour";
import Finance from "./pages/products/Intelligence/Finance";
import Loyalty from "./pages/products/Intelligence/Loyalty";
import TodayReport from "./pages/products/Intelligence/Today";
import ProductInsights from "./pages/products/Intelligence/Products";
import Cogs from "./pages/products/Intelligence/Cogs";
import InsightOps from "./pages/products/Insight/InsightOps";
import InsightDaily from "./pages/products/Insight/InsightDaily";
import Intelligence_OpsContent from "./pages/admin/ContentBlocks/ReportPages/Intelligence_Ops";
import Intelligence_SalesContent from "./pages/admin/ContentBlocks/ReportPages/Intelligence_Sales";
import Intelligence_ProductContent from "./pages/admin/ContentBlocks/ReportPages/Intelligence_Products";
import Intelligence_SEDContent from "./pages/admin/ContentBlocks/ReportPages/Intelligence_SED";
import InsightOpsContent from "./pages/admin/ContentBlocks/ReportPages/Insight_Ops";
import Insight_DailyEmailContent from "./pages/admin/ContentBlocks/ReportPages/Insight_DailyEmail";
import Foundation_ReportContent from "./pages/admin/ContentBlocks/ReportPages/Foundation_Report";
import TestimonialsContent from "./pages/admin/Testimonials";
import SpeedExcDisc from "./pages/products/Intelligence/SpeedExcDisc";
import ContactMessages from "./pages/admin/ContactMessages";
import EmailedReport from "./pages/products/Intelligence/Emails";
import Intelligence_EmailedContent from "./pages/admin/ContentBlocks/ReportPages/Intelligence_Email";
import Intelligence_LabourContent from "./pages/admin/ContentBlocks/ReportPages/Intelligence_Labour";
import Intelligence_LoyaltyContent from "./pages/admin/ContentBlocks/ReportPages/Intelligence_Loyalty";
import Intelligence_TodayContent from "./pages/admin/ContentBlocks/ReportPages/Intelligence_Today";
import Intelligence_FinanceContent from "./pages/admin/ContentBlocks/ReportPages/Intelligence_Finance";
import Intelligence_InventoryContent from "./pages/admin/ContentBlocks/ReportPages/Intelligence_Inventory";




function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Get current session
    supabase.auth.getUser().then(({ data }) => {
      setUser(data?.user ?? null);
    });

    // Listen for login/logout changes
    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null);
      }
    );

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar user={user} />   {/* pass user into Navbar */}

        <main className="flex-grow pt-24">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/admin/dashboard" element={<Dashboard />} />
            <Route path="/admin/content/products" element={<ProductsContent />} />
            <Route path="/admin/content/about" element={<AboutContent />} />
            <Route path="/admin/content/contact" element={<ContactContent />} />
            <Route path="/admin/content/insight" element={<InsightContent />} />
            <Route path="/admin/content/home" element={<HomeContent />} />
            <Route path="/admin/content/foundation" element={<FoundationContent />} />
            <Route path="/admin/content/intelligence" element={<IntelligenceContent />} />
            <Route path="/admin/content/features" element={<FeatureTable />} />
            <Route path="/products/foundation" element={<Foundation />} />
            <Route path="/products/use-cases" element={<UseCases />} />
            <Route path="/products/insight" element={<Insight />} />
            <Route path="/products/intelligence/today" element={<TodayReport />} />
            <Route path="/products/intelligence/labour" element={<Labour />} />
            <Route path="/products/intelligence" element={<Intelligence />} />
            <Route path="/products/intelligence/loyalty" element={<Loyalty />} />
            <Route path="/products/intelligence/ops" element={<Ops />} />
            <Route path="/products/foundation/foundationreport" element={<FoundationReport />} />
            <Route path="/products/intelligence/sales" element={<Sales />} />
            <Route path="/products/intelligence/finance" element={<Finance />} />
            <Route path="/products/intelligence/products" element={<ProductInsights />} />
            <Route path="/admin/content/reportpages/intelligence-ops" element={<Intelligence_OpsContent />} />
            <Route path="/admin/content/reportpages/intelligence-sales" element={<Intelligence_SalesContent />} />
            <Route path="/admin/content/reportpages/intelligence-products" element={<Intelligence_ProductContent />} />
            <Route path="/admin/content/reportpages/intelligence-labour" element={<Intelligence_LabourContent />} />
            <Route path="/admin/content/reportpages/foundation-report" element={<Foundation_ReportContent />} />
            <Route path="/admin/content/reportpages/intelligence-SED" element={<Intelligence_SEDContent />} />
            <Route path="/admin/content/reportpages/insight-ops" element={<InsightOpsContent />} />
            <Route path="/admin/content/reportpages/insight-dailyemail" element={<Insight_DailyEmailContent />} />
            <Route path="/products/intelligence/speedexcdisc" element={<SpeedExcDisc />} />
            <Route path="/products/insight/ops" element={<InsightOps />} />
            <Route path="/products/insight/daily-email" element={<InsightDaily />} />
            <Route path="/admin/messages" element={<ContactMessages />} />
            <Route path="/admin/testimonials" element={<TestimonialsContent />} />
            <Route path="/products/intelligence/emails" element={<EmailedReport />} />
            <Route path="/products/intelligence/cogs" element={<Cogs />} />
            <Route path="/admin/content/reportpages/intelligence-email" element={<Intelligence_EmailedContent />} />
            <Route path="/admin/content/reportpages/intelligence-loyalty" element={<Intelligence_LoyaltyContent />} />
            <Route path="/admin/content/reportpages/intelligence-today" element={<Intelligence_TodayContent />} />
            <Route path="/admin/content/reportpages/intelligence-finance" element={<Intelligence_FinanceContent />} />
            <Route path="/admin/content/reportpages/intelligence-inventory" element={<Intelligence_InventoryContent />} />

          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
