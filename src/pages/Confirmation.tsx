import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useEffect } from "react";

const Confirmation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const data = location.state;

  useEffect(() => {
    if (!data) {
      navigate('/wallet');
    }
  }, [data, navigate]);

  if (!data) return null;

  const getTitle = () => {
    if (data.type === 'buy') return 'Vásárlás Sikeres!';
    if (data.type === 'sell') return 'Eladás Sikeres!';
    if (data.type === 'send') return 'Átutalás Sikeres!';
    if (data.type === 'tax') return 'Adófizetés Elküldve!';
    return 'Tranzakció Sikeres!';
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 text-center space-y-6">
        <div className="flex justify-center">
          <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center">
            <CheckCircle2 className="w-12 h-12 text-success" />
          </div>
        </div>

        <div>
          <h1 className="text-2xl font-bold mb-2">{getTitle()}</h1>
          <p className="text-muted-foreground">
            A tranzakciód feldolgozásra került
          </p>
        </div>

        <div className="bg-muted p-4 rounded-lg space-y-3">
          {data.type === 'tax' ? (
            <>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Összeg</span>
                <span className="font-semibold">{data.amount.toLocaleString()} Ft</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Címzett</span>
                <span className="font-semibold">{data.recipient}</span>
              </div>
              <div className="flex justify-between pt-2 border-t">
                <span className="text-muted-foreground">Fizetési Mód</span>
                <span className="font-semibold">OTP Számla</span>
              </div>
            </>
          ) : data.type === 'send' ? (
            <>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Összeg</span>
                <span className="font-semibold">{data.amount} USDC</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Címzett</span>
                <span className="font-mono text-sm">{data.address.slice(0, 10)}...</span>
              </div>
            </>
          ) : (
            <>
              <div className="flex justify-between">
                <span className="text-muted-foreground">HUF Összeg</span>
                <span className="font-semibold">{data.hufAmount} Ft</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">USDC Összeg</span>
                <span className="font-semibold">{data.usdcAmount} USDC</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Árfolyam</span>
                <span className="font-semibold">1 USDC = {data.rate} HUF</span>
              </div>
            </>
          )}
          <div className="flex justify-between pt-2 border-t">
            <span className="text-muted-foreground">Státusz</span>
            <span className="font-semibold text-success">Teljesítve</span>
          </div>
        </div>

        <div className="space-y-2">
          <Button 
            className="w-full" 
            size="lg"
            onClick={() => navigate('/wallet')}
          >
            Vissza a Pénztárcához
          </Button>
          <Button 
            variant="outline" 
            className="w-full"
            onClick={() => navigate('/wallet')}
          >
            Tranzakciós Előzmények Megtekintése
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default Confirmation;
