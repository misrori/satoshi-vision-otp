import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, ArrowDownUp } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";

const BuySell = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const defaultMode = searchParams.get('mode') || 'buy';
  
  const [mode, setMode] = useState<'buy' | 'sell'>(defaultMode as 'buy' | 'sell');
  const [hufAmount, setHufAmount] = useState("");
  const [usdcAmount, setUsdcAmount] = useState("");
  
  const exchangeRate = 380; // 1 USDC = 380 HUF

  const handleHufChange = (value: string) => {
    setHufAmount(value);
    const numValue = parseFloat(value) || 0;
    setUsdcAmount((numValue / exchangeRate).toFixed(2));
  };

  const handleUsdcChange = (value: string) => {
    setUsdcAmount(value);
    const numValue = parseFloat(value) || 0;
    setHufAmount((numValue * exchangeRate).toFixed(0));
  };

  const handleConfirm = () => {
    if (!hufAmount || !usdcAmount) {
      toast.error("Kérlek adj meg egy összeget");
      return;
    }
    
    navigate('/confirmation', { 
      state: { 
        type: mode,
        hufAmount,
        usdcAmount,
        rate: exchangeRate
      }
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center">
          <Button variant="ghost" size="sm" onClick={() => navigate('/wallet')}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-bold ml-4">USDC Vétel / Eladás</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto p-4">
        <Tabs value={mode} onValueChange={(v) => setMode(v as 'buy' | 'sell')} className="mb-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="buy">USDC Vétel</TabsTrigger>
            <TabsTrigger value="sell">USDC Eladás</TabsTrigger>
          </TabsList>
        </Tabs>

        <Card className="p-6 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="huf">
              {mode === 'buy' ? 'Fizetsz (HUF)' : 'Kapsz (HUF)'}
            </Label>
            <div className="relative">
              <Input
                id="huf"
                type="number"
                placeholder="0"
                value={hufAmount}
                onChange={(e) => handleHufChange(e.target.value)}
                className="text-2xl h-14 pr-16"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground font-semibold">
                HUF
              </span>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
              <ArrowDownUp className="h-5 w-5 text-muted-foreground" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="usdc">
              {mode === 'buy' ? 'Kapsz (USDC)' : 'Fizetsz (USDC)'}
            </Label>
            <div className="relative">
              <Input
                id="usdc"
                type="number"
                placeholder="0"
                value={usdcAmount}
                onChange={(e) => handleUsdcChange(e.target.value)}
                className="text-2xl h-14 pr-16"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground font-semibold">
                USDC
              </span>
            </div>
          </div>

          <div className="bg-muted p-4 rounded-lg space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Árfolyam</span>
              <span className="font-semibold">1 USDC = {exchangeRate} HUF</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Tranzakciós Díj</span>
              <span className="font-semibold">0 HUF</span>
            </div>
          </div>

          <Button 
            className="w-full h-12 text-lg" 
            size="lg"
            onClick={handleConfirm}
          >
            {mode === 'buy' ? 'USDC Vétele' : 'USDC Eladása'}
          </Button>
        </Card>

        <p className="text-center text-sm text-muted-foreground mt-6">
          A tranzakciók azonnal és biztonságosan kerülnek feldolgozásra
        </p>
      </main>
    </div>
  );
};

export default BuySell;
