import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import DatabricksPage from "@/pages/Databricks";
import BlogPage from "@/pages/Blog";
import ProjectsPage from "@/pages/Projects";
import ContactPage from "@/pages/Contact";
import WhyDatabricksPartnerPost from "@/pages/blog/WhyDatabricksPartner";
import DatabricksVsWarehousesPost from "@/pages/blog/DatabricksVsWarehouses";
import ScalableDataPipelinesPost from "@/pages/blog/ScalableDataPipelines";
import { ThemeProvider } from "@/context/ThemeContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { StyleProvider } from "@/context/StyleContext";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { ChatWidget } from "@/components/ChatWidget";
import { Layout } from "@/components/Layout";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/projects" component={ProjectsPage} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/databricks" component={DatabricksPage} />
      <Route path="/blog" component={BlogPage} />
      <Route path="/blog/why-databricks-partner" component={WhyDatabricksPartnerPost} />
      <Route path="/blog/databricks-vs-data-warehouses" component={DatabricksVsWarehousesPost} />
      <Route path="/blog/scalable-data-pipelines-databricks" component={ScalableDataPipelinesPost} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="botjourney-theme">
      <StyleProvider>
        <LanguageProvider>
          <QueryClientProvider client={queryClient}>
            <TooltipProvider>
              <SchemaMarkup />
              <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
                <Layout>
                  <Router />
                </Layout>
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
