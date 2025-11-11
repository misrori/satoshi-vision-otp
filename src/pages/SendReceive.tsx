import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Copy, QrCode as QrCodeIcon } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";

const SendReceive = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const defaultMode = searchParams.get('mode') || 'send';
  
  const [mode, setMode] = useState<'send' | 'receive'>(defaultMode as 'send' | 'receive');
  const [address, setAddress] = useState("");
  const [amount, setAmount] = useState("");
  
  const myWalletAddress = "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb7";

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(myWalletAddress);
    toast.success("Cím vágólapra másolva");
  };

  const handleSend = () => {
    if (!address || !amount) {
      toast.error("Kérlek töltsd ki az összes mezőt");
      return;
    }
    
    navigate('/confirmation', { 
      state: { 
        type: 'send',
        address,
        amount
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
          <h1 className="text-xl font-bold ml-4">USDC Küldése / Fogadása</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto p-4">
        <Tabs value={mode} onValueChange={(v) => setMode(v as 'send' | 'receive')} className="mb-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="send">Küldés</TabsTrigger>
            <TabsTrigger value="receive">Fogadás</TabsTrigger>
          </TabsList>
        </Tabs>

        {mode === 'send' ? (
          <Card className="p-6 space-y-6">
            <div className="space-y-2">
              <Label htmlFor="address">Címzett Címe</Label>
              <Input
                id="address"
                placeholder="0x..."
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="amount">Összeg (USDC)</Label>
              <div className="relative">
                <Input
                  id="amount"
                  type="number"
                  placeholder="0"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="text-2xl h-14 pr-16"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground font-semibold">
                  USDC
                </span>
              </div>
            </div>

            <div className="bg-muted p-4 rounded-lg space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Elérhető Egyenleg</span>
                <span className="font-semibold">3,450.25 USDC</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Hálózati Díj</span>
                <span className="font-semibold">≈ 0.5 USDC</span>
              </div>
            </div>

            <Button 
              className="w-full h-12 text-lg" 
              size="lg"
              onClick={handleSend}
            >
              USDC Küldése
            </Button>
          </Card>
        ) : (
          <Card className="p-6 space-y-6">
            <div className="text-center space-y-4">
              <div className="w-48 h-48 mx-auto bg-card border-2 rounded-lg flex items-center justify-center">
                <QrCodeIcon className="w-32 h-32 text-muted-foreground" />
              </div>
              
              <div className="space-y-2">
                <Label>USDC Címed</Label>
                <div className="flex gap-2">
                  <Input 
                    value={myWalletAddress} 
                    readOnly 
                    className="font-mono text-sm"
                  />
                  <Button 
                    variant="outline" 
                    size="icon"
                    onClick={handleCopyAddress}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            <div className="bg-muted p-4 rounded-lg">
              <p className="text-sm text-muted-foreground text-center">
                Oszd meg ezt a címet, hogy USDC-t fogadj bármilyen tárcából
              </p>
            </div>
          </Card>
        )}

        <p className="text-center text-sm text-muted-foreground mt-6">
          Mindig ellenőrizd a címeket küldés előtt
        </p>
      </main>
    </div>
  );
};

export default SendReceive;
