import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Shield, CheckCircle2, XCircle, AlertTriangle, Search, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";

type CheckStatus = "idle" | "checking" | "clean" | "flagged" | "warning";

const WalletCheck = () => {
  const navigate = useNavigate();
  const [address, setAddress] = useState("");
  const [status, setStatus] = useState<CheckStatus>("idle");
  const [showInfo, setShowInfo] = useState(false);

  const handleCheck = () => {
    if (!address.trim()) return;
    
    setStatus("checking");
    
    // Simulate API check - demo only
    setTimeout(() => {
      // Demo: addresses starting with "0xbad" are flagged, "0xwarn" show warning
      if (address.toLowerCase().startsWith("0xbad")) {
        setStatus("flagged");
      } else if (address.toLowerCase().startsWith("0xwarn")) {
        setStatus("warning");
      } else {
        setStatus("clean");
      }
    }, 2000);
  };

  const resetCheck = () => {
    setAddress("");
    setStatus("idle");
  };

  const getStatusContent = () => {
    switch (status) {
      case "checking":
        return (
          <Card className="bg-muted/50 border-border">
            <CardContent className="p-6 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-4 animate-pulse">
                <Search className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Ellenőrzés folyamatban...</h3>
              <p className="text-sm text-muted-foreground">
                A címet ellenőrizzük a kockázatelemző adatbázisokban
              </p>
              <div className="mt-4 flex gap-2">
                <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "0ms" }} />
                <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "150ms" }} />
                <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </CardContent>
          </Card>
        );
      
      case "clean":
        return (
          <Card className="bg-green-500/10 border-green-500/30">
            <CardContent className="p-6 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mb-4">
                <CheckCircle2 className="w-8 h-8 text-green-500" />
              </div>
              <h3 className="text-lg font-semibold text-green-500 mb-2">Tárca Ellenőrizve ✓</h3>
              <p className="text-sm text-muted-foreground mb-4">
                A megadott tárcacím nem kapcsolódik ismert kockázatos tevékenységhez.
                A beküldés engedélyezett.
              </p>
              <div className="bg-background/50 rounded-lg p-3 w-full mb-4">
                <p className="text-xs text-muted-foreground mb-1">Ellenőrzött cím:</p>
                <p className="text-xs font-mono text-foreground break-all">{address}</p>
              </div>
              <div className="grid grid-cols-2 gap-3 w-full text-left">
                <div className="bg-background/50 rounded-lg p-3">
                  <p className="text-xs text-muted-foreground">Kockázati szint</p>
                  <p className="text-sm font-medium text-green-500">Alacsony</p>
                </div>
                <div className="bg-background/50 rounded-lg p-3">
                  <p className="text-xs text-muted-foreground">Státusz</p>
                  <p className="text-sm font-medium text-green-500">Tiszta</p>
                </div>
              </div>
              <Button onClick={resetCheck} className="mt-4 w-full" variant="outline">
                Új ellenőrzés
              </Button>
            </CardContent>
          </Card>
        );
      
      case "flagged":
        return (
          <Card className="bg-red-500/10 border-red-500/30">
            <CardContent className="p-6 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center mb-4">
                <XCircle className="w-8 h-8 text-red-500" />
              </div>
              <h3 className="text-lg font-semibold text-red-500 mb-2">Kockázatos Tárca!</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Ez a tárcacím kockázatos tevékenységgel hozható kapcsolatba.
                A beküldés NEM engedélyezett erről a címről.
              </p>
              <div className="bg-background/50 rounded-lg p-3 w-full mb-4">
                <p className="text-xs text-muted-foreground mb-1">Ellenőrzött cím:</p>
                <p className="text-xs font-mono text-foreground break-all">{address}</p>
              </div>
              <div className="grid grid-cols-2 gap-3 w-full text-left">
                <div className="bg-background/50 rounded-lg p-3">
                  <p className="text-xs text-muted-foreground">Kockázati szint</p>
                  <p className="text-sm font-medium text-red-500">Magas</p>
                </div>
                <div className="bg-background/50 rounded-lg p-3">
                  <p className="text-xs text-muted-foreground">Státusz</p>
                  <p className="text-sm font-medium text-red-500">Megjelölve</p>
                </div>
              </div>
              <div className="bg-red-500/10 rounded-lg p-3 w-full mt-3 text-left">
                <p className="text-xs text-red-400">
                  <strong>Figyelem:</strong> A 10/2025 MNB rendelet értelmében 
                  kockázatos címről érkező eszközök nem fogadhatók.
                </p>
              </div>
              <Button onClick={resetCheck} className="mt-4 w-full" variant="outline">
                Új ellenőrzés
              </Button>
            </CardContent>
          </Card>
        );
      
      case "warning":
        return (
          <Card className="bg-yellow-500/10 border-yellow-500/30">
            <CardContent className="p-6 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-yellow-500/20 flex items-center justify-center mb-4">
                <AlertTriangle className="w-8 h-8 text-yellow-500" />
              </div>
              <h3 className="text-lg font-semibold text-yellow-500 mb-2">Fokozott Figyelmet Igényel</h3>
              <p className="text-sm text-muted-foreground mb-4">
                A tárcacím közvetett kapcsolatban állhat kockázatos címekkel.
                További ellenőrzés szükséges.
              </p>
              <div className="bg-background/50 rounded-lg p-3 w-full mb-4">
                <p className="text-xs text-muted-foreground mb-1">Ellenőrzött cím:</p>
                <p className="text-xs font-mono text-foreground break-all">{address}</p>
              </div>
              <div className="grid grid-cols-2 gap-3 w-full text-left">
                <div className="bg-background/50 rounded-lg p-3">
                  <p className="text-xs text-muted-foreground">Kockázati szint</p>
                  <p className="text-sm font-medium text-yellow-500">Közepes</p>
                </div>
                <div className="bg-background/50 rounded-lg p-3">
                  <p className="text-xs text-muted-foreground">Státusz</p>
                  <p className="text-sm font-medium text-yellow-500">Vizsgálat alatt</p>
                </div>
              </div>
              <Button onClick={resetCheck} className="mt-4 w-full" variant="outline">
                Új ellenőrzés
              </Button>
            </CardContent>
          </Card>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-semibold">Tárca Ellenőrzés</h1>
        <button onClick={() => setShowInfo(!showInfo)} className="p-2 -mr-2">
          <Info className="w-5 h-5 text-muted-foreground" />
        </button>
      </div>

      <div className="p-4 space-y-4">
        {/* Info Banner */}
        {showInfo && (
          <Card className="bg-primary/10 border-primary/30">
            <CardContent className="p-4">
              <h3 className="font-semibold text-sm mb-2 flex items-center gap-2">
                <Shield className="w-4 h-4 text-primary" />
                Magyar Szabályozási Megfelelés
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                A 2025. december 27-én hatályba lépett magyar szabályozás (MiCA, 10/2025 MNB rendelet) 
                értelmében a kriptovaluta szolgáltatóknak validálniuk kell a beérkező eszközök 
                forrását. Ez az ellenőrzés biztosítja, hogy az Ön tárcája megfelel a pénzmosás 
                elleni (AML) és a terrorizmus finanszírozása elleni (CTF) követelményeknek.
              </p>
            </CardContent>
          </Card>
        )}

        {/* Main Check Card */}
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="font-semibold">Külső Tárca Ellenőrzése</h2>
                <p className="text-sm text-muted-foreground">
                  Ellenőrizze a címet beküldés előtt
                </p>
              </div>
            </div>

            {status === "idle" && (
              <>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm text-muted-foreground mb-1.5 block">
                      Tárcacím (ETH/ERC-20)
                    </label>
                    <Input
                      placeholder="0x..."
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="font-mono text-sm"
                    />
                  </div>
                  
                  <Button 
                    onClick={handleCheck} 
                    className="w-full"
                    disabled={!address.trim()}
                  >
                    <Search className="w-4 h-4 mr-2" />
                    Ellenőrzés Indítása
                  </Button>
                </div>

                <div className="mt-4 pt-4 border-t border-border">
                  <p className="text-xs text-muted-foreground text-center">
                    Az ellenőrzés során a címet összehasonlítjuk ismert 
                    kockázatos címek adatbázisával és blokklánc-elemzési szolgáltatásokkal.
                  </p>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        {/* Status Result */}
        {status !== "idle" && getStatusContent()}

        {/* Demo Note */}
        <div className="text-center">
          <p className="text-xs text-muted-foreground">
            Demo mód: "0xbad..." → megjelölt, "0xwarn..." → figyelmeztetés
          </p>
        </div>
      </div>
    </div>
  );
};

export default WalletCheck;
