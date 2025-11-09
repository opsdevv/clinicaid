import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Produit from "./pages/Produit";
import NotFound from "./pages/NotFound";
import MentionsLegales from "./pages/MentionsLegales";
import PolitiqueConfidentialite from "./pages/PolitiqueConfidentialite";
import CGV from "./pages/CGV";
import AdminDashboard from "./pages/dashboards/AdminDashboard";
import ClientServicesDashboard from "./pages/dashboards/ClientServicesDashboard";
import TeamMemberDashboard from "./pages/dashboards/TeamMemberDashboard";
import DigitalDashboard from "./pages/dashboards/DigitalDashboard";
import ClientDashboard from "./pages/dashboards/ClientDashboard";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/produit" element={<Produit />} />
          <Route path="/mentions-legales" element={<MentionsLegales />} />
          <Route path="/politique-confidentialite" element={<PolitiqueConfidentialite />} />
          <Route path="/cgv" element={<CGV />} />
          <Route path="/dashboard/admin" element={<AdminDashboard />} />
          <Route path="/dashboard/client-services" element={<ClientServicesDashboard />} />
          <Route path="/dashboard/team-member" element={<TeamMemberDashboard />} />
          <Route path="/dashboard/digital" element={<DigitalDashboard />} />
          <Route path="/dashboard/client" element={<ClientDashboard />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
