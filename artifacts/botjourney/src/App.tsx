import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import DatabricksPage from "@/pages/Databricks";
import BlogPage from "@/pages/Blog";
import ProjectsPage from "@/pages/Projects";
import ProjectDetailPage from "@/pages/ProjectDetail";
import ContactPage from "@/pages/Contact";
import FAQPage from "@/pages/FAQ";
import AdminLogin from "@/pages/admin/Login";
import AdminDashboard from "@/pages/admin/Dashboard";
import HeroEditor from "@/pages/admin/cms/HeroEditor";
import HowItWorksEditor from "@/pages/admin/cms/HowItWorksEditor";
import AgenticAIEditor from "@/pages/admin/cms/AgenticAIEditor";
import IndustriesEditor from "@/pages/admin/cms/IndustriesEditor";
import WhyUsEditor from "@/pages/admin/cms/WhyUsEditor";
import FAQEditor from "@/pages/admin/cms/FAQEditor";
import CTAEditor from "@/pages/admin/cms/CTAEditor";
import BlogEditor from "@/pages/admin/cms/BlogEditor";
import ProjectsEditor from "@/pages/admin/cms/ProjectsEditor";
import SettingsEditor from "@/pages/admin/cms/SettingsEditor";
import ConversationsPage from "@/pages/admin/cms/ConversationsPage";
import WhyDatabricksPartnerPost from "@/pages/blog/WhyDatabricksPartner";
import DatabricksVsWarehousesPost from "@/pages/blog/DatabricksVsWarehouses";
import ScalableDataPipelinesPost from "@/pages/blog/ScalableDataPipelines";
import { ThemeProvider } from "@/context/ThemeContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { StyleProvider } from "@/context/StyleContext";
import { ChatWidget } from "@/components/ChatWidget";
import { Layout } from "@/components/Layout";
import { ScrollToTop } from "@/components/ScrollToTop";

const queryClient = new QueryClient();

function PublicRoutes() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/projects/:id" component={ProjectDetailPage} />
        <Route path="/projects" component={ProjectsPage} />
        <Route path="/contact" component={ContactPage} />
        <Route path="/faq" component={FAQPage} />
        <Route path="/databricks" component={DatabricksPage} />
        <Route path="/blog" component={BlogPage} />
        <Route path="/blog/why-databricks-partner" component={WhyDatabricksPartnerPost} />
        <Route path="/blog/databricks-vs-data-warehouses" component={DatabricksVsWarehousesPost} />
        <Route path="/blog/scalable-data-pipelines-databricks" component={ScalableDataPipelinesPost} />
        <Route component={NotFound} />
      </Switch>
      <ChatWidget />
    </Layout>
  );
}

function AdminRoutes() {
  return (
    <Switch>
      <Route path="/admin" component={AdminLogin} />
      <Route path="/admin/login" component={AdminLogin} />
      <Route path="/admin/dashboard" component={AdminDashboard} />
      <Route path="/admin/cms/hero" component={HeroEditor} />
      <Route path="/admin/cms/how-it-works" component={HowItWorksEditor} />
      <Route path="/admin/cms/agentic-ai" component={AgenticAIEditor} />
      <Route path="/admin/cms/industries" component={IndustriesEditor} />
      <Route path="/admin/cms/why-us" component={WhyUsEditor} />
      <Route path="/admin/cms/faq" component={FAQEditor} />
      <Route path="/admin/cms/cta" component={CTAEditor} />
      <Route path="/admin/cms/blog" component={BlogEditor} />
      <Route path="/admin/cms/projects" component={ProjectsEditor} />
      <Route path="/admin/cms/settings" component={SettingsEditor} />
      <Route path="/admin/conversations" component={ConversationsPage} />
    </Switch>
  );
}

function Router() {
  const [location] = useLocation();
  const isAdmin = location.startsWith("/admin");
  return (
    <>
      <ScrollToTop />
      {isAdmin ? <AdminRoutes /> : <PublicRoutes />}
    </>
  );
}

function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="botjourney-theme">
      <StyleProvider>
        <LanguageProvider>
          <QueryClientProvider client={queryClient}>
            <TooltipProvider>
              <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
                <Router />
              </WouterRouter>
              <Toaster />
            </TooltipProvider>
          </QueryClientProvider>
        </LanguageProvider>
      </StyleProvider>
    </ThemeProvider>
  );
}

export default App;
