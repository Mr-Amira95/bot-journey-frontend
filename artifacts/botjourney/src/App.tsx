import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import DatabricksPage from "@/pages/Databricks";
import BlogPage from "@/pages/Blog";
import ProjectsPage from "@/pages/Projects";
import ContactPage from "@/pages/Contact";
import FAQPage from "@/pages/FAQ";
import AdminLogin from "@/pages/admin/Login";
import AdminDashboard from "@/pages/admin/Dashboard";
import WhyDatabricksPartnerPost from "@/pages/blog/WhyDatabricksPartner";
import DatabricksVsWarehousesPost from "@/pages/blog/DatabricksVsWarehouses";
import ScalableDataPipelinesPost from "@/pages/blog/ScalableDataPipelines";
import { ThemeProvider } from "@/context/ThemeContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { StyleProvider } from "@/context/StyleContext";
import { ChatWidget } from "@/components/ChatWidget";
import { Layout } from "@/components/Layout";

const queryClient = new QueryClient();

function PublicRoutes() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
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
    </Layout>
  );
}

function AdminRoutes() {
  return (
    <Switch>
      <Route path="/admin" component={AdminLogin} />
      <Route path="/admin/login" component={AdminLogin} />
      <Route path="/admin/dashboard" component={AdminDashboard} />
    </Switch>
  );
}

function Router() {
  const [location] = useLocation();
  const isAdmin = location.startsWith("/admin");
  return isAdmin ? <AdminRoutes /> : <PublicRoutes />;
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
                <ChatWidget />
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
