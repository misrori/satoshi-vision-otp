import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Wallet from "./pages/Wallet";
import BuySell from "./pages/BuySell";
import SendReceive from "./pages/SendReceive";
import Confirmation from "./pages/Confirmation";
import Bitcoin from "./pages/Bitcoin";
import TransactionHistory from "./pages/TransactionHistory";
import TaxPocket from "./pages/TaxPocket";
import PriceChart from "./pages/PriceChart";
import WalletCheck from "./pages/WalletCheck";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/wallet" element={<Wallet />} />
          <Route path="/buy-sell" element={<BuySell />} />
          <Route path="/send-receive" element={<SendReceive />} />
          <Route path="/confirmation" element={<Confirmation />} />
          <Route path="/bitcoin" element={<Bitcoin />} />
          <Route path="/transaction-history" element={<TransactionHistory />} />
          <Route path="/tax-pocket" element={<TaxPocket />} />
          <Route path="/price-chart" element={<PriceChart />} />
          <Route path="/wallet-check" element={<WalletCheck />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
