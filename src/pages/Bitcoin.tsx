import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, TrendingUp, TrendingDown } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Bitcoin = () => {
  const navigate = useNavigate();

  const bitcoinData = {
    balance: 0.05423,
    valueUSD: 2440.35,
    valueHUF: 927333,
    priceUSD: 45000,
    change24h: 2.5
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center">
          <Button variant="ghost" size="sm" onClick={() => navigate('/wallet')}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-bold ml-4">Bitcoin</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto p-4">
        <Card className="p-6 mb-6 bg-gradient-to-br from-warning to-warning/80 text-white">
          <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
              <span className="text-xl font-bold">₿</span>
            </div>
            <span className="text-sm opacity-90">Bitcoin Egyenleg</span>
          </div>
          
          <h2 className="text-4xl font-bold mb-2">
            {bitcoinData.balance} BTC
          </h2>
          
          <p className="text-lg opacity-90 mb-6">
            ≈ {bitcoinData.valueHUF.toLocaleString('hu-HU')} Ft
          </p>

          <div className="flex gap-2">
            <Button 
              className="flex-1 bg-white/20 hover:bg-white/30 border-0"
              size="lg"
            >
              BTC Vétele
            </Button>
            <Button 
              className="flex-1 bg-white/20 hover:bg-white/30 border-0"
              size="lg"
            >
              BTC Eladása
            </Button>
          </div>
        </Card>

        <Card className="p-6 mb-4">
          <h3 className="font-semibold mb-4">Piaci Áttekintés</h3>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Jelenlegi Ár</span>
              <span className="font-semibold text-lg">${bitcoinData.priceUSD.toLocaleString()}</span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">24 órás Változás</span>
              <div className={`flex items-center gap-1 font-semibold ${bitcoinData.change24h >= 0 ? 'text-success' : 'text-destructive'}`}>
                {bitcoinData.change24h >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                {Math.abs(bitcoinData.change24h)}%
              </div>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Befektetésed</span>
              <span className="font-semibold">${bitcoinData.valueUSD.toFixed(2)}</span>
            </div>
          </div>
        </Card>

        <div className="bg-muted/50 p-4 rounded-lg">
          <p className="text-sm text-muted-foreground text-center">
            ⚠️ A Bitcoin volatilis. Csak annyit fektess be, amennyit megengedhetsz magadnak elveszíteni.
          </p>
        </div>
      </main>
    </div>
  );
};

export default Bitcoin;
