
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Videos from "./pages/Videos";
import MotionSimulation from "./pages/MotionSimulation";
import DesignDrawing from "./pages/DesignDrawing";
import FiniteElement from "./pages/FiniteElement";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import Services from "./pages/Services";
import Career from "./pages/Career";
import Learning from "./pages/Learning";
import Tools from "./pages/Tools";
import Cases from "./pages/Cases";
import Messages from "./pages/Messages";
import Custom from "./pages/Custom";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/services" element={<Services />} />
          <Route path="/learning" element={<Learning />} />
          <Route path="/career" element={<Career />} />
          <Route path="/tools" element={<Tools />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="/motion-simulation" element={<MotionSimulation />} />
          <Route path="/design-drawing" element={<DesignDrawing />} />
          <Route path="/finite-element" element={<FiniteElement />} />
          <Route path="/cases" element={<Cases />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/custom" element={<Custom />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin-login" element={<Login />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
